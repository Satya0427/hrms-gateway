/**
 * EXAMPLE: Auth Microservice
 * This is a stub example showing how to structure a microservice
 * for use with this gateway.
 * 
 * Your actual implementation should handle:
 * - User registration
 * - Login and password verification
 * - JWT token generation
 * - Token refresh logic
 * - User logout
 */

import express, { Express, Request, Response } from 'express';

const app: Express = express();
app.use(express.json());

const PORT = 3001;

// Login endpoint
app.post('/login', (req: Request, res: Response) => {
  const { email, password } = req.body;

  // TODO: Implement actual authentication logic
  // 1. Query database for user
  // 2. Verify password
  // 3. Generate JWT tokens
  // 4. Return tokens to gateway

  res.json({
    status: 200,
    message: 'Login successful',
    data: {
      accessToken: 'generated_access_token',
      refreshToken: 'generated_refresh_token',
      user: {
        userId: 'user_id',
        email: email,
        role: 'user',
      },
    },
  });
});

// Register endpoint
app.post('/register', (req: Request, res: Response) => {
  const { email, password, name } = req.body;

  // TODO: Implement user registration
  // 1. Validate input
  // 2. Check if user exists
  // 3. Hash password
  // 4. Save to database
  // 5. Return success response

  res.status(201).json({
    status: 201,
    message: 'User registered successfully',
    data: {
      userId: 'new_user_id',
      email: email,
      name: name,
    },
  });
});

// Refresh token endpoint
app.post('/refresh-token', (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  // TODO: Implement token refresh
  // 1. Verify refresh token
  // 2. Generate new access token
  // 3. Return new tokens

  res.json({
    status: 200,
    message: 'Token refreshed',
    data: {
      accessToken: 'new_access_token',
      refreshToken: 'new_refresh_token',
    },
  });
});

// Logout endpoint
app.post('/logout', (req: Request, res: Response) => {
  // TODO: Implement logout
  // 1. Invalidate tokens
  // 2. Clear sessions

  res.json({
    status: 200,
    message: 'Logout successful',
  });
});

app.listen(PORT, () => {
  console.log(`Auth microservice running on port ${PORT}`);
});
