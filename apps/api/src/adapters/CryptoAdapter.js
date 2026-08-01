import 'dotenv/config';
import crypto from 'crypto';
import logger from '../utils/logger.js';

class CryptoAdapter {
  /**
   * Generate crypto payment instructions
   * @param {Object} order - Order object from PocketBase
   * @param {Object} payment - Payment object with amount, currency, network
   * @returns {Promise<{instructions: {walletAddress: string, amount: number, network: string, reference: string}}>}
   */
  async create(order, payment) {
    const network = payment.network || 'ethereum';
    const supportedNetworks = ['ethereum', 'bitcoin', 'polygon', 'solana'];

    if (!supportedNetworks.includes(network.toLowerCase())) {
      throw new Error(`Unsupported network: ${network}`);
    }

    // Generate a unique reference number
    const reference = `CRYPTO-${order.id}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

    // Get wallet address from environment (in production, this would be from a wallet service)
    const walletAddress = process.env[`CRYPTO_WALLET_${network.toUpperCase()}`] || `0x${'0'.repeat(40)}`;

    const instructions = {
      walletAddress,
      amount: payment.amount,
      currency: payment.currency.toUpperCase(),
      network: network.toLowerCase(),
      reference,
      description: `Payment for order ${order.id}`,
    };

    logger.info(`Crypto payment instructions generated: ${reference} for order ${order.id} on ${network}`);

    return {
      instructions,
    };
  }

  /**
   * Confirm crypto payment (manual review)
   * @param {Object} payment - Payment object
   * @param {string} txHash - Blockchain transaction hash
   * @returns {Promise<{status: string}>}
   */
  async confirm(payment, txHash) {
    if (!txHash || typeof txHash !== 'string') {
      throw new Error('Invalid transaction hash');
    }

    // Validate tx hash format (basic check)
    if (!/^0x[a-fA-F0-9]{64}$/.test(txHash)) {
      throw new Error('Invalid transaction hash format');
    }

    logger.info(`Crypto payment confirmed: ${payment.id} with tx hash ${txHash}`);

    return {
      status: 'manual_review',
      txHash,
    };
  }

  /**
   * Validate crypto payment
   * @param {Object} payment - Payment object
   * @returns {Promise<boolean>}
   */
  async validate(payment) {
    if (!payment) {
      throw new Error('Payment not found');
    }

    if (payment.status !== 'manual_review') {
      throw new Error(`Crypto payment must be in manual_review status, current: ${payment.status}`);
    }

    return true;
  }
}

export default new CryptoAdapter();