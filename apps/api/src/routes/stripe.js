import 'dotenv/config';
import express from 'express';
import Stripe from 'stripe';
import pb from '../utils/pocketbaseClient.js';
import logger from '../utils/logger.js';

const router = express.Router();

/**
 * POST /stripe/create-checkout
 * Create a Stripe Checkout Session for payment
 * Body: { amount (in dollars as decimal, e.g., 1.00 for $1.00), productName, successUrl, cancelUrl }
 * Returns: { url: string } - redirect user to this URL
 * Supports payment method: card only
 * Minimum amount: $1.00 USD (100 cents)
 * 
 * IMPORTANT: amount parameter must be in dollars (decimal format)
 * Examples:
 *   - amount: 1 → charges $1.00 USD (100 cents)
 *   - amount: 99.99 → charges $99.99 USD (9999 cents)
 *   - amount: 0.50 → charges $0.50 USD (50 cents) - NOT ALLOWED (minimum $1.00)
 */
router.post('/create-checkout', async (req, res) => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is not configured. Please add your Stripe secret key to enable payment processing.');
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const { amount, productName, successUrl, cancelUrl } = req.body;

  // Input validation
  if (amount === undefined || amount === null) {
    return res.status(400).json({ error: 'amount is required' });
  }

  if (typeof amount !== 'number' || amount < 1) {
    return res.status(400).json({ error: 'amount must be a number and at least $1.00 USD (100 cents)' });
  }

  if (!productName || typeof productName !== 'string') {
    return res.status(400).json({ error: 'productName is required and must be a string' });
  }

  if (!successUrl || typeof successUrl !== 'string') {
    return res.status(400).json({ error: 'successUrl is required and must be a string' });
  }

  if (!cancelUrl || typeof cancelUrl !== 'string') {
    return res.status(400).json({ error: 'cancelUrl is required and must be a string' });
  }

  // Convert dollars to cents for Stripe API
  const amountInCents = Math.round(amount * 100);

  // Create Checkout Session
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: productName,
          },
          unit_amount: amountInCents,
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  logger.info(`Stripe Checkout Session created: ${session.id} with amount: $${amount.toFixed(2)} USD (${amountInCents} cents)`);

  res.json({ url: session.url });
});

/**
 * GET /stripe/session/:sessionId
 * Retrieve Checkout Session details
 * Returns: { id, status, amountTotal, customerEmail, paymentIntentId }
 * Note: amountTotal is in cents (divide by 100 to get dollars)
 */
router.get('/session/:sessionId', async (req, res) => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is not configured. Please add your Stripe secret key to enable payment processing.');
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const { sessionId } = req.params;

  // Input validation
  if (!sessionId || typeof sessionId !== 'string') {
    throw new Error('Session ID required');
  }

  logger.info(`Attempting to retrieve Stripe session: ${sessionId}`);

  // Retrieve session from Stripe
  let session;
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId);
  } catch (error) {
    if (error.type === 'StripeInvalidRequestError' && error.statusCode === 404) {
      throw new Error('Session not found');
    }
    throw new Error(`Stripe API error: ${error.message}`);
  }

  if (!session) {
    throw new Error('Session not found');
  }

  logger.info(`Stripe session retrieved successfully: ${sessionId}, payment_status: ${session.payment_status}`);

  res.json({
    id: session.id,
    status: session.payment_status,
    amountTotal: session.amount_total,
    amountTotalInDollars: session.amount_total ? (session.amount_total / 100).toFixed(2) : null,
    customerEmail: session.customer_details?.email || null,
    paymentIntentId: session.payment_intent,
  });
});

/**
 * POST /stripe/send-purchase-email
 * Send purchase confirmation email with download details
 * Body: { customerEmail, trackName, downloadToken, expiresIn, downloadLimit }
 * Returns: { success: true, message: 'Email sent successfully' }
 */
router.post('/send-purchase-email', async (req, res) => {
  const { customerEmail, trackName, downloadToken, expiresIn, downloadLimit } = req.body;

  // Input validation
  if (!customerEmail || typeof customerEmail !== 'string') {
    throw new Error('Email required');
  }

  if (!trackName || typeof trackName !== 'string') {
    throw new Error('Track name required');
  }

  if (!downloadToken || typeof downloadToken !== 'string') {
    throw new Error('Download token required');
  }

  logger.info(`Attempting to send purchase email to ${customerEmail} for track: ${trackName}`);

  // Construct download link
  const downloadLink = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/download?token=${downloadToken}`;

  // Construct email body
  const emailBody = `
    <h2>Your Purchase Confirmation</h2>
    <p>Thank you for your purchase!</p>
    <p><strong>Track:</strong> ${trackName}</p>
    <p><strong>Download Link:</strong> <a href="${downloadLink}">${downloadLink}</a></p>
    ${expiresIn ? `<p><strong>Expires In:</strong> ${expiresIn}</p>` : ''}
    ${downloadLimit ? `<p><strong>Download Limit:</strong> ${downloadLimit} downloads</p>` : ''}
    <p>If you have any questions, please contact our support team.</p>
    <p>Best regards,<br>The Music Store Team</p>
  `;

  // Send email using PocketBase mailer
  const message = new pb.MailerMessage({
    from: {
      address: process.env.MAILER_FROM_ADDRESS || 'noreply@musicstore.local',
      name: 'Music Store',
    },
    to: [{ address: customerEmail }],
    subject: 'Your Purchase Confirmation',
    html: emailBody,
  });

  await pb.newMailClient().send(message);

  logger.info(`Purchase email sent successfully to ${customerEmail} for track: ${trackName}`);

  res.json({
    success: true,
    message: 'Email sent successfully',
  });
});

export default router;