import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';
import { AdCampaign, Advertiser, AdCampaignStatus } from '@prisma/client';

export interface PaymentRequest {
  campaignId: string;
  amount: number;
  currency: string;
  paymentMethodId: string;
  description?: string;
}

export interface PaymentResponse {
  paymentId: string;
  status: 'succeeded' | 'pending' | 'failed';
  amount: number;
  currency: string;
  transactionId?: string;
  error?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'bank_account' | 'paypal';
  last4?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
}

export interface BillingInfo {
  advertiserId: string;
  paymentMethods: PaymentMethod[];
  defaultPaymentMethod?: PaymentMethod;
  billingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  taxId?: string;
}

@Injectable()
export class PaymentService {
  private readonly logger = new Logger(PaymentService.name);

  constructor(private prisma: PrismaService) {}

  // Process payment for a campaign
  async processPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      this.logger.log(`Processing payment for campaign ${request.campaignId}`);

      // Get campaign and advertiser information
      const campaign = await this.prisma.adCampaign.findUnique({
        where: { id: request.campaignId },
        include: {
          advertiser: true
        }
      });

      if (!campaign) {
        throw new Error('Campaign not found');
      }

      if (campaign.status !== AdCampaignStatus.PENDING_APPROVAL) {
        throw new Error('Campaign is not in pending approval status');
      }

      // Validate payment amount
      if (request.amount !== campaign.totalBudget) {
        throw new Error('Payment amount does not match campaign budget');
      }

      // Process payment with Stripe (mock implementation)
      const paymentResult = await this.processStripePayment({
        amount: Math.round(request.amount * 100), // Convert to cents
        currency: request.currency.toLowerCase(),
        customerId: campaign.advertiser.id,
        paymentMethodId: request.paymentMethodId,
        description: request.description || `Payment for campaign: ${campaign.name}`
      });

      if (paymentResult.status === 'succeeded') {
        // Update campaign status to active
        await this.prisma.adCampaign.update({
          where: { id: request.campaignId },
          data: { status: AdCampaignStatus.ACTIVE }
        });

        // Update ads status to active
        await this.prisma.ad.updateMany({
          where: { campaignId: request.campaignId },
          data: { status: 'ACTIVE' }
        });

        // Create payment record
        await this.prisma.payment.create({
          data: {
            campaignId: request.campaignId,
            amount: request.amount,
            currency: request.currency,
            status: 'COMPLETED',
            transactionId: paymentResult.transactionId,
            paymentMethodId: request.paymentMethodId,
            processedAt: new Date()
          }
        });

        this.logger.log(`Payment successful for campaign ${request.campaignId}`);
      }

