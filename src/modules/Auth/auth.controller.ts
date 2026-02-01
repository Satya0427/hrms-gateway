import { Request, Response } from 'express';
import { asyncErrorHandler } from '../../common/utils/async_error_handler';
import { apiResponse, apiErrorResponse } from '../../common/utils/api_response';
import logger from '../../config/logger';
import { 
  LoginRequest, 
  RegisterRequest, 
  RefreshTokenRequest,
  ChangePasswordRequest,
  UpdateProfileRequest 
} from './auth.validator';

/**
 * Login API Handler
 * POST /api/auth/login
 * Body: { email, password }
 */
export const loginApiHandler = asyncErrorHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body as LoginRequest;

  try {
    // Mock response - in real implementation, call auth microservice
    const mockResponse = {
      accessToken: 'mock_access_token',
      refreshToken: 'mock_refresh_token',
      user: {
        id: '1',
        email,
        firstName: 'Test',
        lastName: 'User',
        isEmailVerified: true,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    };

    logger.info(`User logged in: ${email}`);

    res.json(
      apiResponse(200, 'Login successful', mockResponse)
    );
  } catch (error: any) {
    logger.error(`Login failed for ${email}:`, error);
    res.status(500).json(
      apiErrorResponse(500, 'Login failed')
    );
  }
});

/**
 * Register API Handler
 * POST /api/auth/register
 * Body: { email, password, firstName, lastName, phone?, designation? }
 */
export const registerApiHandler = asyncErrorHandler(async (req: Request, res: Response) => {
  const registrationData = req.body as RegisterRequest;

  try {
    // Mock response - in real implementation, call auth microservice
    const mockResponse = {
      accessToken: 'mock_access_token',
      refreshToken: 'mock_refresh_token',
      user: {
        id: '1',
        email: registrationData.email,
        firstName: registrationData.firstName,
        lastName: registrationData.lastName,
        phone: registrationData.phone,
        designation: registrationData.designation,
        isEmailVerified: false,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    };

    logger.info(`New user registered: ${registrationData.email}`);

    res.status(201).json(
      apiResponse(201, 'Registration successful', mockResponse)
    );
  } catch (error: any) {
    logger.error(`Registration failed for ${registrationData.email}:`, error);
    res.status(500).json(
      apiErrorResponse(500, 'Registration failed')
    );
  }
});

/**
 * Logout API Handler
 * POST /api/auth/logout
 * Headers: Authorization: Bearer <token>
 */
export const logoutApiHandler = asyncErrorHandler(async (req: Request, res: Response) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(400).json(
        apiErrorResponse(400, 'Token not provided')
      );
    }

    // Mock logout - in real implementation, call auth microservice
    logger.info('User logged out');

    res.json(
      apiResponse(200, 'Logout successful', null)
    );
  } catch (error: any) {
    logger.error('Logout failed:', error);
    res.status(500).json(
      apiErrorResponse(500, 'Logout failed')
    );
  }
});

/**
 * Refresh Token API Handler
 * POST /api/auth/refresh-token
 * Body: { refreshToken }
 */
export const refreshTokenApiHandler = asyncErrorHandler(async (req: Request, res: Response) => {
  const { refreshToken } = req.body as RefreshTokenRequest;

  try {
    // Mock response - in real implementation, call auth microservice
    const mockResponse = {
      accessToken: 'new_mock_access_token',
      refreshToken: 'new_mock_refresh_token'
    };

    logger.info('Token refreshed successfully');

    res.json(
      apiResponse(200, 'Token refreshed successfully', mockResponse)
    );
  } catch (error: any) {
    logger.error('Token refresh failed:', error);
    res.status(401).json(
      apiErrorResponse(401, 'Token refresh failed')
    );
  }
});

/**
 * Change Password API Handler
 * POST /api/auth/change-password
 * Body: { currentPassword, newPassword, confirmPassword }
 * Headers: Authorization: Bearer <token>
 */
export const changePasswordApiHandler = asyncErrorHandler(async (req: Request, res: Response) => {
  const { currentPassword, newPassword } = req.body as ChangePasswordRequest;

  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(400).json(
        apiErrorResponse(400, 'Token not provided')
      );
    }

    // Mock response - in real implementation, call auth microservice
    logger.info('Password changed successfully');

    res.json(
      apiResponse(200, 'Password changed successfully', null)
    );
  } catch (error: any) {
    logger.error('Password change failed:', error);
    res.status(500).json(
      apiErrorResponse(500, 'Password change failed')
    );
  }
});

/**
 * Get Profile API Handler
 * GET /api/auth/profile
 * Headers: Authorization: Bearer <token>
 */
export const getProfileApiHandler = asyncErrorHandler(async (req: Request, res: Response) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(400).json(
        apiErrorResponse(400, 'Token not provided')
      );
    }

    // Mock response - in real implementation, call auth microservice
    const mockResponse = {
      id: '1',
      email: 'user@example.com',
      firstName: 'Test',
      lastName: 'User',
      phone: '1234567890',
      designation: 'Developer',
      isEmailVerified: true,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    res.json(
      apiResponse(200, 'Profile retrieved successfully', mockResponse)
    );
  } catch (error: any) {
    logger.error('Get profile failed:', error);
    res.status(500).json(
      apiErrorResponse(500, 'Failed to retrieve profile')
    );
  }
});

/**
 * Update Profile API Handler
 * PUT /api/auth/profile
 * Body: { firstName?, lastName?, phone?, designation?, department? }
 * Headers: Authorization: Bearer <token>
 */
export const updateProfileApiHandler = asyncErrorHandler(async (req: Request, res: Response) => {
  const updateData = req.body as UpdateProfileRequest;

  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(400).json(
        apiErrorResponse(400, 'Token not provided')
      );
    }

    // Mock response - in real implementation, call auth microservice
    const mockResponse = {
      id: '1',
      email: 'user@example.com',
      firstName: updateData.firstName || 'Test',
      lastName: updateData.lastName || 'User',
      phone: updateData.phone || '1234567890',
      designation: updateData.designation || 'Developer',
      department: updateData.department || 'Engineering',
      isEmailVerified: true,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    logger.info('Profile updated successfully');

    res.json(
      apiResponse(200, 'Profile updated successfully', mockResponse)
    );
  } catch (error: any) {
    logger.error('Profile update failed:', error);
    res.status(500).json(
      apiErrorResponse(500, 'Profile update failed')
    );
  }
});

// Export handlers with shorter names
export {
  loginApiHandler as login,
  registerApiHandler as register,
  logoutApiHandler as logout,
  refreshTokenApiHandler as refreshToken,
  changePasswordApiHandler as changePassword,
  getProfileApiHandler as getProfile,
  updateProfileApiHandler as updateProfile,
};
