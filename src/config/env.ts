import dotenv from 'dotenv';

dotenv.config();

export const env = {
  PORT: parseInt(process.env.PORT || '3000', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',

  // JWT Configuration
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET || 'access_secret_key',
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET || 'refresh_secret_key',
  ACCESS_TOKEN_EXPIRY: process.env.ACCESS_TOKEN_EXPIRY || '15m',
  REFRESH_TOKEN_EXPIRY: process.env.REFRESH_TOKEN_EXPIRY || '7d',

  // Redis Configuration
  REDIS_HOST: process.env.REDIS_HOST || 'localhost',
  REDIS_PORT: parseInt(process.env.REDIS_PORT || '6379'),
  REDIS_PASSWORD: process.env.REDIS_PASSWORD || '',

  // Microservices Configuration
  MICROSERVICES: {
    AUTH: process.env.MS_AUTH_URL || 'http://localhost:3001',
    USER: process.env.MS_USER_URL || 'http://localhost:3002',
    HR: process.env.MS_HR_URL || 'http://localhost:3003',
    ATTENDANCE: process.env.MS_ATTENDANCE_URL || 'http://localhost:3004',
    PAYROLL: process.env.MS_PAYROLL_URL || 'http://localhost:3005',
  },

  // CORS Configuration
  CORS_ORIGINS: (process.env.CORS_ORIGINS || 'http://localhost:4201').split(','),

  // Logger
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
};
