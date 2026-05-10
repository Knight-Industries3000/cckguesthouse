import { RoomRepository } from '../repositories/room.repository';
import { BookingRepository } from '../repositories/booking.repository';
import { prisma } from '../config/database';
import { cache } from '../config/redis';
import { CreateRoomDto, UpdateRoomDto } from '../validators/room.validator';
import { NotFoundError, ConflictError } from '../utils/errors';
import { parsePagination } from '../utils/helpers';
import { RoomType } from '../utils/enums';

const ROOM_CACHE_TTL = 300; // 5 minutes

export const RoomService = {
  async getAllRooms(query: Record<string, unknown>) {
    const cacheKey = `rooms:list:${JSON.stringify(query)}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const { page, limit, skip } = parsePagination(query);
    const filter = {
      roomType: query.roomType as RoomType | undefined,
      maxGuests: query.maxGuests ? Number(query.maxGuests) : undefined,
      minPrice: query.minPrice ? Number(query.minPrice) : undefined,
      maxPrice: query.maxPrice ? Number(query.maxPrice) : undefined,
    };

    // If date range given, find unavailable rooms first
    let excludeRoomIds: string[] = [];
    if (query.checkIn && query.checkOut) {
      const checkIn = new Date(String(query.checkIn));
      const checkOut = new Date(String(query.checkOut));
      const conflicting = await prisma.booking.findMany({
        where: {
          status: { notIn: ['CANCELLED', 'REFUNDED'] },
          AND: [{ checkIn: { lt: checkOut } }, { checkOut: { gt: checkIn } }],
        },
        select: { roomId: true },
      });
      excludeRoomIds = conflicting.map((b) => b.roomId);
    }

    const [rooms, total] = await Promise.all([
      RoomRepository.findAll({ ...filter, excludeRoomIds }, skip, limit),
      RoomRepository.count(filter),
    ]);

    const result = { rooms, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
    await cache.set(cacheKey, result, ROOM_CACHE_TTL);
    return result;
  },

  async getRoomById(id: string) {
    const cacheKey = `rooms:${id}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const room = await RoomRepository.findById(id);
    if (!room) throw NotFoundError('Room not found');

    await cache.set(cacheKey, room, ROOM_CACHE_TTL);
    return room;
  },

  async getRoomBySlug(slug: string) {
    const room = await RoomRepository.findBySlug(slug);
    if (!room) throw NotFoundError('Room not found');
    return room;
  },

  async createRoom(dto: CreateRoomDto) {
    const room = await RoomRepository.create(dto);
    await cache.delPattern('rooms:*');
    return room;
  },

  async updateRoom(id: string, dto: UpdateRoomDto) {
    const existing = await RoomRepository.findById(id);
    if (!existing) throw NotFoundError('Room not found');

    const updated = await RoomRepository.update(id, dto);
    await cache.del(`rooms:${id}`);
    await cache.delPattern('rooms:list:*');
    return updated;
  },

  async deleteRoom(id: string) {
    const existing = await RoomRepository.findById(id);
    if (!existing) throw NotFoundError('Room not found');

    // Check for active bookings
    const activeBooking = await prisma.booking.findFirst({
      where: { roomId: id, status: { in: ['PENDING', 'CONFIRMED', 'CHECKED_IN'] } },
    });
    if (activeBooking) {
      throw ConflictError('Cannot delete a room with active bookings.');
    }

    await RoomRepository.delete(id);
    await cache.del(`rooms:${id}`);
    await cache.delPattern('rooms:list:*');
  },
};
