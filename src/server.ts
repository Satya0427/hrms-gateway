import app from './app';
import { env } from './config/env';
import logger from './config/logger';

const PORT = env.PORT;

async function startServer() {
  try {
    app.listen(PORT, () => {
      logger.info(`========================================`);
      logger.info(`HRMS API Gateway started successfully`);
      logger.info(`Server running at: http://localhost:${PORT}`);
      logger.info(`Environment: ${env.NODE_ENV}`);
      logger.info(`========================================`);
      console.log(`\n✅ Server is running on port ${PORT}\n`);
    });
  } catch (error) {
    logger.error(`❌ Failed to start server:`, error);
    console.error(`\n❌ Error starting server:`, error);
    process.exit(1);
  }
}

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('SIGINT signal received: closing HTTP server');
  process.exit(0);
});

startServer();
