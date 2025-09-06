import { registerAs } from '@nestjs/config';
import { IsString, IsNumber, IsBoolean, IsOptional, IsUrl } from 'class-validator';
import { Transform } from 'class-transformer';

export class AppConfig {
  @IsString()
  NODE_ENV: string;

  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  PORT: number;

  @IsString()
  API_PREFIX: string;

  @IsString()
  CORS_ORIGIN: string;

  @IsString()
  JWT_SECRET: string;

  @IsString()
  JWT_EXPIRES_IN: string;

  @IsString()
  JWT_REFRESH_SECRET: string;

  @IsString()
  JWT_REFRESH_EXPIRES_IN: string;

  @IsString()
  DATABASE_URL: string;

  @IsString()
  REDIS_HOST: string;

  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  REDIS_PORT: number;

  @IsOptional()
  @IsString()
  REDIS_PASSWORD?: string;

  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  REDIS_DB: number;

  @IsUrl()
  SUPABASE_URL: string;

  @IsString()
  SUPABASE_ANON_KEY: string;

  @IsString()
  SUPABASE_SERVICE_ROLE_KEY: string;

  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  MAX_FILE_SIZE: number;

  @IsString()
  ALLOWED_FILE_TYPES: string;

  @IsString()
  UPLOAD_PATH: string;

  @IsString()
  SMTP_HOST: string;

  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  SMTP_PORT: number;

  @IsOptional()
  @IsString()
  SMTP_USER?: string;

  @IsOptional()
  @IsString()
  SMTP_PASS?: string;

  @IsString()
  SMTP_FROM: string;

  @IsString()
  TURN_SERVER_URL: string;

  @IsString()
  TURN_SERVER_USERNAME: string;

  @IsString()
  TURN_SERVER_CREDENTIAL: string;

  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  RATE_LIMIT_TTL: number;

  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  RATE_LIMIT_LIMIT: number;

  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  BCRYPT_ROUNDS: number;

  @IsString()
  SESSION_SECRET: string;

  @IsString()
  LOG_LEVEL: string;

  @IsString()
  LOG_FORMAT: string;

  @IsBoolean()
  @Transform(({ value }) => value === 'true')
  ENABLE_METRICS: boolean;

  @IsNumber()
  @Transform(({ value }) => parseInt(value, 10))
  METRICS_PORT: number;

  @IsUrl()
  ELASTICSEARCH_URL: string;

  @IsString()
  ELASTICSEARCH_INDEX: string;

  @IsString()
  MLS_API_KEY: string;

  @IsUrl()
  MLS_API_URL: string;

  @IsString()
  GOOGLE_MAPS_API_KEY: string;
}

export const appConfig = registerAs('app', () => ({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 3001,
  apiPrefix: process.env.API_PREFIX || 'api/v1',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',

  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
  },

  database: {
    url: process.env.DATABASE_URL,
  },

  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT, 10) || 6379,
    password: process.env.REDIS_PASSWORD,
    db: parseInt(process.env.REDIS_DB, 10) || 0,
  },

  supabase: {
    url: process.env.SUPABASE_URL,
    anonKey: process.env.SUPABASE_ANON_KEY,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  },

  fileUpload: {
    maxSize: parseInt(process.env.MAX_FILE_SIZE, 10) || 10485760,
    allowedTypes: process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp,image/gif',
    uploadPath: process.env.UPLOAD_PATH || './uploads',
  },

  email: {
    host: process.env.SMTP_HOST || 'localhost',
    port: parseInt(process.env.SMTP_PORT, 10) || 1025,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.SMTP_FROM || 'noreply@realestateagentic.com',
  },

  webrtc: {
    turnServerUrl: process.env.TURN_SERVER_URL || 'turn:localhost:3478',
    turnServerUsername: process.env.TURN_SERVER_USERNAME || 'realestate_user',
    turnServerCredential: process.env.TURN_SERVER_CREDENTIAL,
  },

  rateLimit: {
    ttl: parseInt(process.env.RATE_LIMIT_TTL, 10) || 60,
    limit: parseInt(process.env.RATE_LIMIT_LIMIT, 10) || 100,
  },

  security: {
    bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS, 10) || 12,
    sessionSecret: process.env.SESSION_SECRET,
  },

  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.LOG_FORMAT || 'combined',
  },

  monitoring: {
    enableMetrics: process.env.ENABLE_METRICS === 'true',
    metricsPort: parseInt(process.env.METRICS_PORT, 10) || 9090,
  },

  search: {
    elasticsearchUrl: process.env.ELASTICSEARCH_URL || 'http://localhost:9200',
    elasticsearchIndex: process.env.ELASTICSEARCH_INDEX || 'real_estate_social',
  },

  externalApis: {
    mlsApiKey: process.env.MLS_API_KEY,
    mlsApiUrl: process.env.MLS_API_URL || 'https://api.mls.com',
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
  },
}));
