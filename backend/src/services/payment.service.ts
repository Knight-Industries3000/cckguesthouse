import { stripe } from '../config/stripe';
import { prisma } from '../config/database';
import { BookingRepository } from '../repositories/booking.repository';
import { EmailService } from './email.service';
import { NotFoundError, BadRequestError } from '../utils/errors';
import { env } from '../config/env';
import { logger } from '../config/logger';
import Stripe from 'stripe';

export const PaymentService = {
  async createPaymentIntent(bookingId: string, userId: string) {
    const booking = await BookingRepository.findById(bookingId);
    if (!booking) throw NotFoundError('Booking not found');
    if (booking.guestId !== userId) throw BadRequestError('Unauthorized booking access');
    if (booking.paymentStatus === 'PAID') {
      throw BadRequestError('This booking is already paid.');
    }

    // Stripe amounts are in cents; NAD → use smallest unit
    const amountInCents = Math.round(booking.totalPrice * 100);

    const intent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: 'nad',
      metadata: {
        bookingId: booking.id,
        bookingReference: booking.bookingReference,
        guestEmail: booking.guest.email,
      },
      description: `CCK Stay — Booking ${booking.bookingReference}`,
      receipt_email: booking.guest.email,
    });

    // Store intent id against booking
    await prisma.payment.upsert({
      where: { bookingId: booking.id },
      update: { stripeIntentId: intent.id },
      create: {
        bookingId: booking.id,
        stripeIntentId: intent.id,
        amount: booking.totalPrice,
        currency: 'NAD',
        paymentStatus: 'PENDING',
      },
    });

    return { clientSecret: intent.client_secret, amount: booking.totalPrice, currency: 'NAD' };
  },

  async handleWebhook(rawBody: Buffer, signature: string) {
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(rawBody, signature, env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
      logger.error({ err }, 'Stripe webhook signature verification failed');
      throw new Error('Webhook signature invalid');
    }

    switch (event.type) {
      case 'payment_intent.succeeded': {
        const intent = event.data.object as Stripe.PaymentIntent;
        await PaymentService._handlePaymentSuccess(intent);
        break;
      }
      case 'payment_intent.payment_failed': {
        const intent = event.data.object as Stripe.PaymentIntent;
        await PaymentService._handlePaymentFailed(intent);
        break;
      }
      case 'charge.refunded': {
        const charge = event.data.object as Stripe.Charge;
        await PaymentService._handleRefund(charge);
        break;
      }
      default:
        logger.info(`Unhandled Stripe event type: ${event.type}`);
    }

    return { received: true };
  },

  async _handlePaymentSuccess(intent: Stripe.PaymentIntent) {
    const bookingId = intent.metadata.bookingId;
    const booking = await BookingRepository.findById(bookingId);
    if (!booking) return;

    await Promise.all([
      prisma.payment.update({
        where: { bookingId },
        data: {
          stripePaymentId: intent.id,
          paymentStatus: 'PAID',
          paymentMethod: intent.payment_method_types[0],
        },
      }),
      BookingRepository.updatePaymentStatus(bookingId, 'PAID'),
      BookingRepository.updateStatus(bookingId, 'CONFIRMED'),
    ]);

    await EmailService.sendPaymentReceipt(booking.guest.email, booking);
  },

  async _handlePaymentFailed(intent: Stripe.PaymentIntent) {
    const bookingId = intent.metadata.bookingId;
    if (!bookingId) return;

    await Promise.all([
      prisma.payment.update({ where: { bookingId }, data: { paymentStatus: 'FAILED' } }),
      BookingRepository.updatePaymentStatus(bookingId, 'FAILED'),
    ]);
  },

  async _handleRefund(charge: Stripe.Charge) {
    const payment = await prisma.payment.findFirst({
      where: { stripePaymentId: charge.payment_intent as string },
    });
    if (!payment) return;

    await Promise.all([
      prisma.payment.update({
        where: { id: payment.id },
        data: {
          paymentStatus: 'REFUNDED',
          refundAmount: charge.amount_refunded / 100,
        },
      }),
      BookingRepository.updatePaymentStatus(payment.bookingId, 'REFUNDED'),
      BookingRepository.updateStatus(payment.bookingId, 'REFUNDED'),
    ]);
  },

  async getPaymentByBookingId(bookingId: string) {
    const payment = await prisma.payment.findUnique({ where: { bookingId } });
    if (!payment) throw NotFoundError('Payment not found');
    return payment;
  },
};
