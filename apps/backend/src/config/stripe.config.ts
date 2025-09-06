import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { validateEnv, isStripeLiveMode } from './env.validation';

export interface StripeConfig {
  secretKey: string;
  publishableKey: string;
  webhookSecret: string;
  liveMode: boolean;
  apiVersion: string;
  maxNetworkRetries: number;
  timeout: number;
}

export function createStripeConfig(configService: ConfigService): StripeConfig {
  const env = validateEnv();
  
  return {
    secretKey: env.STRIPE_SECRET_KEY,
    publishableKey: env.STRIPE_PUBLISHABLE_KEY,
    webhookSecret: env.STRIPE_WEBHOOK_SECRET,
    liveMode: env.STRIPE_LIVE_MODE,
    apiVersion: '2023-10-16',
    maxNetworkRetries: 3,
    timeout: 30000,
  };
}

export function createStripeInstance(config: StripeConfig): Stripe {
  return new Stripe(config.secretKey, {
    apiVersion: config.apiVersion as any,
    maxNetworkRetries: config.maxNetworkRetries,
    timeout: config.timeout,
    typescript: true,
    telemetry: false, // Disable telemetry in production
  });
}

export function validateStripeKeys(config: StripeConfig): void {
  const { secretKey, publishableKey, liveMode } = config;
  
  // Validate secret key format
  if (liveMode && !secretKey.startsWith('sk_live_')) {
    throw new Error('STRIPE_SECRET_KEY must start with "sk_live_" for live mode');
  }
  
  if (!liveMode && !secretKey.startsWith('sk_test_')) {
    throw new Error('STRIPE_SECRET_KEY must start with "sk_test_" for test mode');
  }
  
  // Validate publishable key format
  if (liveMode && !publishableKey.startsWith('pk_live_')) {
    throw new Error('STRIPE_PUBLISHABLE_KEY must start with "pk_live_" for live mode');
  }
  
  if (!liveMode && !publishableKey.startsWith('pk_test_')) {
    throw new Error('STRIPE_PUBLISHABLE_KEY must start with "pk_test_" for test mode');
  }
  
  // Validate webhook secret format
  if (!config.webhookSecret.startsWith('whsec_')) {
    throw new Error('STRIPE_WEBHOOK_SECRET must start with "whsec_"');
  }
}

export function getStripeWebhookEvents(): string[] {
  return [
    'payment_intent.succeeded',
    'payment_intent.payment_failed',
    'payment_intent.canceled',
    'payment_method.attached',
    'customer.created',
    'customer.updated',
    'customer.deleted',
    'invoice.payment_succeeded',
    'invoice.payment_failed',
    'charge.dispute.created',
    'charge.dispute.updated',
    'account.updated',
    'capability.updated',
  ];
}

export function getStripeProductConfig() {
  const env = validateEnv();
  
  return {
    name: 'Reel Estate Advertising',
    description: 'Real Estate Social Platform Advertising Services',
    metadata: {
      platform: 'reel-estate',
      version: '1.0.0',
      environment: env.NODE_ENV,
    },
  };
}

export function getStripePriceConfig() {
  return {
    currency: 'usd',
    recurring: {
      interval: 'month',
    },
    metadata: {
      type: 'advertising',
    },
  };
}

// Stripe webhook signature verification
export function verifyStripeWebhookSignature(
  payload: string | Buffer,
  signature: string,
  webhookSecret: string
): Stripe.Event {
  try {
    return Stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (error) {
    throw new Error(`Webhook signature verification failed: ${error.message}`);
  }
}

// Stripe error handling
export function handleStripeError(error: any): never {
  if (error.type) {
    switch (error.type) {
      case 'StripeCardError':
        throw new Error(`Card error: ${error.message}`);
      case 'StripeRateLimitError':
        throw new Error('Rate limit exceeded. Please try again later.');
      case 'StripeInvalidRequestError':
        throw new Error(`Invalid request: ${error.message}`);
      case 'StripeAPIError':
        throw new Error('Stripe API error. Please try again later.');
      case 'StripeConnectionError':
        throw new Error('Connection error. Please check your internet connection.');
      case 'StripeAuthenticationError':
        throw new Error('Authentication error. Please check your API keys.');
      default:
        throw new Error(`Stripe error: ${error.message}`);
    }
  }
  throw error;
}

// Stripe logging configuration
export function getStripeLoggingConfig() {
  const env = validateEnv();
  
  return {
    logLevel: env.LOG_LEVEL === 'debug' ? 'debug' : 'info',
    logFormat: env.LOG_FORMAT,
    enableTelemetry: false,
    enableMetrics: env.ENABLE_METRICS,
  };
}
