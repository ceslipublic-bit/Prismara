import 'dotenv/config';
import express from 'express';
import pb from '../utils/pocketbaseClient.js';
import logger from '../utils/logger.js';
import {
  validateOrderAmount,
  validateCurrency,
  validateStripeWebhookSignature,
  validatePayPalWebhookSignature,
  validatePaymentPayload,
  validatePaymentOwnership,
} from '../utils/paymentValidator.js';
import StripeAdapter from '../adapters/StripeAdapter.js';
import PayPalAdapter from '../adapters/PayPalAdapter.js';
import BankWireAdapter from '../adapters/BankWireAdapter.js';
import CryptoAdapter from '../adapters/CryptoAdapter.js';

const router = express.Router();

const ADAPTERS = {
  stripe: StripeAdapter,
  paypal: PayPalAdapter,
  bank_wire: BankWireAdapter,
  crypto: CryptoAdapter,
};

const ENABLED_METHODS = {
  stripe: !!process.env.STRIPE_SECRET_KEY,
  paypal: !!process.env.PAYPAL_CLIENT_ID,
  bank_wire: true,
  crypto: true,
};

/**
 * POST /payments/:method/create
 * Create a payment for an order
 */
router.post('/:method/create', async (req, res) => {
  const { method } = req.params;
  const { orderId, amount, currency } = req.body;

  // Input validation
  if (!orderId || typeof orderId !== 'string') {
    return res.status(400).json({ error: 'Invalid orderId' });
  }

  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: 'Invalid amount: must be a positive number' });
  }

  if (!currency || typeof currency !== 'string') {
    return res.status(400).json({ error: 'Invalid currency' });
  }

  if (!method || typeof method !== 'string') {
    return res.status(400).json({ error: 'Invalid payment method' });
  }

  // Check if method is enabled
  if (!ENABLED_METHODS[method]) {
    throw new Error(`Payment method ${method} is not enabled`);
  }

  // Check if adapter exists
  if (!ADAPTERS[method]) {
    throw new Error(`Payment method ${method} is not supported`);
  }

  // Validate currency is supported by method
  validateCurrency(currency, method);

  // Fetch order from PocketBase
  const order = await pb.collection('orders').getOne(orderId);
  validateOrderAmount(order, amount);

  // Create payment record in PocketBase
  const payment = await pb.collection('payments').create({
    orderId,
    amount,
    currency: currency.toLowerCase(),
    method,
    status: 'pending',
    metadata: {},
  });

  // Call adapter to create payment
  const adapter = ADAPTERS[method];
  const result = await adapter.create(order, payment);

  // Update payment with provider-specific data
  const updateData = {
    status: 'initiated',
    metadata: result,
  };

  if (method === 'stripe' && result.sessionId) {
    updateData.stripeSessionId = result.sessionId;
  }

  if (method === 'paypal' && result.orderId) {
    updateData.paypalOrderId = result.orderId;
  }

  await pb.collection('payments').update(payment.id, updateData);

  logger.info(`Payment created: ${payment.id} for order ${orderId} via ${method}`);

  // Return appropriate response based on method type
  if (method === 'stripe' || method === 'paypal') {
    res.json({
      paymentId: payment.id,
      redirectUrl: result.redirectUrl || result.url,
    });
  } else {
    // Manual methods (bank_wire, crypto)
    res.json({
      paymentId: payment.id,
      instructions: result.instructions,
    });
  }
});

/**
 * POST /payments/webhooks/stripe
 * Handle Stripe webhook events
 */
router.post('/webhooks/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  const signature = req.headers['stripe-signature'];
  const payload = req.body.toString();

  if (!signature) {
    throw new Error('Missing Stripe signature header');
  }

  // Validate webhook signature
  validateStripeWebhookSignature(payload, signature);

  // Parse event
  const event = JSON.parse(payload);
  const { type, data } = event;

  logger.info(`Stripe webhook received: ${type}`);

  // Handle event
  const result = await StripeAdapter.webhook(event);

  // Find payment by Stripe charge ID or session ID
  let payment;
  if (data.object.id) {
    const payments = await pb.collection('payments').getFullList({
      filter: `stripeChargeId = "${data.object.id}" || stripeSessionId = "${data.object.id}"`,
    });
    payment = payments[0];
  }

  if (!payment && data.object.metadata?.paymentId) {
    payment = await pb.collection('payments').getOne(data.object.metadata.paymentId);
  }

  if (payment) {
    // Update payment status
    await pb.collection('payments').update(payment.id, {
      status: result.status,
      metadata: {
        ...payment.metadata,
        stripeChargeId: result.stripeChargeId,
        lastEvent: type,
      },
    });

    // Update order status based on payment status
    if (result.status === 'completed') {
      await pb.collection('orders').update(payment.orderId, {
        status: 'paid',
        paymentId: payment.id,
      });
    } else if (result.status === 'failed') {
      await pb.collection('orders').update(payment.orderId, {
        status: 'payment_failed',
      });
    }

    // Log event
    await pb.collection('payment_events').create({
      paymentId: payment.id,
      orderId: payment.orderId,
      provider: 'stripe',
      eventType: type,
      eventData: result,
      timestamp: new Date().toISOString(),
    });

    logger.info(`Payment ${payment.id} updated to status: ${result.status}`);
  }

  res.json({ success: true });
});

