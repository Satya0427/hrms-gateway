# Auth API Validators Documentation

This document provides comprehensive information about the Zod validators created for the Auth API endpoints.

## Overview

All Auth API endpoints use Zod validators to ensure type-safe request validation. This provides runtime type checking and clear error messages for invalid requests.

## Installation

Zod has been installed in the project:
```bash
npm install zod
```

## Files Created/Modified

### 1. `src/modules/Auth/auth.validator.ts`
Contains all Zod schema definitions and TypeScript type inference for Auth endpoints.

**Key Features:**
- Email validation (RFC 5322 compliant)
- Password strength validation (min 6 characters)
- Phone number validation (10-digit format)
- Cross-field validation (password confirmation matching)
- Type-safe request/response types

### 2. `src/modules/Auth/auth.controller.ts`
Updated to use validators and provide proper request handling.

**Endpoints Implemented:**
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout (protected)
- `POST /api/auth/refresh-token` - Token refresh
- `POST /api/auth/change-password` - Change password (protected)
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### 3. `src/modules/Auth/auth.router.ts`
Routes with integrated validation middleware.

### 4. `src/common/middleware/validation.middleware.ts`
Reusable validation middleware factory.

**Exports:**
- `validateRequest(schema, source)` - Generic validation middleware
- `validateBody(schema)` - Validate request body
- `validateParams(schema)` - Validate URL parameters
- `validateQuery(schema)` - Validate query string

### 5. `src/modules/Auth/auth.types.ts`
TypeScript interfaces for Auth module.

## Validators Reference

### 1. **loginValidator**
Validates user login credentials.

```typescript
{
  email: string      // Valid email address
  password: string   // Min 6 characters
}
```

**Usage:**
```typescript
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

---

### 2. **registerValidator**
Validates new user registration data.

```typescript
{
  email: string           // Valid email address
  password: string        // Min 6 characters
  firstName: string       // 2-50 characters
  lastName: string        // 2-50 characters
  phone?: string          // Optional, 10-digit format
  designation?: string    // Optional, max 100 characters
}
```

**Usage:**
```typescript
POST /api/auth/register
Content-Type: application/json

{
  "email": "newuser@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "9876543210",
  "designation": "Software Developer"
}
```

---

### 3. **refreshTokenValidator**
Validates refresh token request.

```typescript
{
  refreshToken: string  // Valid refresh token
}
```

**Usage:**
```typescript
POST /api/auth/refresh-token
Content-Type: application/json

{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 4. **changePasswordValidator**
Validates password change with cross-field validation.

```typescript
{
  currentPassword: string   // Current password
  newPassword: string       // Min 6 characters, different from current
  confirmPassword: string   // Must match newPassword
}
```

**Validations:**
- `newPassword === confirmPassword`
- `currentPassword !== newPassword`

**Usage:**
```typescript
POST /api/auth/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "oldPassword123",
  "newPassword": "newPassword456",
  "confirmPassword": "newPassword456"
}
```

---

### 5. **updateProfileValidator**
Validates user profile updates (all fields optional).

```typescript
{
  firstName?: string        // 2-50 characters
  lastName?: string         // 2-50 characters
  phone?: string            // 10-digit format
  designation?: string      // Max 100 characters
  department?: string       // Max 100 characters
}
```

**Usage:**
```typescript
PUT /api/auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Jane",
  "phone": "9876543210",
  "designation": "Senior Developer"
}
```

---

### 6. **forgotPasswordValidator**
Validates forgot password request.

```typescript
{
  email: string  // Valid email address
}
```

---

### 7. **resetPasswordValidator**
Validates password reset with token.

```typescript
{
  token: string           // Reset token from email
  newPassword: string     // Min 6 characters
  confirmPassword: string // Must match newPassword
}
```

---

### 8. **verifyEmailValidator**
Validates email verification token.

```typescript
{
  token: string  // Email verification token
}
```

---

### 9. **setupTwoFactorValidator**
Validates 2FA setup request.

```typescript
{
  phoneNumber: string           // 10-digit format
  method?: 'sms' | 'email' | 'authenticator'  // Default: 'sms'
}
```

---

### 10. **verifyTwoFactorValidator**
Validates 2FA verification code.

```typescript
{
  code: string  // 6-digit verification code
}
```

---

## Error Responses

When validation fails, the API returns a 400 Bad Request response:

```typescript
{
  "status": 400,
  "message": "Validation Error",
  "timestamp": "2026-02-01T20:00:00.000Z"
}
```

---

## Using Validators in Routes

### Example: Protected Route with Validation

```typescript
import { Router } from 'express';
import { validateBody } from '../common/middleware/validation.middleware';
import { accessTokenValidator } from '../common/middleware/auth.middleware';
import { changePasswordValidator } from './auth.validator';
import { changePasswordApiHandler } from './auth.controller';

const router = Router();

// Protected route with validation
router.post(
  '/change-password',
  accessTokenValidator,                           // Auth middleware
  validateBody(changePasswordValidator),          // Validation middleware
  changePasswordApiHandler                        // Handler
);

export default router;
```

---

## Type Inference

All validators export TypeScript types via `z.infer`:

```typescript
import { loginValidator, LoginRequest } from './auth.validator';

// Use the inferred type
function handleLogin(data: LoginRequest) {
  console.log(data.email);    // TypeScript knows this is a string
  console.log(data.password); // TypeScript knows this is a string
}
```

---

## Testing Validators

### Testing with curl

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Register:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

**Change Password:**
```bash
curl -X POST http://localhost:3000/api/auth/change-password \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "currentPassword": "oldPassword123",
    "newPassword": "newPassword456",
    "confirmPassword": "newPassword456"
  }'
```

---

## Extending Validators

To add a new validator:

```typescript
import { z } from 'zod';

// Define schema
export const myNewValidator = z.object({
  field1: z.string().min(1, 'Field1 is required'),
  field2: z.number().positive('Field2 must be positive'),
});

// Export type
export type MyNewRequest = z.infer<typeof myNewValidator>;
```

Then use in routes:

```typescript
import { validateBody } from '../common/middleware/validation.middleware';
import { myNewValidator } from './auth.validator';

router.post('/my-endpoint', validateBody(myNewValidator), handler);
```

---

## Best Practices

1. **Always use validators** - Ensure all endpoints have validation
2. **Clear error messages** - Use descriptive validation messages
3. **Type safety** - Use inferred types for handler parameters
4. **Cross-field validation** - Use `.refine()` for complex validations
5. **Optional fields** - Use `.optional()` for optional fields
6. **Trim whitespace** - Use `.trim()` for string inputs
7. **Normalize email** - Use `.toLowerCase()` for email fields

---

## Summary

The Auth module now has:
- ✅ 10+ comprehensive Zod validators
- ✅ Type-safe request handling
- ✅ Clear validation error messages
- ✅ Protected routes with authentication
- ✅ 7 fully implemented endpoints
- ✅ Reusable validation middleware

All validators are production-ready and follow best practices for data validation.
