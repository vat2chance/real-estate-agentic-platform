import { z } from 'zod';

// Environment validation schema
export const envSchema = z.object({
  // Application Configuration
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().min(1).max(65535).default(3001),
  API_PREFIX: z.string().default('api/v1'),
  CORS_ORIGIN: z.string().url().default('http://localhost:3000'),
  FRONTEND_URL: z.string().url().default('http://localhost:3000'),

  // Database Configuration
  DATABASE_URL: z.string().url('DATABASE_URL must be a valid PostgreSQL connection string'),
  DATABASE_SSL: z.coerce.boolean().default(true),
  DATABASE_POOL_SIZE: z.coerce.number().min(1).max(100).default(20),
  DATABASE_CONNECTION_TIMEOUT: z.coerce.number().min(1000).default(30000),

  // Redis Configuration
  REDIS_HOST: z.string().min(1),
  REDIS_PORT: z.coerce.number().min(1).max(65535).default(6379),
  REDIS_PASSWORD: z.string().optional(),
  REDIS_DB: z.coerce.number().min(0).max(15).default(0),
  REDIS_TLS: z.coerce.boolean().default(false),
  REDIS_CLUSTER_MODE: z.coerce.boolean().default(false),

  // JWT Configuration
  JWT_SECRET: z.string().min(32, 'JWT_SECRET must be at least 32 characters long'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  JWT_REFRESH_SECRET: z.string().min(32, 'JWT_REFRESH_SECRET must be at least 32 characters long'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('30d'),

  // Stripe Configuration
  STRIPE_SECRET_KEY: z.string().regex(/^sk_(live|test)_/, 'STRIPE_SECRET_KEY must start with sk_live_ or sk_test_'),
  STRIPE_PUBLISHABLE_KEY: z.string().regex(/^pk_(live|test)_/, 'STRIPE_PUBLISHABLE_KEY must start with pk_live_ or pk_test_'),
  STRIPE_WEBHOOK_SECRET: z.string().regex(/^whsec_/, 'STRIPE_WEBHOOK_SECRET must start with whsec_'),
  STRIPE_LIVE_MODE: z.coerce.boolean().default(false),

  // Supabase Configuration
  SUPABASE_URL: z.string().url('SUPABASE_URL must be a valid URL'),
  SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  SUPABASE_BUCKET_NAME: z.string().default('real-estate-uploads'),

  // Email Configuration
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().min(1).max(65535).default(587),
  SMTP_SECURE: z.coerce.boolean().default(true),
  SMTP_USER: z.string().min(1),
  SMTP_PASS: z.string().min(1),
  SMTP_FROM: z.string().email('SMTP_FROM must be a valid email address'),
  SMTP_FROM_NAME: z.string().default('Reel Estate'),

  // File Upload Configuration
  MAX_FILE_SIZE: z.coerce.number().min(1024).default(10485760), // 10MB
  ALLOWED_FILE_TYPES: z.string().default('image/jpeg,image/png,image/webp,image/gif'),
  UPLOAD_PATH: z.string().default('./uploads'),
  CDN_URL: z.string().url().optional(),

  // Security Configuration
  BCRYPT_ROUNDS: z.coerce.number().min(10).max(15).default(12),
  SESSION_SECRET: z.string().min(32, 'SESSION_SECRET must be at least 32 characters long'),
  CSRF_SECRET: z.string().min(32, 'CSRF_SECRET must be at least 32 characters long'),
  RATE_LIMIT_TTL: z.coerce.number().min(1).default(60),
  RATE_LIMIT_LIMIT: z.coerce.number().min(1).default(100),
  RATE_LIMIT_SKIP_SUCCESSFUL_REQUESTS: z.coerce.boolean().default(false),

  // WebRTC Configuration
  TURN_SERVER_URL: z.string().url().optional(),
  TURN_SERVER_USERNAME: z.string().optional(),
  TURN_SERVER_CREDENTIAL: z.string().optional(),

  // External APIs
  MLS_API_KEY: z.string().optional(),
  MLS_API_URL: z.string().url().optional(),
  GOOGLE_MAPS_API_KEY: z.string().optional(),
  NEWS_API_KEY: z.string().optional(),

  // Monitoring & Observability
  SENTRY_DSN: z.string().url().optional(),
  SENTRY_ENVIRONMENT: z.string().default('production'),
  SENTRY_RELEASE: z.string().default('1.0.0'),

  // OpenTelemetry
  OTEL_EXPORTER_OTLP_ENDPOINT: z.string().url().optional(),
  OTEL_SERVICE_NAME: z.string().default('real-estate-backend'),
  OTEL_SERVICE_VERSION: z.string().default('1.0.0'),

  // Logging
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
  LOG_FORMAT: z.enum(['json', 'combined', 'simple']).default('json'),
  LOG_FILE_PATH: z.string().optional(),

  // Metrics
  ENABLE_METRICS: z.coerce.boolean().default(true),
  METRICS_PORT: z.coerce.number().min(1).max(65535).default(9090),
  PROMETHEUS_ENDPOINT: z.string().default('/metrics'),

  // Search Configuration
  ELASTICSEARCH_URL: z.string().url().optional(),
  ELASTICSEARCH_INDEX: z.string().default('real_estate_social'),
  ELASTICSEARCH_USERNAME: z.string().optional(),
  ELASTICSEARCH_PASSWORD: z.string().optional(),

  // Feature Flags
  ENABLE_ADVERTISING: z.coerce.boolean().default(true),
  ENABLE_ANALYTICS: z.coerce.boolean().default(true),
  ENABLE_PAYMENTS: z.coerce.boolean().default(true),
  ENABLE_DYNAMIC_PRICING: z.coerce.boolean().default(true),
  ENABLE_REAL_TIME_UPDATES: z.coerce.boolean().default(true),
  ENABLE_EMAIL_NOTIFICATIONS: z.coerce.boolean().default(true),
  ENABLE_PUSH_NOTIFICATIONS: z.coerce.boolean().default(true),

  // Deployment Configuration
  DEPLOYMENT_ENVIRONMENT: z.string().default('production'),
  HEALTH_CHECK_ENDPOINT: z.string().default('/healthz'),
  READINESS_CHECK_ENDPOINT: z.string().default('/ready'),
  LIVENESS_CHECK_ENDPOINT: z.string().default('/live'),

  // Backup Configuration
  BACKUP_ENABLED: z.coerce.boolean().default(false),
  BACKUP_SCHEDULE: z.string().default('0 2 * * *'),
  BACKUP_RETENTION_DAYS: z.coerce.number().min(1).default(30),
  BACKUP_S3_BUCKET: z.string().optional(),
  BACKUP_S3_REGION: z.string().default('us-east-1'),
  BACKUP_S3_ACCESS_KEY: z.string().optional(),
  BACKUP_S3_SECRET_KEY: z.string().optional(),
});

export type EnvConfig = z.infer<typeof envSchema>;

// Validate environment variables
export function validateEnv(): EnvConfig {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingVars = error.errors.map(err => `${err.path.join('.')}: ${err.message}`);
      throw new Error(
        `Environment validation failed:\n${missingVars.join('\n')}\n\n` +
        'Please check your .env file and ensure all required variables are set correctly.'
      );
    }
    throw error;
  }
}