/**
 * POST /payments/webhooks/paypal
 * Handle PayPal webhook events
 */
router.post('/webhooks/paypal', async (req, res) => {
  const headers = req.headers;
  const payload = JSON.stringify(req.body);

  // Validate webhook signature
  validatePayPalWebhookSignature(payload, headers);

  const event = req.body;
  const { event_type, resource } = event;

  logger.info(`PayPal webhook received: ${event_type}`);

  // Handle event
  const result = await PayPalAdapter.webhook(event);

  // Find payment by PayPal order ID
  let payment;
  if (resource.id) {
    const payments = await pb.collection('payments').getFullList({
      filter: `paypalOrderId = "${resource.id}"`,
    });
    payment = payments[0];
  }

  if (payment) {
    // Update payment status
    await pb.collection('payments').update(payment.id, {
      status: result.status,
      metadata: {
        ...payment.metadata,
        paypalOrderId: result.paypalOrderId,
        lastEvent: event_type,
      },
    });

    // Update order status based on payment status
    if (result.status === 'completed') {
      await pb.collection('orders').update(payment.orderId, {
        status: 'paid',
        paymentId: payment.id,
      });
    } else if (result.status === 'failed') {
      await pb.collection('orders').update(payment.orderId, {
        status: 'payment_failed',
      });
    }

    // Log event
    await pb.collection('payment_events').create({
      paymentId: payment.id,
      orderId: payment.orderId,
      provider: 'paypal',
      eventType: event_type,
      eventData: result,
      timestamp: new Date().toISOString(),
    });

    logger.info(`Payment ${payment.id} updated to status: ${result.status}`);
  }

  res.json({ success: true });
});

/**
 * POST /payments/manual/bank-wire/confirm
 * Confirm bank wire payment (manual review)
 */
router.post('/manual/bank-wire/confirm', async (req, res) => {
  const { paymentId, transactionId, amount } = req.body;

  // Input validation
  if (!paymentId || typeof paymentId !== 'string') {
    return res.status(400).json({ error: 'Invalid paymentId' });
  }

  if (!transactionId || typeof transactionId !== 'string') {
    return res.status(400).json({ error: 'Invalid transactionId' });
  }

  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: 'Invalid amount' });
  }

  // Fetch payment
  const payment = await pb.collection('payments').getOne(paymentId);

  // Validate payment exists and amount matches
  if (!payment) {
    throw new Error('Payment not found');
  }

  if (Math.abs(payment.amount - amount) > 0.01) {
    throw new Error(`Amount mismatch: expected ${payment.amount}, got ${amount}`);
  }

  // Confirm payment
  const result = await BankWireAdapter.confirm(payment, transactionId);

  // Update payment status
  await pb.collection('payments').update(paymentId, {
    status: result.status,
    metadata: {
      ...payment.metadata,
      transactionId,
      confirmedAt: new Date().toISOString(),
    },
  });

  // Log event
  await pb.collection('payment_events').create({
    paymentId,
    orderId: payment.orderId,
    provider: 'bank_wire',
    eventType: 'PAYMENT.MANUAL_REVIEW',
    eventData: {
      status: result.status,
      transactionId,
    },
    timestamp: new Date().toISOString(),
  });

  logger.info(`Bank wire payment ${paymentId} confirmed for manual review`);

  res.json({
    success: true,
    status: result.status,
  });
});

/**
 * POST /payments/manual/crypto/confirm
 * Confirm crypto payment (manual review)
 */
router.post('/manual/crypto/confirm', async (req, res) => {
  const { paymentId, txHash, amount, network } = req.body;

  // Input validation
  if (!paymentId || typeof paymentId !== 'string') {
    return res.status(400).json({ error: 'Invalid paymentId' });
  }

  if (!txHash || typeof txHash !== 'string') {
    return res.status(400).json({ error: 'Invalid txHash' });
  }

  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: 'Invalid amount' });
  }

  if (!network || typeof network !== 'string') {
    return res.status(400).json({ error: 'Invalid network' });
  }

  // Fetch payment
  const payment = await pb.collection('payments').getOne(paymentId);

  // Validate payment exists and amount matches
  if (!payment) {
    throw new Error('Payment not found');
  }

  if (Math.abs(payment.amount - amount) > 0.01) {
    throw new Error(`Amount mismatch: expected ${payment.amount}, got ${amount}`);
  }

  // Confirm payment
  const result = await CryptoAdapter.confirm(payment, txHash);

  // Update payment status
  await pb.collection('payments').update(paymentId, {
    status: result.status,
    metadata: {
      ...payment.metadata,
      txHash,
      network,
      confirmedAt: new Date().toISOString(),
    },
  });

  // Log event
  await pb.collection('payment_events').create({
    paymentId,
    orderId: payment.orderId,
    provider: 'crypto',
    eventType: 'PAYMENT.MANUAL_REVIEW',
    eventData: {
      status: result.status,
      txHash,
      network,
    },
    timestamp: new Date().toISOString(),
  });

  logger.info(`Crypto payment ${paymentId} confirmed for manual review`);

  res.json({
    success: true,
    status: result.status,
  });
});

export default router;