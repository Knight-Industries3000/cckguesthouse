import { prisma } from '../config/database';
import { BookingStatus, PaymentStatus } from '../utils/enums';

export const BookingRepository = {
  findById: (id: string) =>
    prisma.booking.findUnique({
      where: { id },
      include: {
        guest: { select: { id: true, firstName: true, lastName: true, email: true, phone: true } },
        room: { select: { id: true, roomName: true, slug: true, featuredImage: true } },
        payment: true,
      },
    }),

  findByReference: (bookingReference: string) =>
    prisma.booking.findUnique({
      where: { bookingReference },
      include: { guest: true, room: true, payment: true },
    }),

  findByGuestId: (guestId: string, skip: number, take: number) =>
    prisma.booking.findMany({
      where: { guestId },
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        room: { select: { id: true, roomName: true, slug: true, featuredImage: true } },
        payment: { select: { paymentStatus: true, amount: true } },
      },
    }),

  findAll: (
    filter: { status?: BookingStatus; guestId?: string; roomId?: string },
    skip: number,
    take: number
  ) =>
    prisma.booking.findMany({
      where: filter,
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        guest: { select: { id: true, firstName: true, lastName: true, email: true } },
        room: { select: { id: true, roomName: true } },
      },
    }),

  count: (filter: { status?: BookingStatus; guestId?: string }) =>
    prisma.booking.count({ where: filter }),

  create: (data: {
    bookingReference: string;
    guestId: string;
    roomId: string;
    checkIn: Date;
    checkOut: Date;
    guestsCount: number;
    basePrice: number;
    taxes: number;
    totalPrice: number;
    specialRequests?: string;
  }) => prisma.booking.create({ data }),

  updateStatus: (id: string, status: BookingStatus, cancellationReason?: string) =>
    prisma.booking.update({
      where: { id },
      data: { status, ...(cancellationReason && { cancellationReason }) },
    }),

  updatePaymentStatus: (id: string, paymentStatus: PaymentStatus) =>
    prisma.booking.update({ where: { id }, data: { paymentStatus } }),

  checkOverlap: (roomId: string, checkIn: Date, checkOut: Date, excludeBookingId?: string) =>
    prisma.booking.findFirst({
      where: {
        roomId,
        id: excludeBookingId ? { not: excludeBookingId } : undefined,
        status: { notIn: ['CANCELLED', 'REFUNDED'] },
        AND: [
          { checkIn: { lt: checkOut } },
          { checkOut: { gt: checkIn } },
        ],
      },
    }),

  // ─── Analytics Queries ────────────────────────────────────────────────────
  getTotalRevenue: () =>
    prisma.booking.aggregate({
      _sum: { totalPrice: true },
      where: { paymentStatus: 'PAID' },
    }),

  getMonthlyRevenue: (year: number) =>
    prisma.$queryRaw<{ month: number; revenue: number }[]>`
      SELECT
        EXTRACT(MONTH FROM "created_at") AS month,
        SUM("total_price") AS revenue
      FROM bookings
      WHERE
        EXTRACT(YEAR FROM "created_at") = ${year}
        AND "payment_status" = 'PAID'
      GROUP BY month
      ORDER BY month
    `,

  getTodayCheckIns: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return prisma.booking.findMany({
      where: {
        checkIn: { gte: today, lt: tomorrow },
        status: 'CONFIRMED',
      },
      include: {
        guest: { select: { firstName: true, lastName: true, email: true } },
        room: { select: { roomName: true } },
      },
    });
  },
};
