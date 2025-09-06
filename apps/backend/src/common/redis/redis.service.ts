import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HealthIndicator, HealthIndicatorResult, HealthCheckError } from '@nestjs/terminus';
import Redis from 'ioredis';

@Injectable()
export class RedisService extends HealthIndicator implements OnModuleInit, OnModuleDestroy {
  private redisClient: Redis;
  private redisSubscriber: Redis;
  private redisPublisher: Redis;

  constructor(private configService: ConfigService) {
    super();
    
    // Try to use REDIS_URL first (Railway), fallback to individual config
    const redisUrl = this.configService.get<string>('REDIS_URL');
    let redisConfig;
    
    if (redisUrl) {
      redisConfig = {
        url: redisUrl,
        retryDelayOnFailover: 100,
        maxRetriesPerRequest: 3,
        lazyConnect: true, // Don't connect immediately
      };
    } else {
      redisConfig = {
        host: this.configService.get<string>('app.redis.host'),
        port: this.configService.get<number>('app.redis.port'),
        password: this.configService.get<string>('app.redis.password'),
        db: this.configService.get<number>('app.redis.db'),
        retryDelayOnFailover: 100,
        maxRetriesPerRequest: 3,
        lazyConnect: true, // Don't connect immediately
      };
    }

    this.redisClient = new Redis(redisConfig);
    this.redisSubscriber = new Redis(redisConfig);
    this.redisPublisher = new Redis(redisConfig);
  }

  async onModuleInit() {
    try {
      await this.redisClient.ping();
      await this.redisSubscriber.ping();
      await this.redisPublisher.ping();
      console.log('✅ Redis connected successfully');
    } catch (error) {
      console.error('❌ Redis connection failed:', error.message);
      console.log('⚠️  Application will continue without Redis functionality');
    }
  }

  async onModuleDestroy() {
    await this.redisClient.quit();
    await this.redisSubscriber.quit();
    await this.redisPublisher.quit();
    console.log('🔌 Redis disconnected');
  }

  // Basic operations
  async get(key: string): Promise<string | null> {
    return await this.redisClient.get(key);
  }

  async set(key: string, value: string, ttl?: number): Promise<void> {
    if (ttl) {
      await this.redisClient.setex(key, ttl, value);
    } else {
      await this.redisClient.set(key, value);
    }
  }

  async del(key: string): Promise<number> {
    return await this.redisClient.del(key);
  }

  async exists(key: string): Promise<number> {
    return await this.redisClient.exists(key);
  }

  async expire(key: string, ttl: number): Promise<number> {
    return await this.redisClient.expire(key, ttl);
  }

  // Hash operations
  async hget(key: string, field: string): Promise<string | null> {
    return await this.redisClient.hget(key, field);
  }

  async hset(key: string, field: string, value: string): Promise<number> {
    return await this.redisClient.hset(key, field, value);
  }

  async hgetall(key: string): Promise<Record<string, string>> {
    return await this.redisClient.hgetall(key);
  }

  async hdel(key: string, field: string): Promise<number> {
    return await this.redisClient.hdel(key, field);
  }

  // List operations
  async lpush(key: string, value: string): Promise<number> {
    return await this.redisClient.lpush(key, value);
  }

  async rpush(key: string, value: string): Promise<number> {
    return await this.redisClient.rpush(key, value);
  }

  async lpop(key: string): Promise<string | null> {
    return await this.redisClient.lpop(key);
  }

  async rpop(key: string): Promise<string | null> {
    return await this.redisClient.rpop(key);
  }

  async lrange(key: string, start: number, stop: number): Promise<string[]> {
    return await this.redisClient.lrange(key, start, stop);
  }

  // Set operations
  async sadd(key: string, member: string): Promise<number> {
    return await this.redisClient.sadd(key, member);
  }

  async srem(key: string, member: string): Promise<number> {
    return await this.redisClient.srem(key, member);
  }

  async smembers(key: string): Promise<string[]> {
    return await this.redisClient.smembers(key);
  }

  async sismember(key: string, member: string): Promise<number> {
    return await this.redisClient.sismember(key, member);
  }

  // Sorted set operations
  async zadd(key: string, score: number, member: string): Promise<number> {
    return await this.redisClient.zadd(key, score, member);
  }

  async zrem(key: string, member: string): Promise<number> {
    return await this.redisClient.zrem(key, member);
  }

  async zrange(key: string, start: number, stop: number): Promise<string[]> {
    return await this.redisClient.zrange(key, start, stop);
  }

  async zscore(key: string, member: string): Promise<number | null> {
    const result = await this.redisClient.zscore(key, member);
    return result ? parseFloat(result) : null;
  }

  // Pub/Sub operations
  async publish(channel: string, message: string): Promise<number> {
    return await this.redisPublisher.publish(channel, message);
  }

  async subscribe(channel: string, callback: (message: string) => void): Promise<void> {
    await this.redisSubscriber.subscribe(channel);
    this.redisSubscriber.on('message', (chan, message) => {
      if (chan === channel) {
        callback(message);
      }
    });
  }

  async unsubscribe(channel: string): Promise<void> {
    await this.redisSubscriber.unsubscribe(channel);
  }

  // Utility operations
  async ping(): Promise<string> {
    return await this.redisClient.ping();
  }

  async flushdb(): Promise<string> {
    return await this.redisClient.flushdb();
  }

  async info(): Promise<string> {
    return await this.redisClient.info();
  }

  // Get Redis client instances for advanced operations
  getClient(): Redis {
    return this.redisClient;
  }

  getSubscriber(): Redis {
    return this.redisSubscriber;
  }

  getPublisher(): Redis {
    return this.redisPublisher;
  }

  // Health check method
  async pingCheck(key: string): Promise<HealthIndicatorResult> {
    try {
      const startTime = Date.now();
      await this.ping();
      const responseTime = Date.now() - startTime;
      
      return this.getStatus(key, true, {
        responseTime: `${responseTime}ms`,
        status: 'up'
      });
    } catch (error) {
      // Return unhealthy status but don't throw error to prevent health check failure
      return this.getStatus(key, false, {
        error: error.message,
        status: 'down'
      });
    }
  }
}
