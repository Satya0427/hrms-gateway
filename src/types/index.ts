/**
 * Global Type Definitions for HRMS Gateway
 */

export interface User {
  userId: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'hr' | 'manager';
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  status: number;
  message: string;
  data?: {
    user: User;
    tokens: AuthTokens;
  };
}

export interface Employee {
  employeeId: string;
  userId: string;
  department: string;
  position: string;
  hireDate: string;
  salary: number;
}

export interface AttendanceRecord {
  attendanceId: string;
  userId: string;
  date: string;
  checkInTime?: string;
  checkOutTime?: string;
  status: 'present' | 'absent' | 'late' | 'leave';
}

export interface Payslip {
  payslipId: string;
  userId: string;
  month: number;
  year: number;
  basicSalary: number;
  deductions: number;
  netSalary: number;
}

export interface GatewayRoute {
  path: string;
  microservice: string;
  method: string;
  requiresAuth: boolean;
  description: string;
}
