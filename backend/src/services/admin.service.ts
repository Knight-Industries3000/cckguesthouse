import { prisma } from '../config/database';
import { cache } from '../config/redis';

export const AdminService = {
  async getDashboardStats() {
    const cacheKey = 'admin:stats';
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const [
      totalBookings,
      pendingPayments,
      totalRooms,
      totalGuests,
      revenueTotal,
      monthRevenue,
      checkInsToday,
      checkOutsToday,
      activeBookings,
    ] = await Promise.all([
      prisma.booking.count(),
      prisma.booking.count({ where: { paymentStatus: 'PENDING' } }),
      prisma.room.count({ where: { isActive: true } }),
      prisma.user.count({ where: { role: 'GUEST' } }),
      prisma.booking.aggregate({
        _sum: { totalPrice: true },
        where: { paymentStatus: 'PAID' },
      }),
      prisma.booking.aggregate({
        _sum: { totalPrice: true },
        where: {
          paymentStatus: 'PAID',
          createdAt: { gte: firstDayOfMonth },
        },
      }),
      prisma.booking.count({
        where: { checkIn: { gte: today, lt: tomorrow }, status: 'CONFIRMED' },
      }),
      prisma.booking.count({
        where: { checkOut: { gte: today, lt: tomorrow }, status: 'CHECKED_IN' },
      }),
      prisma.booking.count({
        where: { status: { in: ['CONFIRMED', 'CHECKED_IN'] } },
      }),
    ]);

    const stats = {
      totalBookings,
      pendingPayments,
      totalRooms,
      totalGuests,
      totalRevenue: revenueTotal._sum.totalPrice ?? 0,
      monthRevenue: monthRevenue._sum.totalPrice ?? 0,
      checkInsToday,
      checkOutsToday,
      activeBookings,
    };

    await cache.set(cacheKey, stats, 60); // 1-minute TTL
    return stats;
  },

  async getMonthlyRevenue(year: number) {
    const bookings = await prisma.booking.findMany({
      where: {
        paymentStatus: 'PAID',
        createdAt: {
          gte: new Date(year, 0, 1),
          lt: new Date(year + 1, 0, 1),
        },
      },
      select: { createdAt: true, totalPrice: true },
    });

    const revenueMap: Record<number, number> = {};
    bookings.forEach(b => {
      const month = b.createdAt.getMonth() + 1;
      revenueMap[month] = (revenueMap[month] || 0) + b.totalPrice;
    });

    return Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      revenue: revenueMap[i + 1] ?? 0,
    }));
  },

  async getTodayCheckIns() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return prisma.booking.findMany({
      where: { checkIn: { gte: today, lt: tomorrow }, status: 'CONFIRMED' },
      include: {
        guest: { select: { firstName: true, lastName: true, email: true, phone: true } },
        room: { select: { roomName: true } },
      },
      orderBy: { checkIn: 'asc' },
    });
  },

  async getOccupancyCalendar(month: number, year: number) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0); // last day of month

    const bookings = await prisma.booking.findMany({
      where: {
        status: { notIn: ['CANCELLED', 'REFUNDED'] },
        AND: [
          { checkIn: { lte: endDate } },
          { checkOut: { gte: startDate } },
        ],
      },
      select: {
        checkIn: true,
        checkOut: true,
        roomId: true,
        bookingReference: true,
        room: { select: { roomName: true } },
      },
    });

    return bookings;
  },

  async getPopularRooms() {
    return prisma.booking.groupBy({
      by: ['roomId'],
      _count: { roomId: true },
      _sum: { totalPrice: true },
      orderBy: { _count: { roomId: 'desc' } },
      take: 5,
    });
  },
};
