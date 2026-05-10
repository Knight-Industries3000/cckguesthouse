import { BookingRepository } from '../repositories/booking.repository';
import { RoomRepository } from '../repositories/room.repository';
import { prisma } from '../config/database';
import { EmailService } from './email.service';
import { CreateBookingDto } from '../validators/booking.validator';
import {
  BadRequestError,
  ConflictError,
  NotFoundError,
  ForbiddenError,
} from '../utils/errors';
import {
  generateBookingReference,
  calculateNights,
  calculateTax,
  parsePagination,
} from '../utils/helpers';
import { BookingStatus } from '../utils/enums';

const TAX_RATE = 0.15; // 15% VAT

export const BookingService = {
  async checkAvailability(roomId: string, checkIn: Date, checkOut: Date) {
    if (checkIn >= checkOut) {
      throw BadRequestError('Check-out must be after check-in.');
    }
    if (checkIn < new Date()) {
      throw BadRequestError('Check-in date cannot be in the past.');
    }

    const overlap = await BookingRepository.checkOverlap(roomId, checkIn, checkOut);
    return { available: !overlap };
  },

  async createBooking(guestId: string, dto: CreateBookingDto) {
    const checkIn = new Date(dto.checkIn);
    const checkOut = new Date(dto.checkOut);

    if (checkIn >= checkOut) {
      throw BadRequestError('Check-out must be after check-in.');
    }
    if (checkIn < new Date()) {
      throw BadRequestError('Check-in date cannot be in the past.');
    }

    const room = await RoomRepository.findById(dto.roomId);
    if (!room) throw NotFoundError('Room not found');
    if (!room.isActive) throw BadRequestError('This room is not available for booking.');

    if (dto.guestsCount > room.maxGuests) {
      throw BadRequestError(
        `This room accommodates a maximum of ${room.maxGuests} guests.`
      );
    }

    // Prevent overlapping bookings (atomic check)
    const overlap = await BookingRepository.checkOverlap(dto.roomId, checkIn, checkOut);
    if (overlap) {
      throw ConflictError('This room is not available for the selected dates.');
    }

    // Pricing
    const nights = calculateNights(checkIn, checkOut);
    if (nights < 1) throw BadRequestError('Minimum stay is 1 night.');

    // Apply seasonal rate if applicable
    const seasonalRate = await prisma.seasonalRate.findFirst({
      where: {
        roomId: dto.roomId,
        startDate: { lte: checkIn },
        endDate: { gte: checkOut },
      },
    });

    const multiplier = seasonalRate?.multiplier ?? 1;
    const basePrice = parseFloat((room.pricePerNight * nights * multiplier).toFixed(2));
    const taxes = calculateTax(basePrice, TAX_RATE);
    const totalPrice = parseFloat((basePrice + taxes).toFixed(2));

    const booking = await BookingRepository.create({
      bookingReference: generateBookingReference(),
      guestId,
      roomId: dto.roomId,
      checkIn,
      checkOut,
      guestsCount: dto.guestsCount,
      basePrice,
      taxes,
      totalPrice,
      specialRequests: dto.specialRequests,
    });

    // Fetch complete booking for email
    const fullBooking = await BookingRepository.findById(booking.id);
    if (fullBooking) {
      await EmailService.sendBookingConfirmation(fullBooking.guest.email, fullBooking);
    }

    return booking;
  },

  async getBookingById(id: string, requestingUserId: string, isAdmin: boolean) {
    const booking = await BookingRepository.findById(id);
    if (!booking) throw NotFoundError('Booking not found');

    if (!isAdmin && booking.guestId !== requestingUserId) {
      throw ForbiddenError('You do not have access to this booking.');
    }

    return booking;
  },

  async getMyBookings(guestId: string, query: Record<string, unknown>) {
    const { page, limit, skip } = parsePagination(query);
    const [bookings, total] = await Promise.all([
      BookingRepository.findByGuestId(guestId, skip, limit),
      BookingRepository.count({ guestId }),
    ]);
    return { bookings, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  },

  async getAllBookings(query: Record<string, unknown>) {
    const { page, limit, skip } = parsePagination(query);
    const filter = { status: query.status as BookingStatus | undefined };
    const [bookings, total] = await Promise.all([
      BookingRepository.findAll(filter, skip, limit),
      BookingRepository.count(filter),
    ]);
    return { bookings, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  },

  async cancelBooking(bookingId: string, userId: string, isAdmin: boolean, reason?: string) {
    const booking = await BookingRepository.findById(bookingId);
    if (!booking) throw NotFoundError('Booking not found');

    if (!isAdmin && booking.guestId !== userId) {
      throw ForbiddenError('You can only cancel your own bookings.');
    }

    if (['CANCELLED', 'REFUNDED', 'CHECKED_OUT'].includes(booking.status)) {
      throw BadRequestError(`Booking cannot be cancelled — current status: ${booking.status}`);
    }

    const updated = await BookingRepository.updateStatus(
      bookingId,
      BookingStatus.CANCELLED,
      reason
    );

    await EmailService.sendCancellationConfirmation(booking.guest.email, booking);

    return updated;
  },

  async updateBookingStatus(bookingId: string, status: BookingStatus, reason?: string) {
    const booking = await BookingRepository.findById(bookingId);
    if (!booking) throw NotFoundError('Booking not found');
    return BookingRepository.updateStatus(bookingId, status, reason);
  },

  async manageBookingLookup(bookingReference: string, email: string) {
    const booking = await BookingRepository.findByReference(bookingReference);
    if (!booking || booking.guest.email.toLowerCase() !== email.toLowerCase()) {
      throw NotFoundError('No booking found with that reference and email.');
    }
    return booking;
  },
};
