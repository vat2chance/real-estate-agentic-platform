import { ConfigService } from '@nestjs/config';
import { validateEnv } from './env.validation';
import * as Sentry from '@sentry/node';
import { ProfilingIntegration } from '@sentry/profiling-node';

export interface ObservabilityConfig {
  sentry: {
    dsn: string;
    environment: string;
    release: string;
    enabled: boolean;
    tracesSampleRate: number;
    profilesSampleRate: number;
  };
  openTelemetry: {
    endpoint: string;
    serviceName: string;
    serviceVersion: string;
    enabled: boolean;
  };
  logging: {
    level: string;
    format: string;
    filePath?: string;
  };
  metrics: {
    enabled: boolean;
    port: number;
    endpoint: string;
  };
}

export function createObservabilityConfig(configService: ConfigService): ObservabilityConfig {
  const env = validateEnv();
  
  return {
    sentry: {
      dsn: env.SENTRY_DSN || '',
      environment: env.SENTRY_ENVIRONMENT,
      release: env.SENTRY_RELEASE,
      enabled: !!env.SENTRY_DSN,
      tracesSampleRate: env.NODE_ENV === 'production' ? 0.1 : 1.0,
      profilesSampleRate: env.NODE_ENV === 'production' ? 0.1 : 1.0,
    },
    openTelemetry: {
      endpoint: env.OTEL_EXPORTER_OTLP_ENDPOINT || '',
      serviceName: env.OTEL_SERVICE_NAME,
      serviceVersion: env.OTEL_SERVICE_VERSION,
      enabled: !!env.OTEL_EXPORTER_OTLP_ENDPOINT,
    },
    logging: {
      level: env.LOG_LEVEL,
      format: env.LOG_FORMAT,
      filePath: env.LOG_FILE_PATH,
    },
    metrics: {
      enabled: env.ENABLE_METRICS,
      port: env.METRICS_PORT,
      endpoint: env.PROMETHEUS_ENDPOINT,
    },
  };
}

// Initialize Sentry
export function initializeSentry(config: ObservabilityConfig): void {
  if (!config.sentry.enabled) {
    console.log('Sentry disabled - no DSN provided');
    return;
  }

  Sentry.init({
    dsn: config.sentry.dsn,
    environment: config.sentry.environment,
    release: config.sentry.release,
    tracesSampleRate: config.sentry.tracesSampleRate,
    profilesSampleRate: config.sentry.profilesSampleRate,
    integrations: [
      new ProfilingIntegration(),
    ],
    beforeSend(event) {
      // Filter out sensitive data
      if (event.request?.cookies) {
        delete event.request.cookies;
      }
      
      if (event.request?.headers) {
        // Remove sensitive headers
        const sensitiveHeaders = ['authorization', 'cookie', 'x-api-key'];
        sensitiveHeaders.forEach(header => {
          delete event.request.headers[header];
        });
      }

      return event;
    },
  });

  console.log('✅ Sentry initialized');
}

// Initialize OpenTelemetry
export function initializeOpenTelemetry(config: ObservabilityConfig): void {
  if (!config.openTelemetry.enabled) {
    console.log('OpenTelemetry disabled - no endpoint provided');
    return;
  }

  try {
    const { NodeSDK } = require('@opentelemetry/sdk-node');
    const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');
    const { OTLPTraceExporter } = require('@opentelemetry/exporter-otlp-http');

    const sdk = new NodeSDK({
      traceExporter: new OTLPTraceExporter({
        url: `${config.openTelemetry.endpoint}/v1/traces`,
      }),
      instrumentations: [
        getNodeAutoInstrumentations({
          '@opentelemetry/instrumentation-fs': {
            enabled: false, // Disable file system instrumentation
          },
        }),
      ],
      serviceName: config.openTelemetry.serviceName,
      serviceVersion: config.openTelemetry.serviceVersion,
    });

    sdk.start();
    console.log('✅ OpenTelemetry initialized');
  } catch (error) {
    console.warn('⚠️ OpenTelemetry initialization failed:', error.message);
  }
}

