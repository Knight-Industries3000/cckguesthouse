import app from './app';
import { env } from './config/env';
import { logger } from './config/logger';
import { prisma } from './config/database';
import { redisClient } from './config/redis';

const server = app.listen(env.PORT, async () => {
  try {
    // Verify database connection
    await prisma.$connect();
    logger.info('✅ PostgreSQL connected via Prisma');

    // Verify Redis connection
    await redisClient.ping();
    logger.info('✅ Redis connected');

    logger.info(`🚀 CCK Backend running on port ${env.PORT} [${env.NODE_ENV}]`);
  } catch (error) {
    logger.error('❌ Failed to connect to services:', error);
    process.exit(1);
  }
});

// ─── Graceful Shutdown ───────────────────────────────────────────────────────
const shutdown = async (signal: string) => {
  logger.info(`Received ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    await prisma.$disconnect();
    await redisClient.quit();
    logger.info('Server closed. Goodbye.');
    process.exit(0);
  });

  // Force close after 10 seconds
  setTimeout(() => {
    logger.error('Forcefully shutting down after timeout');
    process.exit(1);
  }, 10_000);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  process.exit(1);
});
process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Rejection:', reason);
  process.exit(1);
});
