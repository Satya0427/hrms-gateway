# HRMS API Gateway - TypeScript Configuration

## Overview
This is the API Gateway for the HRMS (Human Resource Management System) application. It routes requests to various microservices and handles authentication, logging, and error management.

## Technology Stack
- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **API Proxy**: Axios
- **Authentication**: JWT (JSON Web Tokens)
- **Logging**: Winston
- **CORS**: Express CORS

## Directory Structure

```
hrms-gateway/
├── src/
│   ├── app.ts                          # Express app configuration
│   ├── server.ts                       # Server entry point
│   ├── config/
│   │   ├── env.ts                     # Environment variables
│   │   └── logger.ts                  # Logger configuration
│   ├── common/
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts     # JWT authentication
│   │   │   └── error.middleware.ts    # Error handling
│   │   └── utils/
│   │       ├── api_response.ts        # API response formatter
│   │       ├── async_error_handler.ts # Async error wrapper
│   │       ├── messages.ts            # Message constants
│   │       └── token_methods.ts       # JWT utilities
│   ├── services/
│   │   └── microservice.proxy.ts      # Microservice proxy client
│   └── routes/
│       └── gateway.routes.ts          # Gateway routing logic
├── dist/                              # Compiled JavaScript (generated)
├── logs/                              # Application logs
├── .env                               # Environment variables
├── tsconfig.json                      # TypeScript configuration
├── nodemon.json                       # Nodemon configuration
├── package.json                       # Dependencies and scripts
└── README.md                          # This file
```

## Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Setup environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   NODE_ENV=development
   
   # JWT Configuration
   ACCESS_TOKEN_SECRET=your_access_token_secret_key_here
   REFRESH_TOKEN_SECRET=your_refresh_token_secret_key_here
   ACCESS_TOKEN_EXPIRY=15m
   REFRESH_TOKEN_EXPIRY=7d
   
   # Redis Configuration (optional)
   REDIS_HOST=localhost
   REDIS_PORT=6379
   REDIS_PASSWORD=
   
   # Microservices URLs
   MS_AUTH_URL=http://localhost:3001
   MS_USER_URL=http://localhost:3002
   MS_HR_URL=http://localhost:3003
   MS_ATTENDANCE_URL=http://localhost:3004
   MS_PAYROLL_URL=http://localhost:3005
   
   # CORS Origins
   CORS_ORIGINS=http://localhost:4201,http://192.168.0.8:4201
   
   # Logger
   LOG_LEVEL=info
   ```

## Running the Application

### Development Mode
```bash
npm run dev:watch
```

### Build TypeScript
```bash
npm run build
```

### Production Mode
```bash
npm start
```

### Clean Build
```bash
npm run clean
```

## API Endpoints

### Health Check
- `GET /api/gateway/health` - Gateway health status

### Authentication Service
- `POST /api/gateway/auth/login` - User login
- `POST /api/gateway/auth/register` - User registration
- `POST /api/gateway/auth/refresh-token` - Refresh access token
- `POST /api/gateway/auth/logout` - User logout

### User Service (Protected)
- `GET /api/gateway/users` - Get all users
- `GET /api/gateway/users/:id` - Get user by ID
- `PUT /api/gateway/users/:id` - Update user
- `DELETE /api/gateway/users/:id` - Delete user

### HR Service (Protected)
- `GET /api/gateway/hr/employees` - Get employees

### Attendance Service (Protected)
- `GET /api/gateway/attendance` - Get attendance records
- `POST /api/gateway/attendance/checkin` - Check in
- `POST /api/gateway/attendance/checkout` - Check out

### Payroll Service (Protected)
- `GET /api/gateway/payroll/salary` - Get salary information
- `GET /api/gateway/payroll/payslip/:id` - Get payslip

## Authentication

Protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <access_token>
```

## Error Handling

The gateway implements comprehensive error handling:
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 409: Conflict
- 500: Internal Server Error

All errors return a standardized response:
```json
{
  "status": 400,
  "message": "Error message",
  "error": "Detailed error information",
  "timestamp": "2024-02-01T10:30:00.000Z"
}
```

## Microservices Configuration

Update the microservice URLs in `.env` or `src/config/env.ts`:

| Service | Default URL | Port |
|---------|------------|------|
| Auth | http://localhost:3001 | 3001 |
| User | http://localhost:3002 | 3002 |
| HR | http://localhost:3003 | 3003 |
| Attendance | http://localhost:3004 | 3004 |
| Payroll | http://localhost:3005 | 3005 |

## Logging

Logs are stored in the `logs/` directory:
- `logs/error.log` - Error logs
- `logs/combined.log` - All logs

Log level can be configured via `LOG_LEVEL` environment variable.

## Features

✅ TypeScript support
✅ JWT Authentication
✅ Microservice routing
✅ Error handling
✅ Request logging
✅ CORS configuration
✅ Environment-based configuration
✅ Token validation middleware
✅ Graceful shutdown
✅ Request/Response logging

## Development Notes

1. **Adding New Routes**: Update `src/routes/gateway.routes.ts`
2. **Adding Microservices**: Update `src/config/env.ts` and `src/services/microservice.proxy.ts`
3. **Authentication**: Use `accessTokenValidator` middleware for protected routes
4. **Error Handling**: Always use `asyncErrorHandler` for route handlers

## License

ISC
# hrms-gateway
