/**
 * Microservice Route Configuration
 * This defines all routes available through the gateway
 */

import { GatewayRoute } from '../types';

export const GATEWAY_ROUTES: GatewayRoute[] = [
  // Health Check
  {
    path: '/health',
    microservice: 'gateway',
    method: 'GET',
    requiresAuth: false,
    description: 'Check gateway health status',
  },

  // Auth Routes
  {
    path: '/auth/login',
    microservice: 'auth',
    method: 'POST',
    requiresAuth: false,
    description: 'User login',
  },
  {
    path: '/auth/register',
    microservice: 'auth',
    method: 'POST',
    requiresAuth: false,
    description: 'User registration',
  },
  {
    path: '/auth/refresh-token',
    microservice: 'auth',
    method: 'POST',
    requiresAuth: false,
    description: 'Refresh access token',
  },
  {
    path: '/auth/logout',
    microservice: 'auth',
    method: 'POST',
    requiresAuth: true,
    description: 'User logout',
  },

  // User Routes
  {
    path: '/users',
    microservice: 'user',
    method: 'GET',
    requiresAuth: true,
    description: 'Get all users',
  },
  {
    path: '/users/:id',
    microservice: 'user',
    method: 'GET',
    requiresAuth: true,
    description: 'Get user by ID',
  },
  {
    path: '/users/:id',
    microservice: 'user',
    method: 'PUT',
    requiresAuth: true,
    description: 'Update user',
  },
  {
    path: '/users/:id',
    microservice: 'user',
    method: 'DELETE',
    requiresAuth: true,
    description: 'Delete user',
  },

  // HR Routes
  {
    path: '/hr/employees',
    microservice: 'hr',
    method: 'GET',
    requiresAuth: true,
    description: 'Get all employees',
  },

  // Attendance Routes
  {
    path: '/attendance',
    microservice: 'attendance',
    method: 'GET',
    requiresAuth: true,
    description: 'Get attendance records',
  },
  {
    path: '/attendance/checkin',
    microservice: 'attendance',
    method: 'POST',
    requiresAuth: true,
    description: 'Employee check-in',
  },
  {
    path: '/attendance/checkout',
    microservice: 'attendance',
    method: 'POST',
    requiresAuth: true,
    description: 'Employee check-out',
  },

  // Payroll Routes
  {
    path: '/payroll/salary',
    microservice: 'payroll',
    method: 'GET',
    requiresAuth: true,
    description: 'Get salary information',
  },
  {
    path: '/payroll/payslip/:id',
    microservice: 'payroll',
    method: 'GET',
    requiresAuth: true,
    description: 'Get payslip by ID',
  },
];

export const MICROSERVICES_HEALTH_ENDPOINTS = {
  auth: 'http://localhost:3001/health',
  user: 'http://localhost:3002/health',
  hr: 'http://localhost:3003/health',
  attendance: 'http://localhost:3004/health',
  payroll: 'http://localhost:3005/health',
};
