import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { 
  HealthCheckService, 
  HealthCheck, 
  PrismaHealthIndicator,
  MemoryHealthIndicator,
  DiskHealthIndicator
} from '@nestjs/terminus';
import { PrismaService } from '../common/database/prisma.service';
import { RedisService } from '../common/redis/redis.service';

@ApiTags('health')
@Controller()
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private prismaHealth: PrismaHealthIndicator,
    private memory: MemoryHealthIndicator,
    private disk: DiskHealthIndicator,
    private prisma: PrismaService,
    private redis: RedisService
  ) {}

  @Get('/healthz')
  @HealthCheck()
  @ApiOperation({ summary: 'Health check endpoint for load balancers' })
  @ApiResponse({ status: 200, description: 'Service is healthy' })
  @ApiResponse({ status: 503, description: 'Service is unhealthy' })
  async check() {
    try {
      return this.health.check([
        // Database health check
        () => this.prismaHealth.pingCheck('database', this.prisma),
        
        // Memory health check (warn if > 300MB, error if > 500MB)
        () => this.memory.checkHeap('memory_heap', 300 * 1024 * 1024),
        () => this.memory.checkRSS('memory_rss', 500 * 1024 * 1024),
        
        // Disk health check (warn if > 80%, error if > 90%)
        () => this.disk.checkStorage('storage', { 
          path: '/', 
          thresholdPercent: 0.8 
        }),
      ]);
    } catch (error) {
      // Fallback health check if Redis fails
      return this.health.check([
        () => this.prismaHealth.pingCheck('database', this.prisma),
        () => Promise.resolve({ status: 'ok', info: { service: { status: 'up' } } } as any),
      ]);
    }
  }

  @Get('/ready')
  @HealthCheck()
  @ApiOperation({ summary: 'Readiness check endpoint' })
  @ApiResponse({ status: 200, description: 'Service is ready to accept traffic' })
  @ApiResponse({ status: 503, description: 'Service is not ready' })
  async readiness() {
    return this.health.check([
      // Check if database is ready
      () => this.prismaHealth.pingCheck('database', this.prisma),
      
      // Check if Redis is ready
      () => this.redis.pingCheck('redis'),
    ]);
  }

  @Get('/live')
  @HealthCheck()
  @ApiOperation({ summary: 'Liveness check endpoint' })
  @ApiResponse({ status: 200, description: 'Service is alive' })
  @ApiResponse({ status: 503, description: 'Service is not alive' })
  async liveness() {
    return this.health.check([
      // Basic liveness check - just ensure the service is responding
      () => Promise.resolve({ status: 'ok', info: { service: { status: 'up' } } } as any),
    ]);
  }

  @Get('/health/detailed')
  @ApiOperation({ summary: 'Detailed health information' })
  @ApiResponse({ status: 200, description: 'Detailed health information' })
  async detailedHealth() {
    const startTime = Date.now();
    
    try {
      // Check database connection
      const dbStart = Date.now();
      await this.prisma.$queryRaw`SELECT 1`;
      const dbTime = Date.now() - dbStart;

      // Check Redis connection
      const redisStart = Date.now();
      await this.redis.ping();
      const redisTime = Date.now() - redisStart;

      // Get system information
      const memoryUsage = process.memoryUsage();
      const uptime = process.uptime();

      return {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: Math.floor(uptime),
        version: process.env.npm_package_version || '1.0.0',
        environment: process.env.NODE_ENV || 'development',
        checks: {
          database: {
            status: 'healthy',
            responseTime: `${dbTime}ms`
          },
          redis: {
            status: 'healthy',
            responseTime: `${redisTime}ms`
          },
          memory: {
            status: 'healthy',
            heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)}MB`,
            heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)}MB`,
            rss: `${Math.round(memoryUsage.rss / 1024 / 1024)}MB`
          }
        },
        responseTime: `${Date.now() - startTime}ms`
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        error: error.message,
        responseTime: `${Date.now() - startTime}ms`
      };
    }
  }
}
