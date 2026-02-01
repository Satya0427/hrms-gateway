import { z } from 'zod';

/**
 * Login Request Validator
 * Validates user email and password for authentication
 */
export const loginValidator = z.object({
  email: z
    .string()
    .email('Invalid email address')
    .min(1, 'Email is required')
    .toLowerCase()
    .trim(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters long')
    .max(100, 'Password must not exceed 100 characters')
    .min(1, 'Password is required'),
});

export type LoginRequest = z.infer<typeof loginValidator>;

/**
 * Register Request Validator
 * Validates new user registration data
 */
export const registerValidator = z.object({
  email: z
    .string()
    .email('Invalid email address')
    .min(1, 'Email is required')
    .toLowerCase()
    .trim(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters long')
    .max(100, 'Password must not exceed 100 characters')
    .min(1, 'Password is required'),
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must not exceed 50 characters')
    .min(1, 'First name is required')
    .trim(),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must not exceed 50 characters')
    .min(1, 'Last name is required')
    .trim(),
  phone: z
    .string()
    .regex(/^\d{10}$/, 'Phone must be a valid 10-digit number')
    .optional(),
  designation: z
    .string()
    .min(1, 'Designation is required')
    .max(100, 'Designation must not exceed 100 characters')
    .optional(),
});

export type RegisterRequest = z.infer<typeof registerValidator>;

/**
 * Refresh Token Request Validator
 * Validates refresh token for obtaining new access token
 */
export const refreshTokenValidator = z.object({
  refreshToken: z
    .string()
    .min(1, 'Refresh token is required')
    .min(10, 'Invalid refresh token format'),
});

export type RefreshTokenRequest = z.infer<typeof refreshTokenValidator>;

/**
 * Logout Request Validator
 * Validates logout request (typically requires token in header)
 */
export const logoutValidator = z.object({
  refreshToken: z
    .string()
    .min(1, 'Refresh token is required')
    .optional(),
});

export type LogoutRequest = z.infer<typeof logoutValidator>;

/**
 * Change Password Request Validator
 * Validates user password change request
 */
export const changePasswordValidator = z.object({
  currentPassword: z
    .string()
    .min(6, 'Current password must be at least 6 characters')
    .min(1, 'Current password is required'),
  newPassword: z
    .string()
    .min(6, 'New password must be at least 6 characters long')
    .max(100, 'New password must not exceed 100 characters')
    .min(1, 'New password is required'),
  confirmPassword: z
    .string()
    .min(1, 'Confirm password is required'),
}).refine((data: any) => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
}).refine((data: any) => data.currentPassword !== data.newPassword, {
  message: 'New password must be different from current password',
  path: ['newPassword'],
});

export type ChangePasswordRequest = z.infer<typeof changePasswordValidator>;

/**
 * Forgot Password Request Validator
 * Validates forgot password request
 */
export const forgotPasswordValidator = z.object({
  email: z
    .string()
    .email('Invalid email address')
    .min(1, 'Email is required')
    .toLowerCase()
    .trim(),
});

export type ForgotPasswordRequest = z.infer<typeof forgotPasswordValidator>;

/**
 * Reset Password Request Validator
 * Validates password reset with token
 */
export const resetPasswordValidator = z.object({
  token: z
    .string()
    .min(1, 'Reset token is required'),
  newPassword: z
    .string()
    .min(6, 'New password must be at least 6 characters long')
    .max(100, 'New password must not exceed 100 characters')
    .min(1, 'New password is required'),
  confirmPassword: z
    .string()
    .min(1, 'Confirm password is required'),
}).refine((data: any) => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export type ResetPasswordRequest = z.infer<typeof resetPasswordValidator>;

/**
 * Verify Email Request Validator
 * Validates email verification token
 */
export const verifyEmailValidator = z.object({
  token: z
    .string()
    .min(1, 'Verification token is required'),
});

export type VerifyEmailRequest = z.infer<typeof verifyEmailValidator>;

/**
 * Resend Verification Email Validator
 * Validates resend verification email request
 */
export const resendVerificationValidator = z.object({
  email: z
    .string()
    .email('Invalid email address')
    .min(1, 'Email is required')
    .toLowerCase()
    .trim(),
});

export type ResendVerificationRequest = z.infer<typeof resendVerificationValidator>;

/**
 * Update Profile Request Validator
 * Validates user profile update
 */
export const updateProfileValidator = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must not exceed 50 characters')
    .trim()
    .optional(),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must not exceed 50 characters')
    .trim()
    .optional(),
  phone: z
    .string()
    .regex(/^\d{10}$/, 'Phone must be a valid 10-digit number')
    .optional(),
  designation: z
    .string()
    .min(1, 'Designation must not be empty')
    .max(100, 'Designation must not exceed 100 characters')
    .trim()
    .optional(),
  department: z
    .string()
    .min(1, 'Department must not be empty')
    .max(100, 'Department must not exceed 100 characters')
    .trim()
    .optional(),
}).strict();

export type UpdateProfileRequest = z.infer<typeof updateProfileValidator>;

/**
 * Two-Factor Authentication Setup Validator
 * Validates 2FA setup request
 */
export const setupTwoFactorValidator = z.object({
  phoneNumber: z
    .string()
    .regex(/^\d{10}$/, 'Phone must be a valid 10-digit number'),
  method: z
    .enum(['sms', 'email', 'authenticator'])
    .default('sms'),
});

export type SetupTwoFactorRequest = z.infer<typeof setupTwoFactorValidator>;

/**
 * Verify Two-Factor Authentication Validator
 * Validates 2FA verification
 */
export const verifyTwoFactorValidator = z.object({
  code: z
    .string()
    .regex(/^\d{6}$/, 'Verification code must be 6 digits'),
});

export type VerifyTwoFactorRequest = z.infer<typeof verifyTwoFactorValidator>;
