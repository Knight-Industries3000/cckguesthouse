import { Router } from 'express';
import { RoomController } from '../controllers/room.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const router = Router();

// Public
router.get('/', RoomController.getAll);
router.get('/slug/:slug', RoomController.getBySlug);
router.get('/:id', RoomController.getById);

// Admin only
router.post('/', authenticate, requireAdmin, RoomController.create);
router.put('/:id', authenticate, requireAdmin, RoomController.update);
router.delete('/:id', authenticate, requireAdmin, RoomController.delete);

export default router;
