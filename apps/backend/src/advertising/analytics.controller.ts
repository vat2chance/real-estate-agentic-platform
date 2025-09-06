import { 
  Controller, 
  Get, 
  Param, 
  Query,
  UseGuards,
  Request,
  HttpException,
  HttpStatus,
  ParseUUIDPipe
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AnalyticsService, AnalyticsFilters } from './analytics.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdPlacement, AdType, AdStatus } from '@prisma/client';

@ApiTags('advertising-analytics')
@Controller('api/v1/advertising/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('ad/:adId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get analytics for a specific ad' })
  @ApiResponse({ status: 200, description: 'Ad analytics data' })
  @ApiQuery({ name: 'startDate', required: false, type: Date })
  @ApiQuery({ name: 'endDate', required: false, type: Date })
  @ApiQuery({ name: 'placement', required: false, enum: AdPlacement })
  @ApiQuery({ name: 'type', required: false, enum: AdType })
  @ApiQuery({ name: 'status', required: false, enum: AdStatus })
  async getAdAnalytics(
    @Param('adId', ParseUUIDPipe) adId: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('placement') placement?: AdPlacement,
    @Query('type') type?: AdType,
    @Query('status') status?: AdStatus
  ) {
    try {
      const filters: AnalyticsFilters = {
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        placement,
        type,
        status
      };

      return await this.analyticsService.getAdAnalytics(adId, filters);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch ad analytics',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('campaign/:campaignId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get analytics for a specific campaign' })
  @ApiResponse({ status: 200, description: 'Campaign analytics data' })
  @ApiQuery({ name: 'startDate', required: false, type: Date })
  @ApiQuery({ name: 'endDate', required: false, type: Date })
  @ApiQuery({ name: 'placement', required: false, enum: AdPlacement })
  @ApiQuery({ name: 'type', required: false, enum: AdType })
  @ApiQuery({ name: 'status', required: false, enum: AdStatus })
  async getCampaignAnalytics(
    @Param('campaignId', ParseUUIDPipe) campaignId: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('placement') placement?: AdPlacement,
    @Query('type') type?: AdType,
    @Query('status') status?: AdStatus
  ) {
    try {
      const filters: AnalyticsFilters = {
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        placement,
        type,
        status
      };

      return await this.analyticsService.getCampaignAnalytics(campaignId, filters);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch campaign analytics',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('advertiser/:advertiserId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get analytics for a specific advertiser' })
  @ApiResponse({ status: 200, description: 'Advertiser analytics data' })
  @ApiQuery({ name: 'startDate', required: false, type: Date })
  @ApiQuery({ name: 'endDate', required: false, type: Date })
  @ApiQuery({ name: 'placement', required: false, enum: AdPlacement })
  @ApiQuery({ name: 'type', required: false, enum: AdType })
  @ApiQuery({ name: 'status', required: false, enum: AdStatus })
  async getAdvertiserAnalytics(
    @Param('advertiserId', ParseUUIDPipe) advertiserId: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('placement') placement?: AdPlacement,
    @Query('type') type?: AdType,
    @Query('status') status?: AdStatus
  ) {
    try {
      const filters: AnalyticsFilters = {
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        placement,
        type,
        status
      };

      return await this.analyticsService.getAdvertiserAnalytics(advertiserId, filters);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch advertiser analytics',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('platform')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get platform-wide analytics' })
  @ApiResponse({ status: 200, description: 'Platform analytics data' })
  @ApiQuery({ name: 'startDate', required: false, type: Date })
  @ApiQuery({ name: 'endDate', required: false, type: Date })
  @ApiQuery({ name: 'placement', required: false, enum: AdPlacement })
  @ApiQuery({ name: 'type', required: false, enum: AdType })
  @ApiQuery({ name: 'status', required: false, enum: AdStatus })
  async getPlatformAnalytics(
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('placement') placement?: AdPlacement,
    @Query('type') type?: AdType,
    @Query('status') status?: AdStatus
  ) {
    try {
      const filters: AnalyticsFilters = {
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        placement,
        type,
        status
      };

      return await this.analyticsService.getPlatformAnalytics(filters);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch platform analytics',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('dashboard')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get dashboard analytics summary' })
  @ApiResponse({ status: 200, description: 'Dashboard analytics summary' })
  async getDashboardAnalytics(@Request() req) {
    try {
      // Get user-specific analytics or platform-wide if admin
      const userId = req.user?.id;
      const isAdmin = req.user?.role === 'admin';

      if (isAdmin) {
        // Return platform-wide analytics for admins
        return await this.analyticsService.getPlatformAnalytics();
      } else {
        // Return user-specific analytics
        // This would need to be implemented based on your user-advertiser relationship
        throw new HttpException(
          'User-specific analytics not implemented yet',
          HttpStatus.NOT_IMPLEMENTED
        );
      }
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch dashboard analytics',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('realtime/:adId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get real-time analytics for an ad' })
  @ApiResponse({ status: 200, description: 'Real-time ad analytics' })
  async getRealtimeAnalytics(@Param('adId', ParseUUIDPipe) adId: string) {
    try {
      // Get analytics for the last hour
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
      const filters: AnalyticsFilters = {
        startDate: oneHourAgo,
        endDate: new Date()
      };

      return await this.analyticsService.getAdAnalytics(adId, filters);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch real-time analytics',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('export/:type/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Export analytics data' })
  @ApiResponse({ status: 200, description: 'Exported analytics data' })
  async exportAnalytics(
    @Param('type') type: 'ad' | 'campaign' | 'advertiser' | 'platform',
    @Param('id') id: string,
    @Query('format') format: 'csv' | 'json' = 'json',
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string
  ) {
    try {
      const filters: AnalyticsFilters = {
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined
      };

      let data;
      switch (type) {
        case 'ad':
          data = await this.analyticsService.getAdAnalytics(id, filters);
          break;
        case 'campaign':
          data = await this.analyticsService.getCampaignAnalytics(id, filters);
          break;
        case 'advertiser':
          data = await this.analyticsService.getAdvertiserAnalytics(id, filters);
          break;
        case 'platform':
          data = await this.analyticsService.getPlatformAnalytics(filters);
          break;
        default:
          throw new HttpException('Invalid export type', HttpStatus.BAD_REQUEST);
      }

      if (format === 'csv') {
        // Convert to CSV format
        return this.convertToCSV(data);
      }

      return data;
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to export analytics',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  private convertToCSV(data: any): string {
    // Simple CSV conversion - in production, use a proper CSV library
    if (data.timeSeries && Array.isArray(data.timeSeries)) {
      const headers = ['Date', 'Impressions', 'Clicks', 'Conversions', 'Spend', 'CTR'];
      const rows = data.timeSeries.map((item: any) => [
        item.date,
        item.impressions,
        item.clicks,
        item.conversions,
        item.spend,
        item.ctr
      ]);
      
      return [headers, ...rows].map(row => row.join(',')).join('\n');
    }
    
    return JSON.stringify(data, null, 2);
  }
}
