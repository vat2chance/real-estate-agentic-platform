import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../common/database/prisma.service';
import Stripe from 'stripe';
import { 
  createStripeInstance, 
  createStripeConfig, 
  verifyStripeWebhookSignature,
  handleStripeError,
  getStripeWebhookEvents 
} from '../../config/stripe.config';
import { ConfigService } from '@nestjs/config';

export interface WebhookEvent {
  id: string;
  type: string;
  data: any;
  created: number;
  livemode: boolean;
  pending_webhooks: number;
  request?: {
    id: string;
    idempotency_key: string;
  };
}

export interface WebhookReceipt {
  id: string;
  eventId: string;
  eventType: string;
  processed: boolean;
  processedAt?: Date;
  error?: string;
  retryCount: number;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class StripeWebhookService {
  private readonly logger = new Logger(StripeWebhookService.name);
  private readonly stripe: Stripe;
  private readonly config: any;

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService
  ) {
    this.config = createStripeConfig(configService);
    this.stripe = createStripeInstance(this.config);
  }

  // Process webhook with idempotency
  async processWebhook(
    payload: string | Buffer,
    signature: string
  ): Promise<{ processed: boolean; eventId?: string; error?: string }> {
    try {
      // Verify webhook signature
      const event = verifyStripeWebhookSignature(
        payload,
        signature,
        this.config.webhookSecret
      );

      this.logger.log(`Processing webhook event: ${event.type} (${event.id})`);

      // Check if event was already processed (idempotency)
      const existingReceipt = await this.getWebhookReceipt(event.id);
      if (existingReceipt && existingReceipt.processed) {
        this.logger.log(`Webhook event ${event.id} already processed, skipping`);
        return { processed: true, eventId: event.id };
      }

      // Create or update webhook receipt
      const receipt = await this.createWebhookReceipt(event);

      try {
        // Process the event
        await this.handleWebhookEvent(event);

        // Mark as processed
        await this.updateWebhookReceipt(receipt.id, { processed: true });

        this.logger.log(`Successfully processed webhook event: ${event.type} (${event.id})`);
        return { processed: true, eventId: event.id };
      } catch (error) {
        // Mark as failed
        await this.updateWebhookReceipt(receipt.id, { 
          processed: false, 
          error: error.message 
        });

        this.logger.error(`Failed to process webhook event ${event.id}:`, error);
        throw error;
      }
    } catch (error) {
      this.logger.error('Webhook processing failed:', error);
      return { processed: false, error: error.message };
    }
  }

  // Handle specific webhook events
  private async handleWebhookEvent(event: Stripe.Event): Promise<void> {
    switch (event.type) {
      case 'payment_intent.succeeded':
        await this.handlePaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;
      
      case 'payment_intent.payment_failed':
        await this.handlePaymentIntentFailed(event.data.object as Stripe.PaymentIntent);
        break;
      
      case 'payment_intent.canceled':
        await this.handlePaymentIntentCanceled(event.data.object as Stripe.PaymentIntent);
        break;
      
      case 'invoice.payment_succeeded':
        await this.handleInvoicePaymentSucceeded(event.data.object as Stripe.Invoice);
        break;
      
      case 'invoice.payment_failed':
        await this.handleInvoicePaymentFailed(event.data.object as Stripe.Invoice);
        break;
      
      case 'customer.created':
        await this.handleCustomerCreated(event.data.object as Stripe.Customer);
        break;
      
      case 'customer.updated':
        await this.handleCustomerUpdated(event.data.object as Stripe.Customer);
        break;
      
      case 'charge.dispute.created':
        await this.handleChargeDisputeCreated(event.data.object as Stripe.Dispute);
        break;
      
      default:
        this.logger.warn(`Unhandled webhook event type: ${event.type}`);
    }
  }

  // Payment Intent Succeeded
  private async handlePaymentIntentSucceeded(paymentIntent: Stripe.PaymentIntent): Promise<void> {
    this.logger.log(`Payment succeeded: ${paymentIntent.id}`);
    
    // Find the payment record
    const payment = await this.prisma.payment.findFirst({
      where: { transactionId: paymentIntent.id },
      include: { campaign: true }
    });

    if (!payment) {
      this.logger.warn(`Payment record not found for transaction: ${paymentIntent.id}`);
      return;
    }

    // Update payment status
    await this.prisma.payment.update({
      where: { id: payment.id },
      data: { 
        status: 'COMPLETED',
        processedAt: new Date()
      }
    });

    // Activate campaign if it's pending
    if (payment.campaign.status === 'PENDING_APPROVAL') {
      await this.prisma.adCampaign.update({
        where: { id: payment.campaignId },
        data: { status: 'ACTIVE' }
      });

      // Activate all ads in the campaign
      await this.prisma.ad.updateMany({
        where: { campaignId: payment.campaignId },
        data: { status: 'ACTIVE' }
      });

      this.logger.log(`Campaign ${payment.campaignId} activated after successful payment`);
    }
  }

