import { z } from 'zod';

export const createBookingSchema = z.object({
  roomId: z.string().uuid(),
  checkIn: z.string().datetime(),
  checkOut: z.string().datetime(),
  guestsCount: z.number().int().min(1),
  specialRequests: z.string().max(1000).optional(),
});

export const checkAvailabilitySchema = z.object({
  roomId: z.string().uuid(),
  checkIn: z.string().datetime(),
  checkOut: z.string().datetime(),
});

export const updateBookingStatusSchema = z.object({
  status: z.enum(['CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED', 'REFUNDED']),
  cancellationReason: z.string().optional(),
});

export const manageBookingSchema = z.object({
  bookingReference: z.string().min(1),
  email: z.string().email(),
});

export type CreateBookingDto = z.infer<typeof createBookingSchema>;
export type CheckAvailabilityDto = z.infer<typeof checkAvailabilitySchema>;
