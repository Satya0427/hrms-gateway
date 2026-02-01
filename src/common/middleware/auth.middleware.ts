import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import logger from '../../config/logger';
import { env } from '../../config/env';
import { apiErrorResponse } from '../utils/api_response';
import { MESSAGES } from '../utils/messages';
import { TokenPayload, verifyAccessToken } from '../utils/token_methods';

// Extend Express Request to include user data
declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
      token?: string;
    }
  }
}

export const accessTokenValidator = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      res.status(401).json(
        apiErrorResponse(401, MESSAGES.AUTHORIZATION_HEADER_MISSING)
      );
      return;
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      res.status(401).json(
        apiErrorResponse(401, MESSAGES.ACCESS_TOKEN_MISSING)
      );
      return;
    }

    const payload = verifyAccessToken(token);

    if (!payload) {
      res.status(401).json(
        apiErrorResponse(401, MESSAGES.INVALID_TOKEN)
      );
      return;
    }

    req.user = payload;
    req.token = token;
    next();
  } catch (error) {
    logger.error('Token validation error:', error);
    res.status(401).json(
      apiErrorResponse(401, MESSAGES.INVALID_TOKEN)
    );
  }
};

export const optionalTokenValidator = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      next();
      return;
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      next();
      return;
    }

    const payload = verifyAccessToken(token);

    if (payload) {
      req.user = payload;
      req.token = token;
    }

    next();
  } catch (error) {
    logger.error('Optional token validation error:', error);
    next();
  }
};
