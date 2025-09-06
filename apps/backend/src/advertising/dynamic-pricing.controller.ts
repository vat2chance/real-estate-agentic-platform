import { 
  Controller, 
  Get, 
  Post, 
  Param, 
  Query,
  UseGuards,
  HttpException,
  HttpStatus
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { DynamicPricingService } from './dynamic-pricing.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdPlacement, AdType } from '@prisma/client';

@ApiTags('advertising-dynamic-pricing')
@Controller('api/v1/advertising/pricing')
export class DynamicPricingController {
  constructor(private readonly dynamicPricingService: DynamicPricingService) {}

  @Get('dynamic/:placement/:type')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get dynamic pricing for a specific placement and type' })
  @ApiResponse({ status: 200, description: 'Dynamic pricing data retrieved successfully' })
  @ApiQuery({ name: 'targeting', required: false, description: 'Targeting options as JSON string' })
  async getDynamicPricing(
    @Param('placement') placement: AdPlacement,
    @Param('type') type: AdType,
    @Query('targeting') targeting?: string
  ) {
    try {
      const targetingOptions = targeting ? JSON.parse(targeting) : undefined;
      return await this.dynamicPricingService.calculateDynamicPricing(
        placement,
        type,
        targetingOptions
      );
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to calculate dynamic pricing',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('trends/:placement/:type')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get pricing trends for a placement and type' })
  @ApiResponse({ status: 200, description: 'Pricing trends retrieved successfully' })
  @ApiQuery({ name: 'days', required: false, description: 'Number of days to analyze (default: 30)' })
  async getPricingTrends(
    @Param('placement') placement: AdPlacement,
    @Param('type') type: AdType,
    @Query('days') days?: string
  ) {
    try {
      const daysNumber = parseInt(days) || 30;
      return await this.dynamicPricingService.getPricingTrends(placement, type, daysNumber);
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch pricing trends',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Post('update-realtime')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update real-time pricing for all placements (Admin only)' })
  @ApiResponse({ status: 200, description: 'Real-time pricing updated successfully' })
  async updateRealTimePricing() {
    try {
      await this.dynamicPricingService.updateRealTimePricing();
      return { 
        success: true, 
        message: 'Real-time pricing updated successfully',
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to update real-time pricing',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('market-insights/:placement/:type')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get market insights for a placement and type' })
  @ApiResponse({ status: 200, description: 'Market insights retrieved successfully' })
  async getMarketInsights(
    @Param('placement') placement: AdPlacement,
    @Param('type') type: AdType
  ) {
    try {
      const dynamicPricing = await this.dynamicPricingService.calculateDynamicPricing(placement, type);
      return {
        placement,
        type,
        marketInsights: dynamicPricing.marketInsights,
        demandLevel: dynamicPricing.demandLevel,
        recommendations: dynamicPricing.recommendations,
        currentPrice: dynamicPricing.currentPrice,
        basePrice: dynamicPricing.basePrice,
        factors: dynamicPricing.factors
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch market insights',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('competitor-analysis/:placement/:type')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get competitor analysis for a placement and type' })
  @ApiResponse({ status: 200, description: 'Competitor analysis retrieved successfully' })
  async getCompetitorAnalysis(
    @Param('placement') placement: AdPlacement,
    @Param('type') type: AdType
  ) {
    try {
      const dynamicPricing = await this.dynamicPricingService.calculateDynamicPricing(placement, type);
      
      return {
        placement,
        type,
        competitorCount: dynamicPricing.marketInsights.competitorCount,
        averageBid: dynamicPricing.marketInsights.averageBid,
        marketShare: dynamicPricing.marketInsights.marketShare,
        trend: dynamicPricing.marketInsights.trend,
        yourPosition: {
          currentPrice: dynamicPricing.currentPrice,
          priceRank: this.calculatePriceRank(
            dynamicPricing.currentPrice,
            dynamicPricing.marketInsights.averageBid
          ),
          competitiveness: this.calculateCompetitiveness(
            dynamicPricing.currentPrice,
            dynamicPricing.marketInsights.averageBid
          )
        },
        recommendations: {
          bidStrategy: this.generateBidStrategy(dynamicPricing),
          timing: dynamicPricing.recommendations.optimalTiming,
          budget: this.generateBudgetRecommendations(dynamicPricing)
        }
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to fetch competitor analysis',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  @Get('pricing-forecast/:placement/:type')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get pricing forecast for a placement and type' })
  @ApiResponse({ status: 200, description: 'Pricing forecast retrieved successfully' })
  @ApiQuery({ name: 'days', required: false, description: 'Number of days to forecast (default: 7)' })
  async getPricingForecast(
    @Param('placement') placement: AdPlacement,
    @Param('type') type: AdType,
    @Query('days') days?: string
  ) {
    try {
      const forecastDays = parseInt(days) || 7;
      const trends = await this.dynamicPricingService.getPricingTrends(placement, type, 30);
      
      // Simple linear regression for forecasting
      const forecast = this.generateForecast(trends.prices, forecastDays);
      
      return {
        placement,
        type,
        forecast: {
          dates: this.generateForecastDates(forecastDays),
          predictedPrices: forecast,
          confidence: this.calculateForecastConfidence(trends.prices),
          factors: {
            trend: this.analyzeTrend(trends.prices),
            seasonality: this.analyzeSeasonality(trends.prices),
            volatility: this.calculateVolatility(trends.prices)
          }
        }
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Failed to generate pricing forecast',
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  // Helper methods for analysis
  private calculatePriceRank(currentPrice: number, averageBid: number): 'low' | 'medium' | 'high' {
    const ratio = currentPrice / averageBid;
    if (ratio < 0.8) return 'low';
    if (ratio < 1.2) return 'medium';
    return 'high';
  }

  private calculateCompetitiveness(currentPrice: number, averageBid: number): number {
    const ratio = currentPrice / averageBid;
    return Math.max(0, Math.min(100, (1 - Math.abs(1 - ratio)) * 100));
  }

  private generateBidStrategy(dynamicPricing: any): {
    strategy: string;
    reasoning: string;
    suggestedBid: number;
  } {
    const { currentPrice, marketInsights, demandLevel } = dynamicPricing;
    
    let strategy = 'maintain';
    let reasoning = 'Current bid is competitive';
    let suggestedBid = currentPrice;

    if (demandLevel === 'very_high' && marketInsights.competitorCount > 10) {
      strategy = 'increase';
      reasoning = 'High demand and competition - consider increasing bid';
      suggestedBid = currentPrice * 1.2;
    } else if (demandLevel === 'low' && marketInsights.competitorCount < 3) {
      strategy = 'decrease';
      reasoning = 'Low demand and competition - can reduce bid';
      suggestedBid = currentPrice * 0.8;
    }

    return { strategy, reasoning, suggestedBid: Math.round(suggestedBid * 100) / 100 };
  }

  private generateBudgetRecommendations(dynamicPricing: any): {
    dailyBudget: number;
    weeklyBudget: number;
    monthlyBudget: number;
    reasoning: string;
  } {
    const { currentPrice, marketInsights } = dynamicPricing;
    
    // Base budget on current price and market conditions
    const baseDailyBudget = currentPrice * 0.1; // 10% of price per day
    const competitionMultiplier = marketInsights.competitorCount > 5 ? 1.5 : 1.0;
    
    const dailyBudget = baseDailyBudget * competitionMultiplier;
    const weeklyBudget = dailyBudget * 7;
    const monthlyBudget = dailyBudget * 30;

    const reasoning = marketInsights.competitorCount > 5 
      ? 'High competition detected - increased budget recommended'
      : 'Normal competition - standard budget allocation';

    return {
      dailyBudget: Math.round(dailyBudget * 100) / 100,
      weeklyBudget: Math.round(weeklyBudget * 100) / 100,
      monthlyBudget: Math.round(monthlyBudget * 100) / 100,
      reasoning
    };
  }

  private generateForecast(prices: number[], days: number): number[] {
    if (prices.length < 2) return new Array(days).fill(prices[0] || 100);
    
    // Simple linear regression
    const n = prices.length;
    const x = Array.from({ length: n }, (_, i) => i);
    const y = prices;
    
    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
    const sumXX = x.reduce((sum, xi) => sum + xi * xi, 0);
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    const forecast = [];
    for (let i = 0; i < days; i++) {
      const predictedPrice = intercept + slope * (n + i);
      forecast.push(Math.max(0, Math.round(predictedPrice * 100) / 100));
    }
    
    return forecast;
  }

  private generateForecastDates(days: number): string[] {
    const dates = [];
    for (let i = 1; i <= days; i++) {
      const date = new Date(Date.now() + i * 24 * 60 * 60 * 1000);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  }

  private calculateForecastConfidence(prices: number[]): number {
    if (prices.length < 3) return 50;
    
    // Calculate R-squared for confidence
    const mean = prices.reduce((a, b) => a + b, 0) / prices.length;
    const totalSumSquares = prices.reduce((sum, price) => sum + Math.pow(price - mean, 2), 0);
    
    // Simple trend analysis
    const trend = this.analyzeTrend(prices);
    const volatility = this.calculateVolatility(prices);
    
    let confidence = 80; // Base confidence
    if (trend === 'stable') confidence += 10;
    if (volatility < 0.1) confidence += 10;
    if (prices.length > 14) confidence += 5;
    
    return Math.min(95, Math.max(30, confidence));
  }

  private analyzeTrend(prices: number[]): 'increasing' | 'decreasing' | 'stable' {
    if (prices.length < 2) return 'stable';
    
    const firstHalf = prices.slice(0, Math.floor(prices.length / 2));
    const secondHalf = prices.slice(Math.floor(prices.length / 2));
    
    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
    
    const change = (secondAvg - firstAvg) / firstAvg;
    
    if (change > 0.05) return 'increasing';
    if (change < -0.05) return 'decreasing';
    return 'stable';
  }

  private analyzeSeasonality(prices: number[]): 'high' | 'medium' | 'low' {
    if (prices.length < 7) return 'low';
    
    // Simple seasonality analysis based on day-of-week patterns
    const weeklyPatterns = [];
    for (let i = 0; i < 7; i++) {
      const dayPrices = prices.filter((_, index) => index % 7 === i);
      if (dayPrices.length > 0) {
        weeklyPatterns.push(dayPrices.reduce((a, b) => a + b, 0) / dayPrices.length);
      }
    }
    
    if (weeklyPatterns.length < 7) return 'low';
    
    const max = Math.max(...weeklyPatterns);
    const min = Math.min(...weeklyPatterns);
    const variation = (max - min) / min;
    
    if (variation > 0.2) return 'high';
    if (variation > 0.1) return 'medium';
    return 'low';
  }

  private calculateVolatility(prices: number[]): number {
    if (prices.length < 2) return 0;
    
    const mean = prices.reduce((a, b) => a + b, 0) / prices.length;
    const variance = prices.reduce((sum, price) => sum + Math.pow(price - mean, 2), 0) / prices.length;
    const standardDeviation = Math.sqrt(variance);
    
    return standardDeviation / mean; // Coefficient of variation
  }
}
