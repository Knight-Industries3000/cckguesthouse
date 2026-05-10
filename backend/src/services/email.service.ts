import sgMail from '@sendgrid/mail';
import { env } from '../config/env';
import { logger } from '../config/logger';

sgMail.setApiKey(env.SENDGRID_API_KEY);

interface BookingData {
  bookingReference: string;
  checkIn: Date;
  checkOut: Date;
  totalPrice: number;
  taxes: number;
  currency: string;
  room: { roomName: string };
  guest: { firstName: string; lastName: string; email: string };
}

const formatDate = (date: Date) =>
  new Date(date).toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const formatCurrency = (amount: number, currency = 'NAD') =>
  `${currency} ${amount.toFixed(2)}`;

const sendMail = async (msg: sgMail.MailDataRequired) => {
  if (env.NODE_ENV === 'test') return; // Skip sending in tests
  try {
    await sgMail.send(msg);
    logger.info(`Email sent to ${Array.isArray(msg.to) ? msg.to.join(', ') : msg.to}`);
  } catch (error) {
    logger.error({ error }, 'Failed to send email');
  }
};

export const EmailService = {
  async sendBookingConfirmation(email: string, booking: BookingData) {
    await sendMail({
      to: email,
      from: { email: env.EMAIL_FROM, name: env.EMAIL_FROM_NAME },
      subject: `Booking Confirmed — ${booking.bookingReference} | CCK Overnight Stay`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; color: #1b1c1c;">
          <div style="background: #735c00; padding: 32px; text-align: center;">
            <h1 style="color: #ffffff; font-family: 'Playfair Display', serif; margin: 0;">CCK Overnight Stay</h1>
          </div>
          <div style="padding: 32px; background: #fbf9f8;">
            <h2 style="color: #735c00; font-family: 'Playfair Display', serif;">Your booking is confirmed!</h2>
            <p>Dear ${booking.guest.firstName},</p>
            <p>Thank you for choosing CCK Overnight Stay. We look forward to hosting you.</p>
            <div style="background: #f0eded; padding: 24px; border-radius: 12px; margin: 24px 0; border-left: 4px solid #d4af37;">
              <p><strong>Booking Reference:</strong> ${booking.bookingReference}</p>
              <p><strong>Room:</strong> ${booking.room.roomName}</p>
              <p><strong>Check-in:</strong> ${formatDate(booking.checkIn)}</p>
              <p><strong>Check-out:</strong> ${formatDate(booking.checkOut)}</p>
              <p><strong>Taxes:</strong> ${formatCurrency(booking.taxes, booking.currency)}</p>
              <p><strong>Total:</strong> ${formatCurrency(booking.totalPrice, booking.currency)}</p>
            </div>
            <p>If you have any questions, please reply to this email.</p>
            <p style="margin-top: 32px; color: #7f7663; font-size: 12px;">CCK Overnight Stay — Curated Serenity</p>
          </div>
        </div>
      `,
    });
  },

  async sendCancellationConfirmation(email: string, booking: BookingData) {
    await sendMail({
      to: email,
      from: { email: env.EMAIL_FROM, name: env.EMAIL_FROM_NAME },
      subject: `Booking Cancelled — ${booking.bookingReference}`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #735c00; padding: 32px; text-align: center;">
            <h1 style="color: #ffffff; font-family: 'Playfair Display', serif; margin: 0;">CCK Overnight Stay</h1>
          </div>
          <div style="padding: 32px; background: #fbf9f8;">
            <h2 style="color: #ba1a1a;">Booking Cancellation</h2>
            <p>Dear ${booking.guest.firstName},</p>
            <p>Your booking <strong>${booking.bookingReference}</strong> has been cancelled.</p>
            <p>If you believe this was an error, please contact us immediately.</p>
          </div>
        </div>
      `,
    });
  },

  async sendPaymentReceipt(email: string, booking: BookingData) {
    await sendMail({
      to: email,
      from: { email: env.EMAIL_FROM, name: env.EMAIL_FROM_NAME },
      subject: `Payment Receipt — ${booking.bookingReference}`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #735c00; padding: 32px; text-align: center;">
            <h1 style="color: #ffffff; font-family: 'Playfair Display', serif; margin: 0;">CCK Overnight Stay</h1>
          </div>
          <div style="padding: 32px; background: #fbf9f8;">
            <h2 style="color: #735c00;">Payment Received</h2>
            <p>Dear ${booking.guest.firstName}, payment of <strong>${formatCurrency(booking.totalPrice, booking.currency)}</strong> has been received for booking <strong>${booking.bookingReference}</strong>.</p>
            <p>Thank you for your payment. We look forward to hosting you.</p>
          </div>
        </div>
      `,
    });
  },

  async sendAdminNewBookingAlert(booking: BookingData) {
    await sendMail({
      to: env.EMAIL_FROM,
      from: { email: env.EMAIL_FROM, name: env.EMAIL_FROM_NAME },
      subject: `New Booking — ${booking.bookingReference}`,
      html: `
        <p>New booking received: <strong>${booking.bookingReference}</strong></p>
        <p>Guest: ${booking.guest.firstName} ${booking.guest.lastName} (${booking.guest.email})</p>
        <p>Room: ${booking.room.roomName}</p>
        <p>Check-in: ${formatDate(booking.checkIn)}, Check-out: ${formatDate(booking.checkOut)}</p>
        <p>Total: ${formatCurrency(booking.totalPrice, booking.currency)}</p>
      `,
    });
  },
};
