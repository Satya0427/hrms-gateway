import { Request, Response, NextFunction } from 'express';
import logger from '../../config/logger';
import { apiErrorResponse } from '../utils/api_response';
import { MESSAGES } from '../utils/messages';

export interface CustomError extends Error {
  status?: number;
  code?: string;
  type?: string;
  cause?: any;
  errors?: any;
}

export const wrongRouteErrorHandler = (
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const status = 404;
  const message = `Cannot find ${req.method}: ${req.originalUrl} on this server`;
  
  logger.warn(`Route not found: ${req.method} ${req.originalUrl}`);
  
  res.status(status).json(apiErrorResponse(status, message));
};

export const globalErrorHandler = (
  error: CustomError,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  logger.error('Global error handler caught:', error);

  let status = error.status || 500;
  let message = error.message || MESSAGES.ERROR;

  // Handle specific error types
  if (error.type === 'entity.parse.failed') {
    status = 400;
    message = 'Request payload error';
  } else if (error.code === '11000') {
    status = 409;
    message = 'Duplicate field value entered';
  } else if (error.name === 'ValidationError') {
    status = 400;
    const firstError = Object.values(error.errors || {})[0] as any;
    message = firstError?.message || 'Validation error';
  } else if (error.name === 'JsonWebTokenError') {
    status = 401;
    message = MESSAGES.INVALID_TOKEN;
  } else if (error.name === 'TokenExpiredError') {
    status = 401;
    message = MESSAGES.TOKEN_EXPIRED;
  }

  res.status(status).json(
    apiErrorResponse(status, message, error.message)
  );
};

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const startTime = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - startTime;
    logger.info({
      method: req.method,
      path: req.path,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
    });
  });

  next();
};
