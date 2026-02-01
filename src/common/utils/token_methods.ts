import jwt, { SignOptions, VerifyOptions } from 'jsonwebtoken';
import { env } from '../../config/env';
import logger from '../../config/logger';

export interface TokenPayload {
  userId: string;
  email: string;
  sessionId: string;
  iat?: number;
  exp?: number;
}

export const generateAccessToken = (payload: Omit<TokenPayload, 'iat' | 'exp'>): string => {
  try {
    return jwt.sign(payload, env.ACCESS_TOKEN_SECRET, {
      expiresIn: env.ACCESS_TOKEN_EXPIRY,
    } as any);
  } catch (error) {
    logger.error('Error generating access token:', error);
    throw error;
  }
};

export const generateRefreshToken = (payload: Omit<TokenPayload, 'iat' | 'exp'>): string => {
  try {
    return jwt.sign(payload, env.REFRESH_TOKEN_SECRET, {
      expiresIn: env.REFRESH_TOKEN_EXPIRY,
    } as any);
  } catch (error) {
    logger.error('Error generating refresh token:', error);
    throw error;
  }
};

export const verifyAccessToken = (token: string): TokenPayload | null => {
  try {
    const verifyOptions: VerifyOptions = {};
    return jwt.verify(token, env.ACCESS_TOKEN_SECRET, verifyOptions) as TokenPayload;
  } catch (error) {
    logger.error('Error verifying access token:', error);
    return null;
  }
};

export const verifyRefreshToken = (token: string): TokenPayload | null => {
  try {
    const verifyOptions: VerifyOptions = {};
    return jwt.verify(token, env.REFRESH_TOKEN_SECRET, verifyOptions) as TokenPayload;
  } catch (error) {
    logger.error('Error verifying refresh token:', error);
    return null;
  }
};

export const decodeToken = (token: string): TokenPayload | null => {
  try {
    return jwt.decode(token) as TokenPayload | null;
  } catch (error) {
    logger.error('Error decoding token:', error);
    return null;
  }
};
