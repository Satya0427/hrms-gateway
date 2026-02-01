import { Router, Request, Response, NextFunction } from 'express';
import logger from '../config/logger';
import { apiResponse } from '../common/utils/api_response';
import { asyncErrorHandler } from '../common/utils/async_error_handler';
import { accessTokenValidator, optionalTokenValidator } from '../common/middleware/auth.middleware';
import AUTH_ROUTER from '../modules/Auth/auth.router';

const MAIN_ROUTER = Router();

/**
 * Health Check Endpoint
 */
MAIN_ROUTER.get('/gateway/health', asyncErrorHandler(async (req: Request, res: Response) => {
  res.json(
    apiResponse(200, 'Gateway is healthy', {
      status: 'running',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    })
  );
}));

/**
 * Auth Routes
 * POST   /api/auth/login          - Login
 * POST   /api/auth/register       - Register
 * POST   /api/auth/logout         - Logout (protected)
 * POST   /api/auth/refresh-token  - Refresh token
 * POST   /api/auth/change-password - Change password (protected)
 * GET    /api/auth/profile        - Get profile (protected)
 * PUT    /api/auth/profile        - Update profile (protected)
 */
MAIN_ROUTER.use('/auth', AUTH_ROUTER);

export default MAIN_ROUTER;