// Helper function to check if we're in production
export function isProduction(): boolean {
  return process.env.NODE_ENV === 'production';
}

// Helper function to check if Stripe is in live mode
export function isStripeLiveMode(): boolean {
  return process.env.STRIPE_LIVE_MODE === 'true';
}

// Helper function to get database connection options
export function getDatabaseConfig() {
  const config = validateEnv();
  return {
    url: config.DATABASE_URL,
    ssl: config.DATABASE_SSL,
    poolSize: config.DATABASE_POOL_SIZE,
    connectionTimeout: config.DATABASE_CONNECTION_TIMEOUT,
  };
}

// Helper function to get Redis connection options
export function getRedisConfig() {
  const config = validateEnv();
  return {
    host: config.REDIS_HOST,
    port: config.REDIS_PORT,
    password: config.REDIS_PASSWORD,
    db: config.REDIS_DB,
    tls: config.REDIS_TLS,
    clusterMode: config.REDIS_CLUSTER_MODE,
  };
}

// Helper function to get Stripe configuration
export function getStripeConfig() {
  const config = validateEnv();
  return {
    secretKey: config.STRIPE_SECRET_KEY,
    publishableKey: config.STRIPE_PUBLISHABLE_KEY,
    webhookSecret: config.STRIPE_WEBHOOK_SECRET,
    liveMode: config.STRIPE_LIVE_MODE,
  };
}
