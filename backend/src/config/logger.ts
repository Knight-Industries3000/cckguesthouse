import pino from 'pino';
import { env } from './env';

export const logger = pino({
  level: env.LOG_LEVEL,
  transport:
    env.NODE_ENV !== 'production'
      ? {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:yyyy-mm-dd HH:MM:ss',
            ignore: 'pid,hostname',
          },
        }
      : undefined,
  base: {
    env: env.NODE_ENV,
    service: 'cck-backend',
  },
  timestamp: pino.stdTimeFunctions.isoTime,
  redact: {
    paths: ['passwordHash', 'password', 'refreshToken', 'authorization', '*.authorization'],
    censor: '[REDACTED]',
  },
});
