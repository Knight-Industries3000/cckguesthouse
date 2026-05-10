// ─── HTTP Status Codes ────────────────────────────────────────────────────────
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

// ─── Custom Application Error ─────────────────────────────────────────────────
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, AppError.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

// ─── Convenience Error Factories ──────────────────────────────────────────────
export const BadRequestError = (msg: string) =>
  new AppError(msg, HTTP_STATUS.BAD_REQUEST);

export const UnauthorizedError = (msg = 'Unauthorized') =>
  new AppError(msg, HTTP_STATUS.UNAUTHORIZED);

export const ForbiddenError = (msg = 'Forbidden') =>
  new AppError(msg, HTTP_STATUS.FORBIDDEN);

export const NotFoundError = (msg: string) =>
  new AppError(msg, HTTP_STATUS.NOT_FOUND);

export const ConflictError = (msg: string) =>
  new AppError(msg, HTTP_STATUS.CONFLICT);

export const InternalError = (msg = 'Internal server error') =>
  new AppError(msg, HTTP_STATUS.INTERNAL_SERVER_ERROR, false);
