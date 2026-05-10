import { Request, Response, NextFunction } from 'express';
import { BookingService } from '../services/booking.service';
import {
  createBookingSchema,
  checkAvailabilitySchema,
  updateBookingStatusSchema,
  manageBookingSchema,
} from '../validators/booking.validator';
import { sendSuccess, sendCreated } from '../utils/response';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { Role } from '../utils/enums';

export const BookingController = {
  async checkAvailability(req: Request, res: Response, next: NextFunction) {
    try {
      const { roomId, checkIn, checkOut } = checkAvailabilitySchema.parse(req.body);
      const result = await BookingService.checkAvailability(
        roomId,
        new Date(checkIn),
        new Date(checkOut)
      );
      sendSuccess(res, result, 'Availability checked');
    } catch (err) {
      next(err);
    }
  },

  async create(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const dto = createBookingSchema.parse(req.body);
      const booking = await BookingService.createBooking(req.user!.id, dto);
      sendCreated(res, booking, 'Booking created successfully');
    } catch (err) {
      next(err);
    }
  },

  async getAll(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const isAdmin = req.user?.role === Role.ADMIN || req.user?.role === Role.SUPER_ADMIN;
      if (isAdmin) {
        const result = await BookingService.getAllBookings(req.query as Record<string, unknown>);
        return sendSuccess(res, result.bookings, 'Bookings retrieved', 200, result.meta);
      }
      const result = await BookingService.getMyBookings(req.user!.id, req.query as Record<string, unknown>);
      sendSuccess(res, result.bookings, 'My bookings retrieved', 200, result.meta);
    } catch (err) {
      next(err);
    }
  },

  async getById(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const isAdmin = req.user?.role === Role.ADMIN || req.user?.role === Role.SUPER_ADMIN;
      const booking = await BookingService.getBookingById(req.params.id, req.user!.id, isAdmin);
      sendSuccess(res, booking, 'Booking retrieved');
    } catch (err) {
      next(err);
    }
  },

  async cancel(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const isAdmin = req.user?.role === Role.ADMIN || req.user?.role === Role.SUPER_ADMIN;
      const { reason } = req.body;
      const booking = await BookingService.cancelBooking(
        req.params.id,
        req.user!.id,
        isAdmin,
        reason
      );
      sendSuccess(res, booking, 'Booking cancelled');
    } catch (err) {
      next(err);
    }
  },

  async updateStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { status, cancellationReason } = updateBookingStatusSchema.parse(req.body);
      const booking = await BookingService.updateBookingStatus(
        req.params.id,
        status as any,
        cancellationReason
      );
      sendSuccess(res, booking, 'Booking status updated');
    } catch (err) {
      next(err);
    }
  },

  async manageBooking(req: Request, res: Response, next: NextFunction) {
    try {
      const { bookingReference, email } = manageBookingSchema.parse(req.body);
      const booking = await BookingService.manageBookingLookup(bookingReference, email);
      sendSuccess(res, booking, 'Booking found');
    } catch (err) {
      next(err);
    }
  },
};
