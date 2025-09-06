import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';
import { AdPlacement, AdType } from '@prisma/client';

export interface PricingFactors {
  demandMultiplier: number;
  seasonMultiplier: number;
  qualityMultiplier: number;
  targetingMultiplier: number;
  competitionMultiplier: number;
  timeMultiplier: number;
}

export interface DynamicPricingData {
  placement: AdPlacement;
  type: AdType;
  basePrice: number;
  currentPrice: number;
  factors: PricingFactors;
  demandLevel: 'low' | 'medium' | 'high' | 'very_high';
  recommendations: {
    suggestedBid: number;
    maxBid: number;
    minBid: number;
    optimalTiming: string[];
  };
  marketInsights: {
    competitorCount: number;
    averageBid: number;
    marketShare: number;
    trend: 'increasing' | 'decreasing' | 'stable';
  };
}

@Injectable()
export class DynamicPricingService {
  private readonly logger = new Logger(DynamicPricingService.name);

  constructor(private prisma: PrismaService) {}

  // Calculate dynamic pricing for a specific placement and type
  async calculateDynamicPricing(
    placement: AdPlacement,
    type: AdType,
    targeting?: any
  ): Promise<DynamicPricingData> {
    try {
      this.logger.log(`Calculating dynamic pricing for ${placement} - ${type}`);

      // Get base pricing
      const basePricing = await this.prisma.adPricing.findUnique({
        where: {
          placement_type: {
            placement,
            type
          }
        }
      });

      if (!basePricing) {
        throw new Error(`No base pricing found for ${placement} - ${type}`);
      }

      // Calculate all pricing factors
      const factors = await this.calculatePricingFactors(placement, type, targeting);
      
      // Calculate current price
      const currentPrice = basePricing.basePrice * 
                          factors.demandMultiplier * 
                          factors.seasonMultiplier * 
                          factors.qualityMultiplier * 
                          factors.targetingMultiplier * 
                          factors.competitionMultiplier * 
                          factors.timeMultiplier;

      // Determine demand level
      const demandLevel = this.determineDemandLevel(factors.demandMultiplier);

      // Get market insights
      const marketInsights = await this.getMarketInsights(placement, type);

      // Generate recommendations
      const recommendations = this.generateRecommendations(
        currentPrice,
        factors,
        marketInsights
      );

      return {
        placement,
        type,
        basePrice: basePricing.basePrice,
        currentPrice: Math.round(currentPrice * 100) / 100,
        factors,
        demandLevel,
        recommendations,
        marketInsights
      };
    } catch (error) {
      this.logger.error(`Failed to calculate dynamic pricing:`, error);
      throw error;
    }
  }

  // Calculate all pricing factors
  private async calculatePricingFactors(
    placement: AdPlacement,
    type: AdType,
    targeting?: any
  ): Promise<PricingFactors> {
    const [
      demandMultiplier,
      seasonMultiplier,
      qualityMultiplier,
      targetingMultiplier,
      competitionMultiplier,
      timeMultiplier
    ] = await Promise.all([
      this.calculateDemandMultiplier(placement, type),
      this.calculateSeasonMultiplier(),
      this.calculateQualityMultiplier(placement, type),
      this.calculateTargetingMultiplier(targeting),
      this.calculateCompetitionMultiplier(placement, type),
      this.calculateTimeMultiplier()
    ]);

    return {
      demandMultiplier,
      seasonMultiplier,
      qualityMultiplier,
      targetingMultiplier,
      competitionMultiplier,
      timeMultiplier
    };
  }

  // Calculate demand-based multiplier
  private async calculateDemandMultiplier(placement: AdPlacement, type: AdType): Promise<number> {
    // Get current active ads for this placement
    const activeAdsCount = await this.prisma.ad.count({
      where: {
        placement,
        type,
        status: 'ACTIVE',
        startDate: { lte: new Date() },
        endDate: { gte: new Date() }
      }
    });

    // Get historical demand data
    const historicalDemand = await this.getHistoricalDemand(placement, type);
    
    // Calculate demand ratio
    const baseCapacity = this.getBaseCapacity(placement, type);
    const demandRatio = activeAdsCount / baseCapacity;
    
    // Apply historical trends
    const trendAdjustment = this.calculateTrendAdjustment(historicalDemand);
    
    // Calculate final multiplier (0.5x to 2.0x range)
    const baseMultiplier = 0.5 + (demandRatio * 1.5);
    const finalMultiplier = baseMultiplier * trendAdjustment;
    
    return Math.max(0.5, Math.min(2.0, finalMultiplier));
  }

