import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  Query,
  UseGuards,
  Request,
  HttpException,
  HttpStatus
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AdvertisingService, AdPricingRequest, AdPurchaseRequest } from './advertising.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdPricingDto } from './dto/ad-pricing.dto';
import { AdPurchaseDto } from './dto/ad-purchase.dto';

@ApiTags('advertising')
@Controller('api/v1/advertising')
export class AdvertisingController {
  constructor(private readonly advertisingService: AdvertisingService) {}

  @Get('placements')
  @ApiOperation({ summary: 'Get all available ad placements with pricing' })
  @ApiResponse({ status: 200, description: 'List of ad placements with pricing information' })
  async getAdPlacements() {
    try {
      return await this.advertisingService.getAdPlacements();
    } catch (error) {
      throw new HttpException(
        'Failed to fetch ad placements',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Post('pricing')
  @ApiOperation({ summary: 'Get pricing for a specific ad placement' })
  @ApiResponse({ status: 200, description: 'Pricing information for the requested ad placement' })
  async getAdPricing(@Body() pricingRequest: AdPricingDto) {
    try {
      return await this.advertisingService.getAdPricing(pricingRequest);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to calculate pricing',
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Post('purchase')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Purchase ad space' })
  @ApiResponse({ status: 201, description: 'Ad space purchased successfully' })
  async purchaseAdSpace(@Body() purchaseRequest: AdPurchaseDto, @Request() req) {
    try {
      // In a real implementation, you would get the advertiser ID from the authenticated user
      // For now, we'll use a mock advertiser ID
      const advertiserId = req.user?.advertiserId || 'mock-advertiser-id';
      
      const request: AdPurchaseRequest = {
        ...purchaseRequest,
        advertiserId,
        ads: purchaseRequest.ads.map(ad => ({
          ...ad,
          startDate: new Date(ad.startDate),
          endDate: new Date(ad.endDate)
        }))
      };

      return await this.advertisingService.purchaseAdSpace(request);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to purchase ad space',
        HttpStatus.BAD_REQUEST
      );
    }
  }

  @Get('ads/:placement')
  @ApiOperation({ summary: 'Get active ads for a specific placement' })
  @ApiResponse({ status: 200, description: 'List of active ads for the placement' })
  async getActiveAds(
    @Param('placement') placement: string,
    @Query('limit') limit: string = '10'
  ) {
    try {
      const limitNum = parseInt(limit, 10) || 10;
      return await this.advertisingService.getActiveAds(placement as any, limitNum);
    } catch (error) {
      throw new HttpException(
        'Failed to fetch active ads',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Post('track/impression')
  @ApiOperation({ summary: 'Track ad impression' })
  @ApiResponse({ status: 200, description: 'Impression tracked successfully' })
  async trackImpression(
    @Body() body: { adId: string; userId?: string; metadata?: any }
  ) {
    try {
      await this.advertisingService.trackImpression(
        body.adId,
        body.userId,
        body.metadata
      );
      return { success: true };
    } catch (error) {
      throw new HttpException(
        'Failed to track impression',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Post('track/click')
  @ApiOperation({ summary: 'Track ad click' })
  @ApiResponse({ status: 200, description: 'Click tracked successfully' })
  async trackClick(
    @Body() body: { adId: string; userId?: string; metadata?: any }
  ) {
    try {
      await this.advertisingService.trackClick(
        body.adId,
        body.userId,
        body.metadata
      );
      return { success: true };
    } catch (error) {
      throw new HttpException(
        'Failed to track click',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Post('initialize-pricing')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Initialize default pricing data (Admin only)' })
  @ApiResponse({ status: 200, description: 'Pricing data initialized successfully' })
  async initializePricingData() {
    try {
      await this.advertisingService.initializePricingData();
      return { success: true, message: 'Pricing data initialized successfully' };
    } catch (error) {
      throw new HttpException(
        'Failed to initialize pricing data',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
