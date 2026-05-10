import { Request, Response, NextFunction } from 'express';
import { RoomService } from '../services/room.service';
import { createRoomSchema, updateRoomSchema } from '../validators/room.validator';
import { sendSuccess, sendCreated, sendNoContent } from '../utils/response';

export const RoomController = {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await RoomService.getAllRooms(req.query as Record<string, unknown>);
      sendSuccess(res, result.rooms, 'Rooms retrieved', 200, result.meta);
    } catch (err) {
      next(err);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const room = await RoomService.getRoomById(req.params.id);
      sendSuccess(res, room, 'Room retrieved');
    } catch (err) {
      next(err);
    }
  },

  async getBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const room = await RoomService.getRoomBySlug(req.params.slug);
      sendSuccess(res, room, 'Room retrieved');
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = createRoomSchema.parse(req.body);
      const room = await RoomService.createRoom(dto);
      sendCreated(res, room, 'Room created successfully');
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const dto = updateRoomSchema.parse(req.body);
      const room = await RoomService.updateRoom(req.params.id, dto);
      sendSuccess(res, room, 'Room updated successfully');
    } catch (err) {
      next(err);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await RoomService.deleteRoom(req.params.id);
      sendNoContent(res);
    } catch (err) {
      next(err);
    }
  },
};