  // Calculate seasonal multiplier
  private calculateSeasonMultiplier(): number {
    const month = new Date().getMonth() + 1;
    const dayOfWeek = new Date().getDay();
    const hour = new Date().getHours();

    // Real estate seasonal factors
    const seasonalFactors = {
      1: 0.8,   // January - low
      2: 0.9,   // February - low
      3: 1.1,   // March - increasing
      4: 1.3,   // April - high
      5: 1.4,   // May - peak
      6: 1.4,   // June - peak
      7: 1.3,   // July - high
      8: 1.2,   // August - decreasing
      9: 1.0,   // September - normal
      10: 0.9,  // October - low
      11: 0.8,  // November - low
      12: 0.7   // December - low
    };

    // Day of week factors (weekends are typically lower for B2B)
    const dayFactors = {
      0: 0.8,   // Sunday
      1: 1.1,   // Monday
      2: 1.2,   // Tuesday
      3: 1.2,   // Wednesday
      4: 1.1,   // Thursday
      5: 1.0,   // Friday
      6: 0.9    // Saturday
    };

    // Hour factors (business hours are higher)
    const hourFactors = hour >= 9 && hour <= 17 ? 1.1 : 0.9;

    return (seasonalFactors[month] || 1.0) * (dayFactors[dayOfWeek] || 1.0) * hourFactors;
  }

  // Calculate quality-based multiplier
  private async calculateQualityMultiplier(placement: AdPlacement, type: AdType): Promise<number> {
    // Get average performance metrics for this placement/type
    const performanceData = await this.getPerformanceMetrics(placement, type);
    
    // Calculate quality score based on historical performance
    const avgCTR = performanceData.avgCTR || 2.0;
    const avgConversionRate = performanceData.avgConversionRate || 1.0;
    
    // Quality multiplier based on performance (0.8x to 1.3x)
    const ctrScore = Math.min(1.3, Math.max(0.8, avgCTR / 2.0));
    const conversionScore = Math.min(1.3, Math.max(0.8, avgConversionRate / 1.0));
    
    return (ctrScore + conversionScore) / 2;
  }

  // Calculate targeting multiplier
  private calculateTargetingMultiplier(targeting?: any): number {
    if (!targeting) return 1.0;

    let multiplier = 1.0;
    
    // More specific targeting = higher price
    if (targeting.demographics) multiplier += 0.1;
    if (targeting.interests) multiplier += 0.1;
    if (targeting.locations) multiplier += 0.1;
    if (targeting.devices && targeting.devices.length > 0) multiplier += 0.05;
    if (targeting.customAudience) multiplier += 0.15;
    
    return Math.min(1.5, multiplier);
  }

  // Calculate competition multiplier
  private async calculateCompetitionMultiplier(placement: AdPlacement, type: AdType): Promise<number> {
    // Get competitor count and their average bids
    const competitors = await this.getCompetitorData(placement, type);
    
    // Higher competition = higher prices
    const competitionRatio = competitors.count / 10; // Assume 10 is normal competition
    const avgBidRatio = competitors.avgBid / 100; // Assume $100 is normal bid
    
    // Competition multiplier (0.8x to 1.4x)
    const competitionMultiplier = 0.8 + (competitionRatio * 0.3) + (avgBidRatio * 0.3);
    
    return Math.max(0.8, Math.min(1.4, competitionMultiplier));
  }

  // Calculate time-based multiplier
  private calculateTimeMultiplier(): number {
    const now = new Date();
    const hour = now.getHours();
    const dayOfWeek = now.getDay();
    
    // Peak hours multiplier
    const isPeakHour = (hour >= 9 && hour <= 17) && (dayOfWeek >= 1 && dayOfWeek <= 5);
    const peakMultiplier = isPeakHour ? 1.2 : 0.9;
    
    // End of month/quarter effects
    const dayOfMonth = now.getDate();
    const endOfMonthMultiplier = dayOfMonth > 25 ? 1.1 : 1.0;
    
    return peakMultiplier * endOfMonthMultiplier;
  }

