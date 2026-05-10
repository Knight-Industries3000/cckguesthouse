import { Request, Response, NextFunction } from 'express';
import { AdminService } from '../services/admin.service';
import { sendSuccess } from '../utils/response';

export const AdminController = {
  async getStats(_req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await AdminService.getDashboardStats();
      sendSuccess(res, stats, 'Dashboard stats retrieved');
    } catch (err) {
      next(err);
    }
  },

  async getRevenue(req: Request, res: Response, next: NextFunction) {
    try {
      const year = parseInt(String(req.query.year || new Date().getFullYear()), 10);
      const revenue = await AdminService.getMonthlyRevenue(year);
      sendSuccess(res, revenue, 'Revenue data retrieved');
    } catch (err) {
      next(err);
    }
  },

  async getTodayCheckIns(_req: Request, res: Response, next: NextFunction) {
    try {
      const checkins = await AdminService.getTodayCheckIns();
      sendSuccess(res, checkins, "Today's check-ins retrieved");
    } catch (err) {
      next(err);
    }
  },

  async getCalendar(req: Request, res: Response, next: NextFunction) {
    try {
      const month = parseInt(String(req.query.month || new Date().getMonth() + 1), 10);
      const year = parseInt(String(req.query.year || new Date().getFullYear()), 10);
      const calendar = await AdminService.getOccupancyCalendar(month, year);
      sendSuccess(res, calendar, 'Occupancy calendar retrieved');
    } catch (err) {
      next(err);
    }
  },

  async getPopularRooms(_req: Request, res: Response, next: NextFunction) {
    try {
      const rooms = await AdminService.getPopularRooms();
      sendSuccess(res, rooms, 'Popular rooms retrieved');
    } catch (err) {
      next(err);
    }
  },
};