      return paymentResult;
    } catch (error) {
      this.logger.error(`Payment failed for campaign ${request.campaignId}:`, error);
      
      // Create failed payment record
      await this.prisma.payment.create({
        data: {
          campaignId: request.campaignId,
          amount: request.amount,
          currency: request.currency,
          status: 'FAILED',
          error: error.message,
          paymentMethodId: request.paymentMethodId,
          processedAt: new Date()
        }
      });

      return {
        paymentId: '',
        status: 'failed',
        amount: request.amount,
        currency: request.currency,
        error: error.message
      };
    }
  }

  // Mock Stripe payment processing
  private async processStripePayment(params: {
    amount: number;
    currency: string;
    customerId: string;
    paymentMethodId: string;
    description: string;
  }): Promise<PaymentResponse> {
    // In a real implementation, this would integrate with Stripe
    // For now, we'll simulate the payment process
    
    this.logger.log(`Processing Stripe payment: ${params.amount} ${params.currency}`);
    
    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate 95% success rate
    const isSuccess = Math.random() > 0.05;
    
    if (isSuccess) {
      return {
        paymentId: `pi_${Date.now()}`,
        status: 'succeeded',
        amount: params.amount / 100, // Convert back from cents
        currency: params.currency.toUpperCase(),
        transactionId: `txn_${Date.now()}`
      };
    } else {
      return {
        paymentId: `pi_${Date.now()}`,
        status: 'failed',
        amount: params.amount / 100,
        currency: params.currency.toUpperCase(),
        error: 'Payment was declined by the bank'
      };
    }
  }

  // Get billing information for an advertiser
  async getBillingInfo(advertiserId: string): Promise<BillingInfo> {
    const advertiser = await this.prisma.advertiser.findUnique({
      where: { id: advertiserId }
    });

    if (!advertiser) {
      throw new Error('Advertiser not found');
    }

    // Mock payment methods - in real implementation, these would come from Stripe
    const paymentMethods: PaymentMethod[] = [
      {
        id: 'pm_1234567890',
        type: 'card',
        last4: '4242',
        brand: 'visa',
        expiryMonth: 12,
        expiryYear: 2025,
        isDefault: true
      },
      {
        id: 'pm_0987654321',
        type: 'card',
        last4: '5555',
        brand: 'mastercard',
        expiryMonth: 8,
        expiryYear: 2026,
        isDefault: false
      }
    ];

    return {
      advertiserId,
      paymentMethods,
      defaultPaymentMethod: paymentMethods.find(pm => pm.isDefault),
      billingAddress: {
        line1: advertiser.billingAddress,
        city: advertiser.billingCity,
        state: advertiser.billingState,
        zipCode: advertiser.billingZipCode,
        country: advertiser.billingCountry
      },
      taxId: advertiser.taxId || undefined
    };
  }

  // Add payment method for an advertiser
  async addPaymentMethod(advertiserId: string, paymentMethodData: {
    type: 'card' | 'bank_account' | 'paypal';
    token: string; // Stripe payment method token
    isDefault?: boolean;
  }): Promise<PaymentMethod> {
    // In a real implementation, this would create a payment method in Stripe
    const paymentMethod: PaymentMethod = {
      id: `pm_${Date.now()}`,
      type: paymentMethodData.type,
      last4: '1234',
      brand: 'visa',
      expiryMonth: 12,
      expiryYear: 2025,
      isDefault: paymentMethodData.isDefault || false
    };

    this.logger.log(`Added payment method ${paymentMethod.id} for advertiser ${advertiserId}`);
    
    return paymentMethod;
  }

  // Update default payment method
  async updateDefaultPaymentMethod(advertiserId: string, paymentMethodId: string): Promise<void> {
    // In a real implementation, this would update the default payment method in Stripe
    this.logger.log(`Updated default payment method to ${paymentMethodId} for advertiser ${advertiserId}`);
  }

  // Remove payment method
  async removePaymentMethod(advertiserId: string, paymentMethodId: string): Promise<void> {
    // In a real implementation, this would remove the payment method from Stripe
    this.logger.log(`Removed payment method ${paymentMethodId} for advertiser ${advertiserId}`);
  }

  // Get payment history for an advertiser
  async getPaymentHistory(advertiserId: string, limit: number = 50): Promise<any[]> {
    const payments = await this.prisma.payment.findMany({
      where: {
        campaign: {
          advertiserId
        }
      },
      include: {
        campaign: {
          select: {
            name: true,
            totalBudget: true
          }
        }
      },
      orderBy: { processedAt: 'desc' },
      take: limit
    });

    return payments.map(payment => ({
      id: payment.id,
      amount: payment.amount,
      currency: payment.currency,
      status: payment.status,
      transactionId: payment.transactionId,
      campaignName: payment.campaign.name,
      processedAt: payment.processedAt,
      error: payment.error
    }));
  }

  // Refund payment
  async refundPayment(paymentId: string, amount?: number): Promise<{
    refundId: string;
    status: 'succeeded' | 'pending' | 'failed';
    amount: number;
    error?: string;
  }> {
    try {
      const payment = await this.prisma.payment.findUnique({
        where: { id: paymentId }
      });

      if (!payment) {
        throw new Error('Payment not found');
      }

      if (payment.status !== 'COMPLETED') {
        throw new Error('Cannot refund payment that is not completed');
      }

      const refundAmount = amount || payment.amount;

      // Process refund with Stripe (mock implementation)
      const refundResult = await this.processStripeRefund({
        paymentIntentId: payment.transactionId!,
        amount: Math.round(refundAmount * 100) // Convert to cents
      });

      if (refundResult.status === 'succeeded') {
        // Update campaign status if full refund
        if (refundAmount >= payment.amount) {
          await this.prisma.adCampaign.update({
            where: { id: payment.campaignId },
            data: { status: AdCampaignStatus.CANCELLED }
          });
        }

        // Create refund record
        await this.prisma.refund.create({
          data: {
            paymentId: payment.id,
            amount: refundAmount,
            status: 'COMPLETED',
            transactionId: refundResult.refundId,
            processedAt: new Date()
          }
        });
      }

      return refundResult;
    } catch (error) {
      this.logger.error(`Refund failed for payment ${paymentId}:`, error);
      return {
        refundId: '',
        status: 'failed',
        amount: 0,
        error: error.message
      };
    }
  }

  // Mock Stripe refund processing
  private async processStripeRefund(params: {
    paymentIntentId: string;
    amount: number;
  }): Promise<{
    refundId: string;
    status: 'succeeded' | 'pending' | 'failed';
    amount: number;
    error?: string;
  }> {
    this.logger.log(`Processing Stripe refund: ${params.amount} for ${params.paymentIntentId}`);
    
    // Simulate refund processing delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simulate 98% success rate for refunds
    const isSuccess = Math.random() > 0.02;
    
    if (isSuccess) {
      return {
        refundId: `re_${Date.now()}`,
        status: 'succeeded',
        amount: params.amount / 100 // Convert back from cents
      };
    } else {
      return {
        refundId: `re_${Date.now()}`,
        status: 'failed',
        amount: 0,
        error: 'Refund was declined by the bank'
      };
    }
  }

  // Create invoice for a campaign
  async createInvoice(campaignId: string): Promise<{
    invoiceId: string;
    amount: number;
    currency: string;
    status: 'draft' | 'open' | 'paid' | 'void';
    invoiceUrl?: string;
  }> {
    const campaign = await this.prisma.adCampaign.findUnique({
      where: { id: campaignId },
      include: { advertiser: true }
    });

    if (!campaign) {
      throw new Error('Campaign not found');
    }

    // In a real implementation, this would create an invoice in Stripe
    const invoice = {
      invoiceId: `in_${Date.now()}`,
      amount: campaign.totalBudget,
      currency: 'USD',
      status: 'open' as const,
      invoiceUrl: `https://invoice.reelestate.com/invoices/in_${Date.now()}`
    };

    this.logger.log(`Created invoice ${invoice.invoiceId} for campaign ${campaignId}`);
    
    return invoice;
  }

  // Get payment statistics
  async getPaymentStats(advertiserId?: string): Promise<{
    totalRevenue: number;
    totalTransactions: number;
    successRate: number;
    averageTransactionAmount: number;
    monthlyRevenue: Array<{ month: string; revenue: number }>;
  }> {
    const whereClause = advertiserId ? {
      campaign: {
        advertiserId
      }
    } : {};

    const payments = await this.prisma.payment.findMany({
      where: whereClause,
      orderBy: { processedAt: 'desc' }
    });

    const successfulPayments = payments.filter(p => p.status === 'COMPLETED');
    const totalRevenue = successfulPayments.reduce((sum, p) => sum + p.amount, 0);
    const totalTransactions = payments.length;
    const successRate = totalTransactions > 0 ? (successfulPayments.length / totalTransactions) * 100 : 0;
    const averageTransactionAmount = successfulPayments.length > 0 ? totalRevenue / successfulPayments.length : 0;

    // Calculate monthly revenue for the last 12 months
    const monthlyRevenue = [];
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const month = date.toISOString().substring(0, 7); // YYYY-MM format
      
      const monthRevenue = successfulPayments
        .filter(p => {
          const paymentDate = new Date(p.processedAt);
          return paymentDate.getFullYear() === date.getFullYear() && 
                 paymentDate.getMonth() === date.getMonth();
        })
        .reduce((sum, p) => sum + p.amount, 0);
      
      monthlyRevenue.push({ month, revenue: monthRevenue });
    }

    return {
      totalRevenue,
      totalTransactions,
      successRate: Math.round(successRate * 100) / 100,
      averageTransactionAmount: Math.round(averageTransactionAmount * 100) / 100,
      monthlyRevenue
    };
  }
}
