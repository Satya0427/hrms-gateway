import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import logger from './config/logger';
import { env } from './config/env';
import { requestLogger, wrongRouteErrorHandler, globalErrorHandler } from './common/middleware/error.middleware';
import MAIN_ROUTER from './routes/gateway.routes';

const app: Express = express();

// Trust proxy
app.set('trust proxy', 1);

// Request logging middleware
app.use(requestLogger);

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// CORS configuration
const corsOptions = {
  origin: env.CORS_ORIGINS,
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  maxAge: 86400, // 24 hours
};

app.use(cors(corsOptions));

// API Routes
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'HRMS API Gateway',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', MAIN_ROUTER);

// 404 Handler
app.use(wrongRouteErrorHandler);

// Global Error Handler (must be last)
app.use(globalErrorHandler);

export default app;
