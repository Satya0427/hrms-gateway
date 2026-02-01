export const MESSAGES = {
  // Auth Messages
  EMAIL: {
    REQUIRED: 'Email is required',
    TYPE: 'Email must be a string',
    INVALID: 'Invalid email format',
  },
  PASSWORD: {
    REQUIRED: 'Password is required',
    TYPE: 'Password must be a string',
    INVALID: 'Password must be at least 8 characters',
  },
  
  // General Messages
  SUCCESS: 'Operation successful',
  ERROR: 'An error occurred',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Access denied',
  NOT_FOUND: 'Resource not found',
  BAD_REQUEST: 'Bad request',
  
  // Token Messages
  ACCESS_TOKEN_MISSING: 'Access token is missing',
  AUTHORIZATION_HEADER_MISSING: 'Authorization header is missing',
  INVALID_TOKEN: 'Invalid or expired token',
  TOKEN_EXPIRED: 'Token has expired',
  REFRESH_TOKEN_INVALID: 'Invalid refresh token',
  
  // Service Messages
  SERVICE_UNAVAILABLE: 'Service is unavailable',
  GATEWAY_ERROR: 'Gateway error occurred',
};