  // Get historical demand data
  private async getHistoricalDemand(placement: AdPlacement, type: AdType): Promise<{
    avgDemand: number;
    trend: 'increasing' | 'decreasing' | 'stable';
    volatility: number;
  }> {
    // Get demand data for the last 30 days
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    
    const historicalData = await this.prisma.ad.findMany({
      where: {
        placement,
        type,
        createdAt: { gte: thirtyDaysAgo }
      },
      select: {
        createdAt: true,
        status: true
      }
    });

    // Calculate average daily demand
    const dailyDemand = new Map();
    historicalData.forEach(ad => {
      const date = ad.createdAt.toISOString().split('T')[0];
      dailyDemand.set(date, (dailyDemand.get(date) || 0) + 1);
    });

    const demandValues = Array.from(dailyDemand.values());
    const avgDemand = demandValues.reduce((sum, val) => sum + val, 0) / demandValues.length;

    // Calculate trend
    const firstHalf = demandValues.slice(0, Math.floor(demandValues.length / 2));
    const secondHalf = demandValues.slice(Math.floor(demandValues.length / 2));
    const firstHalfAvg = firstHalf.reduce((sum, val) => sum + val, 0) / firstHalf.length;
    const secondHalfAvg = secondHalf.reduce((sum, val) => sum + val, 0) / secondHalf.length;
    
    let trend: 'increasing' | 'decreasing' | 'stable' = 'stable';
    if (secondHalfAvg > firstHalfAvg * 1.1) trend = 'increasing';
    else if (secondHalfAvg < firstHalfAvg * 0.9) trend = 'decreasing';

    // Calculate volatility (standard deviation)
    const variance = demandValues.reduce((sum, val) => sum + Math.pow(val - avgDemand, 2), 0) / demandValues.length;
    const volatility = Math.sqrt(variance);

    return { avgDemand, trend, volatility };
  }

  // Get base capacity for a placement
  private getBaseCapacity(placement: AdPlacement, type: AdType): number {
    const capacityMap = {
      [AdPlacement.HOMEPAGE_HERO]: 3,
      [AdPlacement.HOMEPAGE_SIDEBAR]: 5,
      [AdPlacement.HOMEPAGE_FEED]: 8,
      [AdPlacement.HOMEPAGE_BOTTOM]: 4,
      [AdPlacement.PROPERTY_DETAIL]: 10,
      [AdPlacement.PROPERTY_SEARCH]: 6,
      [AdPlacement.AGENT_PROFILE]: 15,
      [AdPlacement.AGENT_LISTING]: 12,
      [AdPlacement.NEWS_ARTICLE]: 8,
      [AdPlacement.MOBILE_BANNER]: 20,
      [AdPlacement.MOBILE_INTERSTITIAL]: 5,
      [AdPlacement.VIDEO_PRE_ROLL]: 3,
      [AdPlacement.VIDEO_MID_ROLL]: 2,
      [AdPlacement.EMAIL_HEADER]: 25,
      [AdPlacement.EMAIL_FOOTER]: 30
    };

    return capacityMap[placement] || 10;
  }

  // Calculate trend adjustment
  private calculateTrendAdjustment(historicalDemand: any): number {
    switch (historicalDemand.trend) {
      case 'increasing': return 1.1;
      case 'decreasing': return 0.9;
      default: return 1.0;
    }
  }

  // Get performance metrics
  private async getPerformanceMetrics(placement: AdPlacement, type: AdType): Promise<{
    avgCTR: number;
    avgConversionRate: number;
    avgCPM: number;
  }> {
    // Get ads with performance data
    const ads = await this.prisma.ad.findMany({
      where: {
        placement,
        type,
        status: 'ACTIVE'
      },
      select: {
        impressions: true,
        clicks: true,
        conversions: true,
        spend: true
      }
    });

    if (ads.length === 0) {
      return { avgCTR: 2.0, avgConversionRate: 1.0, avgCPM: 25.0 };
    }

    const totalImpressions = ads.reduce((sum, ad) => sum + ad.impressions, 0);
    const totalClicks = ads.reduce((sum, ad) => sum + ad.clicks, 0);
    const totalConversions = ads.reduce((sum, ad) => sum + ad.conversions, 0);
    const totalSpend = ads.reduce((sum, ad) => sum + ad.spend, 0);

    const avgCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 2.0;
    const avgConversionRate = totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 1.0;
    const avgCPM = totalImpressions > 0 ? (totalSpend / totalImpressions) * 1000 : 25.0;

    return { avgCTR, avgConversionRate, avgCPM };
  }

  // Get competitor data
  private async getCompetitorData(placement: AdPlacement, type: AdType): Promise<{
    count: number;
    avgBid: number;
    topBid: number;
  }> {
    const competitors = await this.prisma.ad.findMany({
      where: {
        placement,
        type,
        status: 'ACTIVE'
      },
      select: {
        basePrice: true,
        cpmPrice: true,
        cpcPrice: true
      }
    });

    if (competitors.length === 0) {
      return { count: 0, avgBid: 100, topBid: 100 };
    }

    const bids = competitors.map(ad => ad.basePrice || ad.cpmPrice || ad.cpcPrice || 100);
    const count = competitors.length;
    const avgBid = bids.reduce((sum, bid) => sum + bid, 0) / bids.length;
    const topBid = Math.max(...bids);

    return { count, avgBid, topBid };
  }

