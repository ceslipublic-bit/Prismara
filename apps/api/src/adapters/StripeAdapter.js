import 'dotenv/config';
import Stripe from 'stripe';
import logger from '../utils/logger.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

class StripeAdapter {
  /**
   * Create a Stripe checkout session
   * @param {Object} order - Order object from PocketBase
   * @param {Object} payment - Payment object with amount, currency
   * @returns {Promise<{sessionId: string, redirectUrl: string}>}
   */
  async create(order, payment) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('Stripe API key not configured');
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: payment.currency.toLowerCase(),
            product_data: {
              name: `Order ${order.id}`,
              description: `Payment for order ${order.id}`,
            },
            unit_amount: Math.round(payment.amount * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/payment/cancel`,
      metadata: {
        orderId: order.id,
        paymentId: payment.id,
      },
    });

    logger.info(`Stripe session created: ${session.id} for order ${order.id}`);

    return {
      sessionId: session.id,
      redirectUrl: session.url,
    };
  }

  /**
   * Handle Stripe webhook events
   * @param {Object} event - Stripe event object
   * @returns {Promise<{status: string, paymentId: string}>}
   */
  async webhook(event) {
    const { type, data } = event;

    switch (type) {
      case 'charge.succeeded':
        return {
          status: 'completed',
          stripeChargeId: data.object.id,
          amount: data.object.amount / 100,
        };

      case 'charge.failed':
        return {
          status: 'failed',
          stripeChargeId: data.object.id,
          failureReason: data.object.failure_message,
        };

      case 'charge.refunded':
        return {
          status: 'refunded',
          stripeChargeId: data.object.id,
          refundAmount: data.object.amount_refunded / 100,
        };

      default:
        logger.info(`Unhandled Stripe event type: ${type}`);
        return { status: 'unknown' };
    }
  }

  /**
   * Validate payment with Stripe API
   * @param {Object} payment - Payment object with stripeChargeId
   * @returns {Promise<boolean>}
   */
  async validate(payment) {
    if (!payment.stripeChargeId) {
      throw new Error('Missing Stripe charge ID');
    }

    const charge = await stripe.charges.retrieve(payment.stripeChargeId);

    if (!charge) {
      throw new Error('Charge not found in Stripe');
    }

    if (charge.status !== 'succeeded') {
      throw new Error(`Charge status is ${charge.status}, expected succeeded`);
    }

    return true;
  }
}

export default new StripeAdapter();