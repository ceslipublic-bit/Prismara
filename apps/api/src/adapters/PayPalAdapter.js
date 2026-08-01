import 'dotenv/config';
import axios from 'axios';
import logger from '../utils/logger.js';

const PAYPAL_API_BASE = 'https://api.paypal.com';
const PAYPAL_SANDBOX_BASE = 'https://api.sandbox.paypal.com';

class PayPalAdapter {
  constructor() {
    this.clientId = process.env.PAYPAL_CLIENT_ID;
    this.clientSecret = process.env.PAYPAL_CLIENT_SECRET;
    this.baseUrl = process.env.PAYPAL_MODE === 'production' ? PAYPAL_API_BASE : PAYPAL_SANDBOX_BASE;
    this.accessToken = null;
    this.tokenExpiry = null;
  }

  /**
   * Get PayPal access token
   * @returns {Promise<string>}
   */
  async getAccessToken() {
    if (this.accessToken && this.tokenExpiry > Date.now()) {
      return this.accessToken;
    }

    if (!this.clientId || !this.clientSecret) {
      throw new Error('PayPal credentials not configured');
    }

    const auth = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');

    const response = await axios.post(`${this.baseUrl}/v1/oauth2/token`, 'grant_type=client_credentials', {
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    this.accessToken = response.data.access_token;
    this.tokenExpiry = Date.now() + response.data.expires_in * 1000;

    return this.accessToken;
  }

  /**
   * Create a PayPal order
   * @param {Object} order - Order object from PocketBase
   * @param {Object} payment - Payment object with amount, currency
   * @returns {Promise<{orderId: string, redirectUrl: string}>}
   */
  async create(order, payment) {
    const accessToken = await this.getAccessToken();

    const paypalOrder = {
      intent: 'CAPTURE',
      purchase_units: [
        {
          reference_id: order.id,
          amount: {
            currency_code: payment.currency.toUpperCase(),
            value: payment.amount.toString(),
          },
          description: `Order ${order.id}`,
        },
      ],
      application_context: {
        return_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/payment/success`,
        cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/payment/cancel`,
        brand_name: 'Your Store',
        locale: 'en-US',
        landing_page: 'BILLING',
        user_action: 'PAY_NOW',
      },
    };

    const response = await axios.post(`${this.baseUrl}/v2/checkout/orders`, paypalOrder, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    const paypalOrderId = response.data.id;
    const approvalLink = response.data.links.find(link => link.rel === 'approve');

    logger.info(`PayPal order created: ${paypalOrderId} for order ${order.id}`);

    return {
      orderId: paypalOrderId,
      redirectUrl: approvalLink.href,
    };
  }

  /**
   * Handle PayPal webhook events
   * @param {Object} event - PayPal event object
   * @returns {Promise<{status: string, paypalOrderId: string}>}
   */
  async webhook(event) {
    const { event_type, resource } = event;

    switch (event_type) {
      case 'PAYMENT.CAPTURE.COMPLETED':
        return {
          status: 'completed',
          paypalOrderId: resource.id,
          amount: resource.amount.value,
        };

      case 'PAYMENT.CAPTURE.DENIED':
        return {
          status: 'failed',
          paypalOrderId: resource.id,
          failureReason: resource.status_details?.reason,
        };

      case 'PAYMENT.CAPTURE.REFUNDED':
        return {
          status: 'refunded',
          paypalOrderId: resource.id,
          refundAmount: resource.amount.value,
        };

      default:
        logger.info(`Unhandled PayPal event type: ${event_type}`);
        return { status: 'unknown' };
    }
  }

  /**
   * Validate payment with PayPal API
   * @param {Object} payment - Payment object with paypalOrderId
   * @returns {Promise<boolean>}
   */
  async validate(payment) {
    if (!payment.paypalOrderId) {
      throw new Error('Missing PayPal order ID');
    }

    const accessToken = await this.getAccessToken();

    const response = await axios.get(`${this.baseUrl}/v2/checkout/orders/${payment.paypalOrderId}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!response.data) {
      throw new Error('Order not found in PayPal');
    }

    const purchase = response.data.purchase_units[0];
    if (purchase.payments.captures.length === 0) {
      throw new Error('No captures found for PayPal order');
    }

    const capture = purchase.payments.captures[0];
    if (capture.status !== 'COMPLETED') {
      throw new Error(`Capture status is ${capture.status}, expected COMPLETED`);
    }

    return true;
  }
}

export default new PayPalAdapter();