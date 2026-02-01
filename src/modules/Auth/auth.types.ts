/**
 * Auth Module Type Definitions
 */

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  designation?: string;
  department?: string;
  isEmailVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TokenPayload {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

export interface VerifyEmailResponse {
  message: string;
  isVerified: boolean;
}

export interface PasswordResetResponse {
  message: string;
  success: boolean;
}

export interface TwoFactorSetupResponse {
  secret: string;
  qrCode: string;
  method: 'sms' | 'email' | 'authenticator';
}
