import { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS } from '../utils/errors';

export const notFoundHandler = (_req: Request, res: Response, _next: NextFunction): void => {
  res.status(HTTP_STATUS.NOT_FOUND).json({
    success: false,
    message: `Route ${_req.method} ${_req.originalUrl} not found.`,
  });
};
