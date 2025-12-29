import { createClient } from "redis";

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

export const redisClient = createClient({
  url: REDIS_URL 
});

redisClient.on('error', (err) => {
  console.log('Redis client error:', err);
});

redisClient.connect().catch((err) => {
  console.error('Failed to connect to Redis:', err);
});