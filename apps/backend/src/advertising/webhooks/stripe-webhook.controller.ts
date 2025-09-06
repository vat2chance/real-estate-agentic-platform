import { 
  Controller, 
  Post, 
  Req, 
  Res, 
  Headers,
  HttpCode,
  HttpStatus,
  Logger,
  UseGuards,
  RawBodyRequest
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiExcludeEndpoint } from '@nestjs/swagger';
import { Request, Response } from 'express';
import { StripeWebhookService } from './stripe-webhook.service';
import { ConfigService } from '@nestjs/config';
import { createStripeConfig } from '../../config/stripe.config';

@ApiTags('webhooks')
@Controller('api/v1/webhooks')
export class StripeWebhookController {
  private readonly logger = new Logger(StripeWebhookController.name);

  constructor(
    private readonly webhookService: StripeWebhookService,
    private readonly configService: ConfigService
  ) {}

  @Post('stripe')
  @HttpCode(HttpStatus.OK)
  @ApiExcludeEndpoint() // Hide from Swagger docs for security
  @ApiOperation({ summary: 'Stripe webhook endpoint' })
  @ApiResponse({ status: 200, description: 'Webhook processed successfully' })
  @ApiResponse({ status: 400, description: 'Invalid webhook signature' })
  @ApiResponse({ status: 500, description: 'Webhook processing failed' })
  async handleStripeWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Res() res: Response,
    @Headers('stripe-signature') signature: string
  ): Promise<void> {
    try {
      // Validate signature header
      if (!signature) {
        this.logger.error('Missing Stripe signature header');
        res.status(400).json({ error: 'Missing Stripe signature header' });
        return;
      }

      // Get raw body for signature verification
      const payload = req.rawBody;
      if (!payload) {
        this.logger.error('Missing request body');
        res.status(400).json({ error: 'Missing request body' });
        return;
      }

      // Process webhook
      const result = await this.webhookService.processWebhook(payload, signature);

      if (result.processed) {
        this.logger.log(`Webhook processed successfully: ${result.eventId}`);
        res.status(200).json({ 
          received: true, 
          eventId: result.eventId 
        });
      } else {
        this.logger.error(`Webhook processing failed: ${result.error}`);
        res.status(500).json({ 
          error: 'Webhook processing failed',
          details: result.error 
        });
      }
    } catch (error) {
      this.logger.error('Webhook endpoint error:', error);
      
      // Don't expose internal errors to Stripe
      res.status(500).json({ 
        error: 'Internal server error',
        timestamp: new Date().toISOString()
      });
    }
  }

  @Post('stripe/test')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Test Stripe webhook endpoint' })
  @ApiResponse({ status: 200, description: 'Test webhook processed successfully' })
  async handleTestWebhook(
    @Req() req: Request,
    @Res() res: Response
  ): Promise<void> {
    try {
      this.logger.log('Test webhook received');
      
      // Log the test webhook data
      this.logger.debug('Test webhook payload:', req.body);
      
      res.status(200).json({ 
        received: true,
        message: 'Test webhook processed successfully',
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      this.logger.error('Test webhook error:', error);
      res.status(500).json({ 
        error: 'Test webhook processing failed',
        timestamp: new Date().toISOString()
      });
    }
  }
}
