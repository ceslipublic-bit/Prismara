import 'dotenv/config';
import crypto from 'crypto';
import logger from '../utils/logger.js';

class BankWireAdapter {
  /**
   * Generate bank wire instructions
   * @param {Object} order - Order object from PocketBase
   * @param {Object} payment - Payment object with amount, currency
   * @returns {Promise<{instructions: {accountNumber: string, routingNumber: string, amount: number, reference: string, bankName: string, accountHolder: string}}>}
   */
  async create(order, payment) {
    // Generate a unique reference number for this payment
    const reference = `BW-${order.id}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

    // Bank details (these should be configured in environment variables in production)
    const instructions = {
      bankName: process.env.BANK_NAME || 'Example Bank',
      accountHolder: process.env.BANK_ACCOUNT_HOLDER || 'Your Company Name',
      accountNumber: process.env.BANK_ACCOUNT_NUMBER || '****1234',
      routingNumber: process.env.BANK_ROUTING_NUMBER || '****5678',
      swiftCode: process.env.BANK_SWIFT_CODE || 'EXAMPLEUS',
      amount: payment.amount,
      currency: payment.currency.toUpperCase(),
      reference,
      description: `Payment for order ${order.id}`,
    };

    logger.info(`Bank wire instructions generated: ${reference} for order ${order.id}`);

    return {
      instructions,
    };
  }

  /**
   * Confirm bank wire payment (manual review)
   * @param {Object} payment - Payment object
   * @param {string} transactionId - Bank transaction ID
   * @returns {Promise<{status: string}>}
   */
  async confirm(payment, transactionId) {
    if (!transactionId || typeof transactionId !== 'string') {
      throw new Error('Invalid transaction ID');
    }

    logger.info(`Bank wire payment confirmed: ${payment.id} with transaction ${transactionId}`);

    return {
      status: 'manual_review',
      transactionId,
    };
  }

  /**
   * Validate bank wire payment
   * @param {Object} payment - Payment object
   * @returns {Promise<boolean>}
   */
  async validate(payment) {
    if (!payment) {
      throw new Error('Payment not found');
    }

    if (payment.status !== 'manual_review') {
      throw new Error(`Bank wire payment must be in manual_review status, current: ${payment.status}`);
    }

    return true;
  }
}

export default new BankWireAdapter();