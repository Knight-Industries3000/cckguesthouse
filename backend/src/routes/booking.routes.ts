import { Router } from 'express';
import { BookingController } from '../controllers/booking.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { bookingRateLimiter } from '../middleware/rateLimiter';

const router = Router();

// Public — guest booking management lookup (no account needed)
router.post('/manage', BookingController.manageBooking);
router.post('/check-availability', BookingController.checkAvailability);

// Authenticated
router.post('/', authenticate, bookingRateLimiter, BookingController.create);
router.get('/', authenticate, BookingController.getAll);
router.get('/:id', authenticate, BookingController.getById);
router.patch('/:id/cancel', authenticate, BookingController.cancel);

// Admin only
router.patch('/:id/status', authenticate, requireAdmin, BookingController.updateStatus);

export default router;
