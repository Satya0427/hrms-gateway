/**
 * EXAMPLE: User Microservice
 * This is a stub example showing how to structure a microservice
 * for use with this gateway.
 * 
 * Your actual implementation should handle:
 * - User profile management
 * - User CRUD operations
 * - User data validation
 * - Database operations
 */

import express, { Express, Request, Response } from 'express';

const app: Express = express();
app.use(express.json());

const PORT = 3002;

// Get all users
app.get('/', (req: Request, res: Response) => {
  // TODO: Implement user retrieval
  // 1. Query database for all users
  // 2. Apply pagination if needed
  // 3. Return user list

  res.json({
    status: 200,
    message: 'Users retrieved successfully',
    data: [
      {
        userId: '1',
        email: 'user1@example.com',
        name: 'User One',
      },
    ],
  });
});

// Get user by ID
app.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;

  // TODO: Implement single user retrieval
  // 1. Query database for user by ID
  // 2. Return user details

  res.json({
    status: 200,
    message: 'User retrieved successfully',
    data: {
      userId: id,
      email: 'user@example.com',
      name: 'User Name',
    },
  });
});

// Update user
app.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData = req.body;

  // TODO: Implement user update
  // 1. Validate input
  // 2. Update user in database
  // 3. Return updated user data

  res.json({
    status: 200,
    message: 'User updated successfully',
    data: {
      userId: id,
      ...updateData,
    },
  });
});

// Delete user
app.delete('/:id', (req: Request, res: Response) => {
  const { id } = req.params;

  // TODO: Implement user deletion
  // 1. Verify user exists
  // 2. Delete user from database
  // 3. Return success response

  res.json({
    status: 200,
    message: 'User deleted successfully',
  });
});

app.listen(PORT, () => {
  console.log(`User microservice running on port ${PORT}`);
});
