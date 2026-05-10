import { Response } from 'express';
import { HTTP_STATUS } from './errors';

interface ApiResponseMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

export const sendSuccess = <T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = HTTP_STATUS.OK,
  meta?: ApiResponseMeta
) => {
  const response: Record<string, unknown> = {
    success: true,
    message,
    data,
  };
  if (meta) response.meta = meta;
  return res.status(statusCode).json(response);
};

export const sendCreated = <T>(res: Response, data: T, message = 'Created successfully') =>
  sendSuccess(res, data, message, HTTP_STATUS.CREATED);

export const sendNoContent = (res: Response) => res.status(HTTP_STATUS.NO_CONTENT).send();

export const sendError = (
  res: Response,
  message: string,
  statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR,
  errors?: unknown[]
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
  });
};
