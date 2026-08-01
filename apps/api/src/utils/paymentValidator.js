import 'dotenv/config';
import crypto from 'crypto';
import logger from './logger.js';

const SUPPORTED_CURRENCIES = ['usd', 'eur', 'gbp', 'jpy', 'aud', 'cad'];
const SUPPORTED_METHODS = ['stripe', 'paypal', 'bank_wire', 'crypto'];
const METHOD_CURRENCIES = {
  stripe: ['usd', 'eur', 'gbp', 'jpy', 'aud', 'cad'],
  paypal: ['usd', 'eur', 'gbp', 'jpy', 'aud', 'cad'],
  bank_wire: ['usd', 'eur', 'gbp'],
  crypto: ['usd', 'eur'],
};

/**
 * Validate order amount matches payment amount
 */
export function validateOrderAmount(order, amount) {
  if (!order) {
    throw new Error('Order not found');
  }

  if (typeof amount !== 'number' || amount <= 0) {
    throw new Error('Invalid amount: must be a positive number');
  }

  const orderTotal = parseFloat(order.total);
  if (Math.abs(orderTotal - amount) > 0.01) {
    throw new Error(`Amount mismatch: expected ${orderTotal}, got ${amount}`);
  }
}

/**
 * Validate currency is supported by payment method
 */
export function validateCurrency(currency, method) {
  if (!currency || typeof currency !== 'string') {
    throw new Error('Invalid currency');
  }

  const normalizedCurrency = currency.toLowerCase();

  if (!SUPPORTED_CURRENCIES.includes(normalizedCurrency)) {
    throw new Error(`Unsupported currency: ${currency}`);
  }

  if (!SUPPORTED_METHODS.includes(method)) {
    throw new Error(`Unsupported payment method: ${method}`);
  }

  const methodCurrencies = METHOD_CURRENCIES[method] || [];
  if (!methodCurrencies.includes(normalizedCurrency)) {
    throw new Error(`Currency ${currency} not supported by ${method}`);
  }
}

/**
 * Validate Stripe webhook signature
 */
export function validateStripeWebhookSignature(payload, signature) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    throw new Error('STRIPE_WEBHOOK_SECRET not configured');
  }

  const [timestamp, signatureHash] = signature.split(',').map(part => part.split('=')[1]);

  if (!timestamp || !signatureHash) {
    throw new Error('Invalid webhook signature format');
  }

  const signedContent = `${timestamp}.${payload}`;
  const expectedHash = crypto
    .createHmac('sha256', secret)
    .update(signedContent)
    .digest('hex');

  if (expectedHash !== signatureHash) {
    throw new Error('Webhook signature verification failed');
  }

  // Check timestamp is recent (within 5 minutes)
  const now = Math.floor(Date.now() / 1000);
  const age = now - parseInt(timestamp);
  if (age > 300) {
    throw new Error('Webhook timestamp too old');
  }
}

/**
 * Validate PayPal webhook signature
 */
export function validatePayPalWebhookSignature(payload, headers) {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  const webhookSecret = process.env.PAYPAL_WEBHOOK_SECRET;

  if (!webhookId || !webhookSecret) {
    throw new Error('PayPal webhook credentials not configured');
  }

  const transmissionId = headers['paypal-transmission-id'];
  const transmissionTime = headers['paypal-transmission-time'];
  const certUrl = headers['paypal-cert-url'];
  const authAlgo = headers['paypal-auth-algo'];
  const transmissionSig = headers['paypal-transmission-sig'];

  if (!transmissionId || !transmissionTime || !certUrl || !authAlgo || !transmissionSig) {
    throw new Error('Missing PayPal webhook headers');
  }

  // Construct the expected signature
  const expectedSigString = `${transmissionId}|${transmissionTime}|${webhookId}|${payload}`;
  const expectedSig = crypto
    .createHmac('sha256', webhookSecret)
    .update(expectedSigString)
    .digest('base64');

  if (expectedSig !== transmissionSig) {
    throw new Error('PayPal webhook signature verification failed');
  }
}

/**
 * Validate payment payload structure
 */
export function validatePaymentPayload(payment) {
  if (!payment) {
    throw new Error('Payment data is required');
  }

  if (!payment.orderId || typeof payment.orderId !== 'string') {
    throw new Error('Invalid orderId');
  }

  if (typeof payment.amount !== 'number' || payment.amount <= 0) {
    throw new Error('Invalid amount');
  }

  if (!payment.currency || typeof payment.currency !== 'string') {
    throw new Error('Invalid currency');
  }

  if (!payment.method || typeof payment.method !== 'string') {
    throw new Error('Invalid payment method');
  }

  if (!SUPPORTED_METHODS.includes(payment.method)) {
    throw new Error(`Unsupported payment method: ${payment.method}`);
  }
}

/**
 * Validate payment exists and belongs to user
 */
export function validatePaymentOwnership(payment, userId) {
  if (!payment) {
    throw new Error('Payment not found');
  }

  if (payment.userId !== userId) {
    throw new Error('Unauthorized: payment does not belong to user');
  }
}

export default {
  validateOrderAmount,
  validateCurrency,
  validateStripeWebhookSignature,
  validatePayPalWebhookSignature,
  validatePaymentPayload,
  validatePaymentOwnership,
};