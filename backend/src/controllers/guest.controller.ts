import { Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { UserRepository } from '../repositories/user.repository';
import { sendSuccess, sendNoContent } from '../utils/response';
import { parsePagination } from '../utils/helpers';
import { NotFoundError, ForbiddenError } from '../utils/errors';
import { AuthenticatedRequest } from '../middleware/auth.middleware';
import { Role } from '../utils/enums';

export const GuestController = {
  async getAllGuests(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { page, limit, skip } = parsePagination(req.query);
      const [guests, total] = await Promise.all([
        UserRepository.findAll(skip, limit),
        UserRepository.count(),
      ]);
      sendSuccess(res, guests, 'Guests retrieved', 200, {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      });
    } catch (err) {
      next(err);
    }
  },

  async getGuestById(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const isAdmin = req.user?.role === Role.ADMIN || req.user?.role === Role.SUPER_ADMIN;
      const targetId = req.params.id;

      if (!isAdmin && req.user?.id !== targetId) {
        throw ForbiddenError('Access denied');
      }

      const user = await UserRepository.findById(targetId);
      if (!user) throw NotFoundError('Guest not found');

      // Include booking history
      const bookings = await prisma.booking.findMany({
        where: { guestId: targetId },
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: {
          id: true,
          bookingReference: true,
          checkIn: true,
          checkOut: true,
          totalPrice: true,
          status: true,
          room: { select: { roomName: true } },
        },
      });

      sendSuccess(res, { ...user, recentBookings: bookings }, 'Guest profile retrieved');
    } catch (err) {
      next(err);
    }
  },

  async updateGuest(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const isAdmin = req.user?.role === Role.ADMIN || req.user?.role === Role.SUPER_ADMIN;
      const targetId = req.params.id;

      if (!isAdmin && req.user?.id !== targetId) {
        throw ForbiddenError('You can only update your own profile');
      }

      const { firstName, lastName, phone } = req.body;
      const updated = await UserRepository.update(targetId, { firstName, lastName, phone });
      sendSuccess(res, updated, 'Profile updated');
    } catch (err) {
      next(err);
    }
  },

  async deactivateGuest(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      await UserRepository.update(req.params.id, { isActive: false });
      sendNoContent(res);
    } catch (err) {
      next(err);
    }
  },
};
