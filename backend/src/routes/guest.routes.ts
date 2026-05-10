import { Router } from 'express';
import { GuestController } from '../controllers/guest.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);

// Admin: list all guests
router.get('/', requireAdmin, GuestController.getAllGuests);

// Self or Admin
router.get('/:id', GuestController.getGuestById);
router.put('/:id', GuestController.updateGuest);

// Admin only: deactivate
router.delete('/:id', requireAdmin, GuestController.deactivateGuest);

export default router;
