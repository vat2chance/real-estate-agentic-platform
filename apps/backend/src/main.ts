import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import * as compression from 'compression';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Global prefix
  const apiPrefix = configService.get<string>('app.apiPrefix');
  app.setGlobalPrefix(apiPrefix);

  // Security middleware
  app.use(helmet());
  app.use(compression());

  // CORS
  const corsOrigin = configService.get<string>('app.corsOrigin');
  app.enableCors({
    origin: corsOrigin,
    credentials: true,
  });

  // Rate limiting
  const rateLimitTtl = configService.get<number>('app.rateLimit.ttl');
  const rateLimitLimit = configService.get<number>('app.rateLimit.limit');

  app.use(
    rateLimit({
      windowMs: rateLimitTtl * 1000,
      max: rateLimitLimit,
      message: {
        error: 'Too many requests from this IP, please try again later.',
        retryAfter: rateLimitTtl,
      },
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('Real Estate Social Platform API')
    .setDescription(
      'Comprehensive API for Real Estate Social Platform with Auth, Profiles, Properties, Posts, Comments, Likes, Follows, Messaging, Notifications, Search, and Video Chat',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('auth', 'Authentication and authorization')
    .addTag('profiles', 'User profiles and real estate information')
    .addTag('properties', 'Property listings and management')
    .addTag('posts', 'Social media posts and content')
    .addTag('comments', 'Post and property comments')
    .addTag('likes', 'Post and comment likes')
    .addTag('follows', 'User following relationships')
    .addTag('messaging', 'Direct and group messaging')
    .addTag('notifications', 'User notifications')
    .addTag('search', 'Property and user search')
    .addTag('video-chat', 'WebRTC video chat sessions')
    .addTag('websocket', 'Real-time WebSocket connections')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(`${apiPrefix}/docs`, app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  // Start application
  const port = configService.get<number>('app.port');
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 API Documentation: http://localhost:${port}/${apiPrefix}/docs`);
  console.log(`🌍 Environment: ${configService.get<string>('app.nodeEnv')}`);
}

bootstrap().catch((error) => {
  console.error('❌ Error starting application:', error);
  process.exit(1);
});
