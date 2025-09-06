import { 
  Controller, 
  Post, 
  Get, 
  Param, 
  Body,
  UseGuards,
  Request,
  HttpException,
  HttpStatus,
  ParseUUIDPipe
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentService, PaymentRequest } from './payment.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ProcessPaymentDto } from './dto/process-payment.dto';
import { AddPaymentMethodDto } from './dto/add-payment-method.dto';
import { RefundPaymentDto } from './dto/refund-payment.dto';

@ApiTags('advertising-payments')
@Controller('api/v1/advertising/payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('process')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Process payment for a campaign' })
  @ApiResponse({ status: 201, description: 'Payment processed successfully' })
  async processPayment(@Body() paymentRequest: ProcessPaymentDto, @Request() req) {
    try {
      const request: PaymentRequest = {
        campaignId: paymentRequest.campaignId,
        amount: paymentRequest.amount,
        currency: paymentRequest.currency || 'USD',
        paymentMethodId: paymentRequest.paymentMethodId,
        description: paymentRequest.description
      };

      return await this.paymentService.processPayment(request);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to process payment',
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Get('billing/:advertiserId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get billing information for an advertiser' })
  @ApiResponse({ status: 200, description: 'Billing information retrieved successfully' })
  async getBillingInfo(@Param('advertiserId', ParseUUIDPipe) advertiserId: string) {
    try {
      return await this.paymentService.getBillingInfo(advertiserId);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch billing information',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Post('payment-methods/:advertiserId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add payment method for an advertiser' })
  @ApiResponse({ status: 201, description: 'Payment method added successfully' })
  async addPaymentMethod(
    @Param('advertiserId', ParseUUIDPipe) advertiserId: string,
    @Body() paymentMethodData: AddPaymentMethodDto
  ) {
    try {
      return await this.paymentService.addPaymentMethod(advertiserId, paymentMethodData);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to add payment method',
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Post('payment-methods/:advertiserId/:paymentMethodId/default')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Set default payment method for an advertiser' })
  @ApiResponse({ status: 200, description: 'Default payment method updated successfully' })
  async updateDefaultPaymentMethod(
    @Param('advertiserId', ParseUUIDPipe) advertiserId: string,
    @Param('paymentMethodId') paymentMethodId: string
  ) {
    try {
      await this.paymentService.updateDefaultPaymentMethod(advertiserId, paymentMethodId);
      return { success: true, message: 'Default payment method updated successfully' };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update default payment method',
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Post('payment-methods/:advertiserId/:paymentMethodId/remove')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove payment method for an advertiser' })
  @ApiResponse({ status: 200, description: 'Payment method removed successfully' })
  async removePaymentMethod(
    @Param('advertiserId', ParseUUIDPipe) advertiserId: string,
    @Param('paymentMethodId') paymentMethodId: string
  ) {
    try {
      await this.paymentService.removePaymentMethod(advertiserId, paymentMethodId);
      return { success: true, message: 'Payment method removed successfully' };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to remove payment method',
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Get('history/:advertiserId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get payment history for an advertiser' })
  @ApiResponse({ status: 200, description: 'Payment history retrieved successfully' })
  async getPaymentHistory(
    @Param('advertiserId', ParseUUIDPipe) advertiserId: string,
    @Request() req
  ) {
    try {
      const limit = parseInt(req.query.limit) || 50;
      return await this.paymentService.getPaymentHistory(advertiserId, limit);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch payment history',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Post('refund/:paymentId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Refund a payment' })
  @ApiResponse({ status: 200, description: 'Refund processed successfully' })
  async refundPayment(
    @Param('paymentId', ParseUUIDPipe) paymentId: string,
    @Body() refundData: RefundPaymentDto
  ) {
    try {
      return await this.paymentService.refundPayment(paymentId, refundData.amount);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to process refund',
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Post('invoice/:campaignId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create invoice for a campaign' })
  @ApiResponse({ status: 201, description: 'Invoice created successfully' })
  async createInvoice(@Param('campaignId', ParseUUIDPipe) campaignId: string) {
    try {
      return await this.paymentService.createInvoice(campaignId);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to create invoice',
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Get('stats/:advertiserId?')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get payment statistics' })
  @ApiResponse({ status: 200, description: 'Payment statistics retrieved successfully' })
  async getPaymentStats(@Param('advertiserId') advertiserId?: string) {
    try {
      return await this.paymentService.getPaymentStats(advertiserId);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch payment statistics',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