  // Payment Intent Failed
  private async handlePaymentIntentFailed(paymentIntent: Stripe.PaymentIntent): Promise<void> {
    this.logger.log(`Payment failed: ${paymentIntent.id}`);
    
    const payment = await this.prisma.payment.findFirst({
      where: { transactionId: paymentIntent.id }
    });

    if (payment) {
      await this.prisma.payment.update({
        where: { id: payment.id },
        data: { 
          status: 'FAILED',
          error: paymentIntent.last_payment_error?.message || 'Payment failed',
          processedAt: new Date()
        }
      });
    }
  }

  // Payment Intent Canceled
  private async handlePaymentIntentCanceled(paymentIntent: Stripe.PaymentIntent): Promise<void> {
    this.logger.log(`Payment canceled: ${paymentIntent.id}`);
    
    const payment = await this.prisma.payment.findFirst({
      where: { transactionId: paymentIntent.id }
    });

    if (payment) {
      await this.prisma.payment.update({
        where: { id: payment.id },
        data: { 
          status: 'CANCELLED',
          processedAt: new Date()
        }
      });
    }
  }

  // Invoice Payment Succeeded
  private async handleInvoicePaymentSucceeded(invoice: Stripe.Invoice): Promise<void> {
    this.logger.log(`Invoice payment succeeded: ${invoice.id}`);
    
    // Handle recurring billing or subscription payments
    // This would be used for subscription-based advertising plans
  }

  // Invoice Payment Failed
  private async handleInvoicePaymentFailed(invoice: Stripe.Invoice): Promise<void> {
    this.logger.log(`Invoice payment failed: ${invoice.id}`);
    
    // Handle failed recurring payments
    // This could trigger dunning management or service suspension
  }

  // Customer Created
  private async handleCustomerCreated(customer: Stripe.Customer): Promise<void> {
    this.logger.log(`Customer created: ${customer.id}`);
    
    // Sync customer data with our database
    // This ensures we have up-to-date customer information
  }

  // Customer Updated
  private async handleCustomerUpdated(customer: Stripe.Customer): Promise<void> {
    this.logger.log(`Customer updated: ${customer.id}`);
    
    // Update customer data in our database
  }

  // Charge Dispute Created
  private async handleChargeDisputeCreated(dispute: Stripe.Dispute): Promise<void> {
    this.logger.log(`Charge dispute created: ${dispute.id}`);
    
    // Handle chargebacks and disputes
    // This is critical for maintaining good standing with payment processors
  }

  // Webhook receipt management
  private async createWebhookReceipt(event: Stripe.Event): Promise<WebhookReceipt> {
    return await this.prisma.webhookReceipt.upsert({
      where: { eventId: event.id },
      update: {
        retryCount: { increment: 1 },
        updatedAt: new Date()
      },
      create: {
        eventId: event.id,
        eventType: event.type,
        processed: false,
        retryCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    });
  }

  private async getWebhookReceipt(eventId: string): Promise<WebhookReceipt | null> {
    return await this.prisma.webhookReceipt.findUnique({
      where: { eventId }
    });
  }

  private async updateWebhookReceipt(
    receiptId: string, 
    data: { processed?: boolean; error?: string }
  ): Promise<void> {
    await this.prisma.webhookReceipt.update({
      where: { id: receiptId },
      data: {
        ...data,
        processedAt: data.processed ? new Date() : undefined,
        updatedAt: new Date()
      }
    });
  }

  // Retry failed webhooks
  async retryFailedWebhooks(): Promise<void> {
    const failedReceipts = await this.prisma.webhookReceipt.findMany({
      where: {
        processed: false,
        retryCount: { lt: 3 }, // Max 3 retries
        createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // Last 24 hours
      },
      orderBy: { createdAt: 'asc' },
      take: 10 // Process 10 at a time
    });

    for (const receipt of failedReceipts) {
      try {
        // In a real implementation, you would fetch the event from Stripe
        // and reprocess it. For now, we'll just log the retry attempt.
        this.logger.log(`Retrying webhook event: ${receipt.eventId}`);
        
        // Mark as retried
        await this.updateWebhookReceipt(receipt.id, { error: 'Retry attempt' });
      } catch (error) {
        this.logger.error(`Failed to retry webhook ${receipt.eventId}:`, error);
      }
    }
  }

  // Get webhook statistics
  async getWebhookStats(): Promise<{
    total: number;
    processed: number;
    failed: number;
    pending: number;
  }> {
    const [total, processed, failed, pending] = await Promise.all([
      this.prisma.webhookReceipt.count(),
      this.prisma.webhookReceipt.count({ where: { processed: true } }),
      this.prisma.webhookReceipt.count({ where: { processed: false, retryCount: { gte: 3 } } }),
      this.prisma.webhookReceipt.count({ where: { processed: false, retryCount: { lt: 3 } } })
    ]);

    return { total, processed, failed, pending };
  }
}
