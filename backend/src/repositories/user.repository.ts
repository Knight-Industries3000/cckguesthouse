import { prisma } from '../config/database';
import { Role } from '../utils/enums';

export const UserRepository = {
  findById: (id: string) =>
    prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        role: true,
        isVerified: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        lastLoginAt: true,
      },
    }),

  findByEmail: (email: string) =>
    prisma.user.findUnique({ where: { email } }),

  findByEmailWithHash: (email: string) =>
    prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        passwordHash: true,
        role: true,
        isActive: true,
        refreshToken: true,
      },
    }),

  create: (data: {
    firstName: string;
    lastName: string;
    email: string;
    passwordHash: string;
    phone?: string;
    role?: Role;
  }) => prisma.user.create({ data }),

  update: (id: string, data: Partial<{ firstName: string; lastName: string; phone: string; isActive: boolean }>) =>
    prisma.user.update({ where: { id }, data }),

  updateRefreshToken: (id: string, refreshToken: string | null) =>
    prisma.user.update({ where: { id }, data: { refreshToken } }),

  updateLastLogin: (id: string) =>
    prisma.user.update({ where: { id }, data: { lastLoginAt: new Date() } }),

  findAll: (skip: number, take: number) =>
    prisma.user.findMany({
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        role: true,
        isActive: true,
        createdAt: true,
        _count: { select: { bookings: true } },
      },
    }),

  count: () => prisma.user.count(),
};
