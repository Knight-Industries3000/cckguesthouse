import { prisma } from '../config/database';
import { RoomType } from '../utils/enums';
import { CreateRoomDto, UpdateRoomDto } from '../validators/room.validator';
import { slugify } from '../utils/helpers';

interface RoomFilter {
  roomType?: RoomType;
  maxGuests?: number;
  minPrice?: number;
  maxPrice?: number;
  isActive?: boolean;
  excludeRoomIds?: string[];
}

export const RoomRepository = {
  findById: (id: string) =>
    prisma.room.findUnique({
      where: { id },
      include: {
        reviews: {
          where: { isApproved: true },
          select: { rating: true, reviewText: true, createdAt: true, guest: { select: { firstName: true } } },
        },
        seasonalRates: true,
      },
    }),

  findBySlug: (slug: string) =>
    prisma.room.findUnique({
      where: { slug },
      include: { reviews: { where: { isApproved: true } }, seasonalRates: true },
    }),

  findAll: (filter: RoomFilter, skip: number, take: number) =>
    prisma.room.findMany({
      where: {
        isActive: filter.isActive ?? true,
        ...(filter.roomType && { roomType: filter.roomType }),
        ...(filter.maxGuests && { maxGuests: { gte: filter.maxGuests } }),
        ...(filter.minPrice || filter.maxPrice
          ? {
              pricePerNight: {
                ...(filter.minPrice && { gte: filter.minPrice }),
                ...(filter.maxPrice && { lte: filter.maxPrice }),
              },
            }
          : {}),
        ...(filter.excludeRoomIds?.length && { id: { notIn: filter.excludeRoomIds } }),
      },
      skip,
      take,
      orderBy: { createdAt: 'desc' },
    }),

  count: (filter: RoomFilter) =>
    prisma.room.count({
      where: {
        isActive: filter.isActive ?? true,
        ...(filter.roomType && { roomType: filter.roomType }),
        ...(filter.maxGuests && { maxGuests: { gte: filter.maxGuests } }),
      },
    }),

  create: (data: CreateRoomDto) =>
    prisma.room.create({
      data: {
        ...data,
        slug: slugify(data.roomName),
      },
    }),

  update: (id: string, data: UpdateRoomDto) =>
    prisma.room.update({
      where: { id },
      data: {
        ...data,
        ...(data.roomName && { slug: slugify(data.roomName) }),
      },
    }),

  delete: (id: string) =>
    prisma.room.update({ where: { id }, data: { isActive: false } }),

  hardDelete: (id: string) => prisma.room.delete({ where: { id } }),
};
