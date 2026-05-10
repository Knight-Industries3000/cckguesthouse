import { Request, Response, NextFunction } from 'express';
import { AppError, HTTP_STATUS } from '../utils/errors';
import { logger } from '../config/logger';
import { env } from '../config/env';
import { Prisma } from '@prisma/client';
import { ZodError } from 'zod';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  logger.error({ err, stack: err.stack }, `Error: ${err.message}`);

  // ── Operational AppErrors ───────────────────────────────────────────────────
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  // ── Zod Validation Errors ──────────────────────────────────────────────────
  if (err instanceof ZodError) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: 'Validation error',
      errors: err.flatten().fieldErrors,
    });
    return;
  }

  // ── Prisma Known Errors ────────────────────────────────────────────────────
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      // Unique constraint violation
      res.status(HTTP_STATUS.CONFLICT).json({
        success: false,
        message: 'A record with that value already exists.',
      });
      return;
    }
    if (err.code === 'P2025') {
      // Record not found
      res.status(HTTP_STATUS.NOT_FOUND).json({
        success: false,
        message: 'Record not found.',
      });
      return;
    }
  }

  // ── JWT Errors ─────────────────────────────────────────────────────────────
  if (err.name === 'JsonWebTokenError') {
    res.status(HTTP_STATUS.UNAUTHORIZED).json({
      success: false,
      message: 'Invalid token.',
    });
    return;
  }
  if (err.name === 'TokenExpiredError') {
    res.status(HTTP_STATUS.UNAUTHORIZED).json({
      success: false,
      message: 'Token expired.',
    });
    return;
  }

  // ── Default 500 ────────────────────────────────────────────────────────────
  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    success: false,
    message: 'Internal server error.',
    ...(env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
};
