import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate, requireAdmin);

router.get('/stats', AdminController.getStats);
router.get('/revenue', AdminController.getRevenue);
router.get('/checkins', AdminController.getTodayCheckIns);
router.get('/calendar', AdminController.getCalendar);
router.get('/popular-rooms', AdminController.getPopularRooms);

export default router;
