import { Request, Response, NextFunction } from 'express';
import { PaymentService } from '../services/payment.service';
import { sendSuccess } from '../utils/response';
import { AuthenticatedRequest } from '../middleware/auth.middleware';

export const PaymentController = {
  async createIntent(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { bookingId } = req.body;
      if (!bookingId) {
        res.status(400).json({ success: false, message: 'bookingId is required' });
        return;
      }
      const result = await PaymentService.createPaymentIntent(bookingId, req.user!.id);
      sendSuccess(res, result, 'Payment intent created');
    } catch (err) {
      next(err);
    }
  },

  async webhook(req: Request, res: Response, next: NextFunction) {
    try {
      const sig = req.headers['stripe-signature'] as string;
      const result = await PaymentService.handleWebhook(req.body as Buffer, sig);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async getPayment(req: Request, res: Response, next: NextFunction) {
    try {
      const payment = await PaymentService.getPaymentByBookingId(req.params.bookingId);
      sendSuccess(res, payment, 'Payment retrieved');
    } catch (err) {
      next(err);
    }
  },
};
