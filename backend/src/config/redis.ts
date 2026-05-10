import { env } from './env';
import { logger } from './logger';

// Mock Redis client for local development without Docker
export const redisClient = {
  ping: async () => 'PONG',
  get: async () => null,
  setex: async () => 'OK',
  del: async () => 1,
  keys: async () => [],
  quit: async () => 'OK',
  on: () => {},
};

const mockCacheStore: Record<string, string> = {};

export const cache = {
  async get<T>(key: string): Promise<T | null> {
    const data = mockCacheStore[key];
    return data ? (JSON.parse(data) as T) : null;
  },

  async set(key: string, value: unknown, _ttlSeconds = 300): Promise<void> {
    mockCacheStore[key] = JSON.stringify(value);
  },

  async del(key: string): Promise<void> {
    delete mockCacheStore[key];
  },

  async delPattern(pattern: string): Promise<void> {
    const regex = new RegExp(`^${pattern.replace(/\*/g, '.*')}$`);
    Object.keys(mockCacheStore).forEach((key) => {
      if (regex.test(key)) {
        delete mockCacheStore[key];
      }
    });
  },
};