// Custom logger configuration
export function createLogger(config: ObservabilityConfig) {
  const winston = require('winston');
  
  const logFormat = winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  );

  const transports: any[] = [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
  ];

  if (config.logging.filePath) {
    transports.push(
      new winston.transports.File({
        filename: config.logging.filePath,
        format: logFormat,
        maxsize: 10 * 1024 * 1024, // 10MB
        maxFiles: 5,
      })
    );
  }

  return winston.createLogger({
    level: config.logging.level,
    format: logFormat,
    transports,
    exceptionHandlers: [
      new winston.transports.Console(),
      ...(config.logging.filePath ? [new winston.transports.File({ filename: 'exceptions.log' })] : []),
    ],
    rejectionHandlers: [
      new winston.transports.Console(),
      ...(config.logging.filePath ? [new winston.transports.File({ filename: 'rejections.log' })] : []),
    ],
  });
}

// Performance monitoring
export class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: Map<string, number[]> = new Map();

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  startTimer(name: string): () => void {
    const start = process.hrtime.bigint();
    
    return () => {
      const end = process.hrtime.bigint();
      const duration = Number(end - start) / 1000000; // Convert to milliseconds
      
      this.recordMetric(name, duration);
      
      // Log slow operations
      if (duration > 1000) {
        console.warn(`🐌 Slow operation detected: ${name} took ${duration.toFixed(2)}ms`);
      }
    };
  }

  recordMetric(name: string, value: number): void {
    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }
    
    const values = this.metrics.get(name)!;
    values.push(value);
    
    // Keep only last 100 values
    if (values.length > 100) {
      values.shift();
    }
  }

  getMetrics(): Record<string, { avg: number; min: number; max: number; count: number }> {
    const result: Record<string, { avg: number; min: number; max: number; count: number }> = {};
    
    for (const [name, values] of this.metrics.entries()) {
      if (values.length === 0) continue;
      
      const sum = values.reduce((a, b) => a + b, 0);
      result[name] = {
        avg: sum / values.length,
        min: Math.min(...values),
        max: Math.max(...values),
        count: values.length,
      };
    }
    
    return result;
  }

  reset(): void {
    this.metrics.clear();
  }
}

// Error tracking
export function trackError(error: Error, context?: Record<string, any>): void {
  console.error('Error occurred:', error.message, context);
  
  // Send to Sentry
  Sentry.captureException(error, {
    tags: {
      component: context?.component || 'unknown',
    },
    extra: context,
  });
}

// Custom metrics
export class CustomMetrics {
  private static instance: CustomMetrics;
  private counters: Map<string, number> = new Map();
  private gauges: Map<string, number> = new Map();
  private histograms: Map<string, number[]> = new Map();

  static getInstance(): CustomMetrics {
    if (!CustomMetrics.instance) {
      CustomMetrics.instance = new CustomMetrics();
    }
    return CustomMetrics.instance;
  }

  incrementCounter(name: string, value: number = 1): void {
    const current = this.counters.get(name) || 0;
    this.counters.set(name, current + value);
  }

  setGauge(name: string, value: number): void {
    this.gauges.set(name, value);
  }

  recordHistogram(name: string, value: number): void {
    if (!this.histograms.has(name)) {
      this.histograms.set(name, []);
    }
    
    const values = this.histograms.get(name)!;
    values.push(value);
    
    // Keep only last 1000 values
    if (values.length > 1000) {
      values.shift();
    }
  }

  getMetrics(): {
    counters: Record<string, number>;
    gauges: Record<string, number>;
    histograms: Record<string, { avg: number; min: number; max: number; count: number }>;
  } {
    const result = {
      counters: Object.fromEntries(this.counters),
      gauges: Object.fromEntries(this.gauges),
      histograms: {} as Record<string, { avg: number; min: number; max: number; count: number }>,
    };

    for (const [name, values] of this.histograms.entries()) {
      if (values.length === 0) continue;
      
      const sum = values.reduce((a, b) => a + b, 0);
      result.histograms[name] = {
        avg: sum / values.length,
        min: Math.min(...values),
        max: Math.max(...values),
        count: values.length,
      };
    }

    return result;
  }

  reset(): void {
    this.counters.clear();
    this.gauges.clear();
    this.histograms.clear();
  }
}

// Health check metrics
export function getHealthMetrics(): Record<string, any> {
  const memoryUsage = process.memoryUsage();
  const cpuUsage = process.cpuUsage();
  
  return {
    memory: {
      rss: memoryUsage.rss,
      heapTotal: memoryUsage.heapTotal,
      heapUsed: memoryUsage.heapUsed,
      external: memoryUsage.external,
    },
    cpu: {
      user: cpuUsage.user,
      system: cpuUsage.system,
    },
    uptime: process.uptime(),
    pid: process.pid,
    version: process.version,
    platform: process.platform,
    arch: process.arch,
  };
}
