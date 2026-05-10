import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Stripe webhook — raw body, no auth
router.post('/webhook', PaymentController.webhook);

// Authenticated
router.post('/create-intent', authenticate, PaymentController.createIntent);
router.get('/:bookingId', authenticate, PaymentController.getPayment);

export default router;
