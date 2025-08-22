import { createClient, RedisClientType } from 'redis';
import { logger } from '../utils/logger';

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

let redisClient: RedisClientType;

export const connectRedis = async (): Promise<void> => {
  try {
    redisClient = createClient({
      url: REDIS_URL,
      socket: {
        reconnectStrategy: (retries) => {
          if (retries > 10) {
            logger.error('Redis 重连次数过多，停止重连');
            return false;
          }
          return Math.min(retries * 100, 3000);
        }
      }
    });

    redisClient.on('error', (err) => {
      logger.error('Redis 错误:', err);
    });

    redisClient.on('connect', () => {
      logger.info('Redis 连接成功');
    });

    redisClient.on('reconnecting', () => {
      logger.warn('Redis 正在重连...');
    });

    redisClient.on('ready', () => {
      logger.info('Redis 准备就绪');
    });

    await redisClient.connect();
    
  } catch (error) {
    logger.error('Redis 连接失败:', error);
    throw error;
  }
};

export const getRedisClient = (): RedisClientType => {
  if (!redisClient) {
    throw new Error('Redis 客户端未初始化');
  }
  return redisClient;
};

export const disconnectRedis = async (): Promise<void> => {
  try {
    if (redisClient) {
      await redisClient.quit();
      logger.info('Redis 连接已关闭');
    }
  } catch (error) {
    logger.error('关闭 Redis 连接时出错:', error);
    throw error;
  }
};