import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authRateLimiter } from '../middleware/rateLimiter';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication endpoints
 */

/** @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new guest account
 *     tags: [Auth]
 *     security: []
 */
router.post('/register', authRateLimiter, AuthController.register);

/** @swagger
 * /auth/login:
 *   post:
 *     summary: Login
 *     tags: [Auth]
 *     security: []
 */
router.post('/login', authRateLimiter, AuthController.login);

router.post('/refresh', AuthController.refresh);
router.post('/logout', authenticate, AuthController.logout);
router.get('/me', authenticate, AuthController.getMe);

export default router;