  // Get market insights
  private async getMarketInsights(placement: AdPlacement, type: AdType): Promise<{
    competitorCount: number;
    averageBid: number;
    marketShare: number;
    trend: 'increasing' | 'decreasing' | 'stable';
  }> {
    const competitorData = await this.getCompetitorData(placement, type);
    const historicalDemand = await this.getHistoricalDemand(placement, type);
    
    // Calculate market share (mock calculation)
    const totalMarketCapacity = this.getBaseCapacity(placement, type) * 10; // Assume 10x capacity across all platforms
    const marketShare = (competitorData.count / totalMarketCapacity) * 100;

    return {
      competitorCount: competitorData.count,
      averageBid: competitorData.avgBid,
      marketShare: Math.round(marketShare * 100) / 100,
      trend: historicalDemand.trend
    };
  }

  // Determine demand level
  private determineDemandLevel(demandMultiplier: number): 'low' | 'medium' | 'high' | 'very_high' {
    if (demandMultiplier < 0.7) return 'low';
    if (demandMultiplier < 1.0) return 'medium';
    if (demandMultiplier < 1.3) return 'high';
    return 'very_high';
  }

  // Generate recommendations
  private generateRecommendations(
    currentPrice: number,
    factors: PricingFactors,
    marketInsights: any
  ): {
    suggestedBid: number;
    maxBid: number;
    minBid: number;
    optimalTiming: string[];
  } {
    const suggestedBid = currentPrice;
    const maxBid = currentPrice * 1.5;
    const minBid = currentPrice * 0.7;

    const optimalTiming = [];
    
    // Time-based recommendations
    if (factors.timeMultiplier > 1.1) {
      optimalTiming.push('Peak business hours (9 AM - 5 PM)');
    }
    
    // Seasonal recommendations
    if (factors.seasonMultiplier > 1.2) {
      optimalTiming.push('Spring/Summer months');
    }
    
    // Competition-based recommendations
    if (marketInsights.competitorCount < 5) {
      optimalTiming.push('Low competition period');
    }

    return {
      suggestedBid: Math.round(suggestedBid * 100) / 100,
      maxBid: Math.round(maxBid * 100) / 100,
      minBid: Math.round(minBid * 100) / 100,
      optimalTiming
    };
  }

  // Update pricing in real-time
  async updateRealTimePricing(): Promise<void> {
    this.logger.log('Updating real-time pricing for all placements');

    const placements = Object.values(AdPlacement);
    const types = Object.values(AdType);

    for (const placement of placements) {
      for (const type of types) {
        try {
          const dynamicPricing = await this.calculateDynamicPricing(placement, type);
          
          // Update the pricing in database
          await this.prisma.adPricing.update({
            where: {
              placement_type: {
                placement,
                type
              }
            },
            data: {
              demandMultiplier: dynamicPricing.factors.demandMultiplier,
              seasonMultiplier: dynamicPricing.factors.seasonMultiplier,
              qualityMultiplier: dynamicPricing.factors.qualityMultiplier
            }
          });
        } catch (error) {
          this.logger.warn(`Failed to update pricing for ${placement} - ${type}:`, error.message);
        }
      }
    }

    this.logger.log('Real-time pricing update completed');
  }

  // Get pricing trends
  async getPricingTrends(placement: AdPlacement, type: AdType, days: number = 30): Promise<{
    dates: string[];
    prices: number[];
    factors: {
      demand: number[];
      season: number[];
      competition: number[];
    };
  }> {
    const dates = [];
    const prices = [];
    const demandFactors = [];
    const seasonFactors = [];
    const competitionFactors = [];

    for (let i = days; i >= 0; i--) {
      const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      dates.push(date.toISOString().split('T')[0]);
      
      // Calculate pricing for this date (simplified)
      const dynamicPricing = await this.calculateDynamicPricing(placement, type);
      prices.push(dynamicPricing.currentPrice);
      demandFactors.push(dynamicPricing.factors.demandMultiplier);
      seasonFactors.push(dynamicPricing.factors.seasonMultiplier);
      competitionFactors.push(dynamicPricing.factors.competitionMultiplier);
    }

    return {
      dates,
      prices,
      factors: {
        demand: demandFactors,
        season: seasonFactors,
        competition: competitionFactors
      }
    };
  }
}
