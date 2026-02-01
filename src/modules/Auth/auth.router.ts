import { Router } from 'express';
import { validateBody } from '../../common/middleware/validation.middleware';
import { accessTokenValidator } from '../../common/middleware/auth.middleware';
import {
  loginApiHandler,
  registerApiHandler,
  logoutApiHandler,
  refreshTokenApiHandler,
  changePasswordApiHandler,
  getProfileApiHandler,
  updateProfileApiHandler,
} from './auth.controller';
import {
  loginValidator,
  registerValidator,
  refreshTokenValidator,
  changePasswordValidator,
  updateProfileValidator,
} from './auth.validator';

const AUTH_ROUTER = Router();

/**
 * POST /api/auth/login
 * Login with email and password
 */
AUTH_ROUTER.post('/login', validateBody(loginValidator), loginApiHandler);

/**
 * POST /api/auth/register
 * Register new user
 */
AUTH_ROUTER.post('/register', validateBody(registerValidator), registerApiHandler);

/**
 * POST /api/auth/logout
 * Logout user (requires authentication)
 */
AUTH_ROUTER.post('/logout', accessTokenValidator, logoutApiHandler);

/**
 * POST /api/auth/refresh-token
 * Refresh access token using refresh token
 */
AUTH_ROUTER.post('/refresh-token', validateBody(refreshTokenValidator), refreshTokenApiHandler);

/**
 * POST /api/auth/change-password
 * Change user password (requires authentication)
 */
AUTH_ROUTER.post(
  '/change-password',
  accessTokenValidator,
  validateBody(changePasswordValidator),
  changePasswordApiHandler
);

/**
 * GET /api/auth/profile
 * Get user profile (requires authentication)
 */
AUTH_ROUTER.get('/profile', accessTokenValidator, getProfileApiHandler);

/**
 * PUT /api/auth/profile
 * Update user profile (requires authentication)
 */
AUTH_ROUTER.put(
  '/profile',
  accessTokenValidator,
  validateBody(updateProfileValidator),
  updateProfileApiHandler
);

export default AUTH_ROUTER;