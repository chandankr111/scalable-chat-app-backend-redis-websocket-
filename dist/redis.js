"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisClient = void 0;
const redis_1 = require("redis");
const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
exports.redisClient = (0, redis_1.createClient)({
    url: REDIS_URL
});
exports.redisClient.on('error', (err) => {
    console.log('Redis client error:', err);
});
exports.redisClient.connect().catch((err) => {
    console.error('Failed to connect to Redis:', err);
});
