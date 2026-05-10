import { z } from 'zod';
import { RoomType } from '../utils/enums';

export const createRoomSchema = z.object({
  roomName: z.string().min(3).max(100),
  description: z.string().min(20),
  roomType: z.nativeEnum(RoomType),
  maxGuests: z.number().int().min(1).max(20),
  pricePerNight: z.number().positive(),
  amenities: z.array(z.string()).default([]),
  featuredImage: z.string().url().optional(),
  gallery: z.array(z.string().url()).default([]),
});

export const updateRoomSchema = createRoomSchema.partial();

export const roomFilterSchema = z.object({
  roomType: z.nativeEnum(RoomType).optional(),
  maxGuests: z.coerce.number().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  checkIn: z.string().datetime().optional(),
  checkOut: z.string().datetime().optional(),
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(10),
});

export type CreateRoomDto = z.infer<typeof createRoomSchema>;
export type UpdateRoomDto = z.infer<typeof updateRoomSchema>;
