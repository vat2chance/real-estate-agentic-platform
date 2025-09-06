import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';
import { AdPlacement, AdType, AdStatus } from '@prisma/client';

export interface AnalyticsFilters {
  startDate?: Date;
  endDate?: Date;
  placement?: AdPlacement;
  type?: AdType;
  status?: AdStatus;
  advertiserId?: string;
  campaignId?: string;
}

export interface AnalyticsMetrics {
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
  cpm: number;
  cpc: number;
  cpa: number;
  reach: number;
  frequency: number;
}

export interface TimeSeriesData {
  date: string;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
}

export interface AdAnalytics {
  adId: string;
  title: string;
  placement: AdPlacement;
  type: AdType;
  status: AdStatus;
  metrics: AnalyticsMetrics;
  timeSeries: TimeSeriesData[];
  demographics: {
    ageGroups: Record<string, number>;
    genders: Record<string, number>;
    locations: Record<string, number>;
    devices: Record<string, number>;
  };
  performance: {
    bestPerformingHour: number;
    bestPerformingDay: string;
    topReferrers: Array<{ referrer: string; count: number }>;
    topKeywords: Array<{ keyword: string; count: number }>;
  };
}

export interface CampaignAnalytics {
  campaignId: string;
  name: string;
  status: string;
  totalMetrics: AnalyticsMetrics;
  ads: AdAnalytics[];
  timeSeries: TimeSeriesData[];
  insights: {
    topPerformingAd: string;
    worstPerformingAd: string;
    recommendedOptimizations: string[];
    budgetUtilization: number;
    roi: number;
  };
}

export interface AdvertiserAnalytics {
  advertiserId: string;
  companyName: string;
  totalMetrics: AnalyticsMetrics;
  campaigns: CampaignAnalytics[];
  timeSeries: TimeSeriesData[];
  insights: {
    totalSpend: number;
    averageROI: number;
    topPerformingPlacement: AdPlacement;
    recommendedBudget: number;
    growthTrend: 'increasing' | 'decreasing' | 'stable';
  };
}

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  // Get analytics for a specific ad
  async getAdAnalytics(adId: string, filters?: AnalyticsFilters): Promise<AdAnalytics> {
    const ad = await this.prisma.ad.findUnique({
      where: { id: adId },
      include: {
        campaign: {
          include: {
            advertiser: true
          }
        }
      }
    });

    if (!ad) {
      throw new Error('Ad not found');
    }

    const metrics = await this.calculateAdMetrics(adId, filters);
    const timeSeries = await this.getAdTimeSeries(adId, filters);
    const demographics = await this.getAdDemographics(adId, filters);
    const performance = await this.getAdPerformance(adId, filters);

    return {
      adId: ad.id,
      title: ad.title,
      placement: ad.placement,
      type: ad.type,
      status: ad.status,
      metrics,
      timeSeries,
      demographics,
      performance
    };
  }

  // Get analytics for a campaign
  async getCampaignAnalytics(campaignId: string, filters?: AnalyticsFilters): Promise<CampaignAnalytics> {
    const campaign = await this.prisma.adCampaign.findUnique({
      where: { id: campaignId },
      include: {
        ads: true,
        advertiser: true
      }
    });

    if (!campaign) {
      throw new Error('Campaign not found');
    }

    const totalMetrics = await this.calculateCampaignMetrics(campaignId, filters);
    const ads = await Promise.all(
      campaign.ads.map(ad => this.getAdAnalytics(ad.id, filters))
    );
    const timeSeries = await this.getCampaignTimeSeries(campaignId, filters);
    const insights = await this.generateCampaignInsights(campaignId, totalMetrics, ads);

    return {
      campaignId: campaign.id,
      name: campaign.name,
      status: campaign.status,
      totalMetrics,
      ads,
      timeSeries,
      insights
    };
  }

  // Get analytics for an advertiser
  async getAdvertiserAnalytics(advertiserId: string, filters?: AnalyticsFilters): Promise<AdvertiserAnalytics> {
    const advertiser = await this.prisma.advertiser.findUnique({
      where: { id: advertiserId },
      include: {
        campaigns: {
          include: {
            ads: true
          }
        }
      }
    });

    if (!advertiser) {
      throw new Error('Advertiser not found');
    }

    const totalMetrics = await this.calculateAdvertiserMetrics(advertiserId, filters);
    const campaigns = await Promise.all(
      advertiser.campaigns.map(campaign => this.getCampaignAnalytics(campaign.id, filters))
    );
    const timeSeries = await this.getAdvertiserTimeSeries(advertiserId, filters);
    const insights = await this.generateAdvertiserInsights(advertiserId, totalMetrics, campaigns);

    return {
      advertiserId: advertiser.id,
      companyName: advertiser.companyName,
      totalMetrics,
      campaigns,
      timeSeries,
      insights
    };
  }

  // Get platform-wide analytics
  async getPlatformAnalytics(filters?: AnalyticsFilters): Promise<{
    totalMetrics: AnalyticsMetrics;
    placementPerformance: Array<{ placement: AdPlacement; metrics: AnalyticsMetrics }>;
    topAdvertisers: Array<{ advertiserId: string; companyName: string; spend: number }>;
    timeSeries: TimeSeriesData[];
    insights: {
      totalRevenue: number;
      averageCTR: number;
      topPerformingPlacement: AdPlacement;
      growthRate: number;
    };
  }> {
    const totalMetrics = await this.calculatePlatformMetrics(filters);
    const placementPerformance = await this.getPlacementPerformance(filters);
    const topAdvertisers = await this.getTopAdvertisers(filters);
    const timeSeries = await this.getPlatformTimeSeries(filters);
    const insights = await this.generatePlatformInsights(totalMetrics, placementPerformance);

    return {
      totalMetrics,
      placementPerformance,
      topAdvertisers,
      timeSeries,
      insights
    };
  }

  // Calculate metrics for a specific ad
  private async calculateAdMetrics(adId: string, filters?: AnalyticsFilters): Promise<AnalyticsMetrics> {
    const whereClause = this.buildWhereClause(adId, filters);

    const [impressions, clicks, conversions, spend] = await Promise.all([
      this.prisma.adImpression.count({ where: whereClause }),
      this.prisma.adClick.count({ where: whereClause }),
      this.prisma.adClick.count({ 
        where: { 
          ...whereClause,
          // Add conversion logic here - for now, using clicks as conversions
        }
      }),
      this.prisma.ad.findUnique({
        where: { id: adId },
        select: { spend: true }
      }).then(ad => ad?.spend || 0)
    ]);

    const ctr = impressions > 0 ? (clicks / impressions) * 100 : 0;
    const cpm = impressions > 0 ? (spend / impressions) * 1000 : 0;
    const cpc = clicks > 0 ? spend / clicks : 0;
    const cpa = conversions > 0 ? spend / conversions : 0;
    const reach = await this.calculateReach(adId, filters);
    const frequency = reach > 0 ? impressions / reach : 0;

    return {
      impressions,
      clicks,
      conversions,
      spend,
      ctr: Math.round(ctr * 100) / 100,
      cpm: Math.round(cpm * 100) / 100,
      cpc: Math.round(cpc * 100) / 100,
      cpa: Math.round(cpa * 100) / 100,
      reach,
      frequency: Math.round(frequency * 100) / 100
    };
  }

  // Calculate campaign metrics
  private async calculateCampaignMetrics(campaignId: string, filters?: AnalyticsFilters): Promise<AnalyticsMetrics> {
    const ads = await this.prisma.ad.findMany({
      where: { campaignId }
    });

    let totalMetrics: AnalyticsMetrics = {
      impressions: 0,
      clicks: 0,
      conversions: 0,
      spend: 0,
      ctr: 0,
      cpm: 0,
      cpc: 0,
      cpa: 0,
      reach: 0,
      frequency: 0
    };

    for (const ad of ads) {
      const adMetrics = await this.calculateAdMetrics(ad.id, filters);
      totalMetrics.impressions += adMetrics.impressions;
      totalMetrics.clicks += adMetrics.clicks;
      totalMetrics.conversions += adMetrics.conversions;
      totalMetrics.spend += adMetrics.spend;
      totalMetrics.reach += adMetrics.reach;
    }

    // Recalculate aggregated metrics
    totalMetrics.ctr = totalMetrics.impressions > 0 ? 
      (totalMetrics.clicks / totalMetrics.impressions) * 100 : 0;
    totalMetrics.cpm = totalMetrics.impressions > 0 ? 
      (totalMetrics.spend / totalMetrics.impressions) * 1000 : 0;
    totalMetrics.cpc = totalMetrics.clicks > 0 ? 
      totalMetrics.spend / totalMetrics.clicks : 0;
    totalMetrics.cpa = totalMetrics.conversions > 0 ? 
      totalMetrics.spend / totalMetrics.conversions : 0;
    totalMetrics.frequency = totalMetrics.reach > 0 ? 
      totalMetrics.impressions / totalMetrics.reach : 0;

    return {
      ...totalMetrics,
      ctr: Math.round(totalMetrics.ctr * 100) / 100,
      cpm: Math.round(totalMetrics.cpm * 100) / 100,
      cpc: Math.round(totalMetrics.cpc * 100) / 100,
      cpa: Math.round(totalMetrics.cpa * 100) / 100,
      frequency: Math.round(totalMetrics.frequency * 100) / 100
    };
  }

  // Calculate advertiser metrics
  private async calculateAdvertiserMetrics(advertiserId: string, filters?: AnalyticsFilters): Promise<AnalyticsMetrics> {
    const campaigns = await this.prisma.adCampaign.findMany({
      where: { advertiserId }
    });

    let totalMetrics: AnalyticsMetrics = {
      impressions: 0,
      clicks: 0,
      conversions: 0,
      spend: 0,
      ctr: 0,
      cpm: 0,
      cpc: 0,
      cpa: 0,
      reach: 0,
      frequency: 0
    };

    for (const campaign of campaigns) {
      const campaignMetrics = await this.calculateCampaignMetrics(campaign.id, filters);
      totalMetrics.impressions += campaignMetrics.impressions;
      totalMetrics.clicks += campaignMetrics.clicks;
      totalMetrics.conversions += campaignMetrics.conversions;
      totalMetrics.spend += campaignMetrics.spend;
      totalMetrics.reach += campaignMetrics.reach;
    }

    // Recalculate aggregated metrics
    totalMetrics.ctr = totalMetrics.impressions > 0 ? 
      (totalMetrics.clicks / totalMetrics.impressions) * 100 : 0;
    totalMetrics.cpm = totalMetrics.impressions > 0 ? 
      (totalMetrics.spend / totalMetrics.impressions) * 1000 : 0;
    totalMetrics.cpc = totalMetrics.clicks > 0 ? 
      totalMetrics.spend / totalMetrics.clicks : 0;
    totalMetrics.cpa = totalMetrics.conversions > 0 ? 
      totalMetrics.spend / totalMetrics.conversions : 0;
    totalMetrics.frequency = totalMetrics.reach > 0 ? 
      totalMetrics.impressions / totalMetrics.reach : 0;

    return {
      ...totalMetrics,
      ctr: Math.round(totalMetrics.ctr * 100) / 100,
      cpm: Math.round(totalMetrics.cpm * 100) / 100,
      cpc: Math.round(totalMetrics.cpc * 100) / 100,
      cpa: Math.round(totalMetrics.cpa * 100) / 100,
      frequency: Math.round(totalMetrics.frequency * 100) / 100
    };
  }

  // Calculate platform metrics
  private async calculatePlatformMetrics(filters?: AnalyticsFilters): Promise<AnalyticsMetrics> {
    const whereClause = this.buildPlatformWhereClause(filters);

    const [impressions, clicks, conversions, spend] = await Promise.all([
      this.prisma.adImpression.count({ where: whereClause }),
      this.prisma.adClick.count({ where: whereClause }),
      this.prisma.adClick.count({ where: whereClause }), // Using clicks as conversions for now
      this.prisma.ad.aggregate({
        where: filters?.startDate || filters?.endDate ? {
          createdAt: {
            gte: filters.startDate,
            lte: filters.endDate
          }
        } : {},
        _sum: { spend: true }
      }).then(result => result._sum.spend || 0)
    ]);

    const ctr = impressions > 0 ? (clicks / impressions) * 100 : 0;
    const cpm = impressions > 0 ? (spend / impressions) * 1000 : 0;
    const cpc = clicks > 0 ? spend / clicks : 0;
    const cpa = conversions > 0 ? spend / conversions : 0;
    const reach = await this.calculatePlatformReach(filters);
    const frequency = reach > 0 ? impressions / reach : 0;

    return {
      impressions,
      clicks,
      conversions,
      spend,
      ctr: Math.round(ctr * 100) / 100,
      cpm: Math.round(cpm * 100) / 100,
      cpc: Math.round(cpc * 100) / 100,
      cpa: Math.round(cpa * 100) / 100,
      reach,
      frequency: Math.round(frequency * 100) / 100
    };
  }

  // Get time series data for an ad
  private async getAdTimeSeries(adId: string, filters?: AnalyticsFilters): Promise<TimeSeriesData[]> {
    const startDate = filters?.startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const endDate = filters?.endDate || new Date();

    // Get daily aggregated data
    const impressions = await this.prisma.$queryRaw`
      SELECT 
        DATE(timestamp) as date,
        COUNT(*) as impressions
      FROM ad_impressions 
      WHERE ad_id = ${adId}
        AND timestamp >= ${startDate}
        AND timestamp <= ${endDate}
      GROUP BY DATE(timestamp)
      ORDER BY date
    `;

    const clicks = await this.prisma.$queryRaw`
      SELECT 
        DATE(timestamp) as date,
        COUNT(*) as clicks
      FROM ad_clicks 
      WHERE ad_id = ${adId}
        AND timestamp >= ${startDate}
        AND timestamp <= ${endDate}
      GROUP BY DATE(timestamp)
      ORDER BY date
    `;

    // Combine and format the data
    const dateMap = new Map();
    
    (impressions as any[]).forEach((row: any) => {
      const date = row.date.toISOString().split('T')[0];
      dateMap.set(date, {
        date,
        impressions: parseInt(row.impressions),
        clicks: 0,
        conversions: 0,
        spend: 0,
        ctr: 0
      });
    });

    (clicks as any[]).forEach((row: any) => {
      const date = row.date.toISOString().split('T')[0];
      const existing = dateMap.get(date) || { date, impressions: 0, clicks: 0, conversions: 0, spend: 0, ctr: 0 };
      existing.clicks = parseInt(row.clicks);
      existing.conversions = parseInt(row.clicks); // Using clicks as conversions
      existing.ctr = existing.impressions > 0 ? (existing.clicks / existing.impressions) * 100 : 0;
      dateMap.set(date, existing);
    });

    return Array.from(dateMap.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  // Get campaign time series
  private async getCampaignTimeSeries(campaignId: string, filters?: AnalyticsFilters): Promise<TimeSeriesData[]> {
    const ads = await this.prisma.ad.findMany({
      where: { campaignId }
    });

    const allTimeSeries = await Promise.all(
      ads.map(ad => this.getAdTimeSeries(ad.id, filters))
    );

    // Aggregate time series data across all ads
    const aggregatedMap = new Map();
    
    allTimeSeries.forEach(series => {
      series.forEach(data => {
        const existing = aggregatedMap.get(data.date) || {
          date: data.date,
          impressions: 0,
          clicks: 0,
          conversions: 0,
          spend: 0,
          ctr: 0
        };
        
        existing.impressions += data.impressions;
        existing.clicks += data.clicks;
        existing.conversions += data.conversions;
        existing.spend += data.spend;
        
        aggregatedMap.set(data.date, existing);
      });
    });

    // Recalculate CTR for aggregated data
    aggregatedMap.forEach((data, date) => {
      data.ctr = data.impressions > 0 ? (data.clicks / data.impressions) * 100 : 0;
    });

    return Array.from(aggregatedMap.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  // Get advertiser time series
  private async getAdvertiserTimeSeries(advertiserId: string, filters?: AnalyticsFilters): Promise<TimeSeriesData[]> {
    const campaigns = await this.prisma.adCampaign.findMany({
      where: { advertiserId }
    });

    const allTimeSeries = await Promise.all(
      campaigns.map(campaign => this.getCampaignTimeSeries(campaign.id, filters))
    );

    // Aggregate time series data across all campaigns
    const aggregatedMap = new Map();
    
    allTimeSeries.forEach(series => {
      series.forEach(data => {
        const existing = aggregatedMap.get(data.date) || {
          date: data.date,
          impressions: 0,
          clicks: 0,
          conversions: 0,
          spend: 0,
          ctr: 0
        };
        
        existing.impressions += data.impressions;
        existing.clicks += data.clicks;
        existing.conversions += data.conversions;
        existing.spend += data.spend;
        
        aggregatedMap.set(data.date, existing);
      });
    });

    // Recalculate CTR for aggregated data
    aggregatedMap.forEach((data, date) => {
      data.ctr = data.impressions > 0 ? (data.clicks / data.impressions) * 100 : 0;
    });

    return Array.from(aggregatedMap.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  // Get platform time series
  private async getPlatformTimeSeries(filters?: AnalyticsFilters): Promise<TimeSeriesData[]> {
    const startDate = filters?.startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const endDate = filters?.endDate || new Date();

    const impressions = await this.prisma.$queryRaw`
      SELECT 
        DATE(timestamp) as date,
        COUNT(*) as impressions
      FROM ad_impressions 
      WHERE timestamp >= ${startDate}
        AND timestamp <= ${endDate}
      GROUP BY DATE(timestamp)
      ORDER BY date
    `;

    const clicks = await this.prisma.$queryRaw`
      SELECT 
        DATE(timestamp) as date,
        COUNT(*) as clicks
      FROM ad_clicks 
      WHERE timestamp >= ${startDate}
        AND timestamp <= ${endDate}
      GROUP BY DATE(timestamp)
      ORDER BY date
    `;

    // Combine and format the data
    const dateMap = new Map();
    
    (impressions as any[]).forEach((row: any) => {
      const date = row.date.toISOString().split('T')[0];
      dateMap.set(date, {
        date,
        impressions: parseInt(row.impressions),
        clicks: 0,
        conversions: 0,
        spend: 0,
        ctr: 0
      });
    });

    (clicks as any[]).forEach((row: any) => {
      const date = row.date.toISOString().split('T')[0];
      const existing = dateMap.get(date) || { date, impressions: 0, clicks: 0, conversions: 0, spend: 0, ctr: 0 };
      existing.clicks = parseInt(row.clicks);
      existing.conversions = parseInt(row.clicks);
      existing.ctr = existing.impressions > 0 ? (existing.clicks / existing.impressions) * 100 : 0;
      dateMap.set(date, existing);
    });

    return Array.from(dateMap.values()).sort((a, b) => a.date.localeCompare(b.date));
  }

  // Get ad demographics
  private async getAdDemographics(adId: string, filters?: AnalyticsFilters): Promise<any> {
    // This would typically involve more complex demographic analysis
    // For now, returning mock data structure
    return {
      ageGroups: {
        '18-24': 15,
        '25-34': 35,
        '35-44': 30,
        '45-54': 15,
        '55+': 5
      },
      genders: {
        'male': 60,
        'female': 40
      },
      locations: {
        'US': 80,
        'CA': 10,
        'UK': 5,
        'Other': 5
      },
      devices: {
        'desktop': 40,
        'mobile': 50,
        'tablet': 10
      }
    };
  }

  // Get ad performance insights
  private async getAdPerformance(adId: string, filters?: AnalyticsFilters): Promise<any> {
    // Mock performance data - in real implementation, this would analyze actual data
    return {
      bestPerformingHour: 14, // 2 PM
      bestPerformingDay: 'Tuesday',
      topReferrers: [
        { referrer: 'google.com', count: 45 },
        { referrer: 'facebook.com', count: 30 },
        { referrer: 'direct', count: 25 }
      ],
      topKeywords: [
        { keyword: 'real estate', count: 20 },
        { keyword: 'property', count: 15 },
        { keyword: 'home', count: 10 }
      ]
    };
  }

  // Generate campaign insights
  private async generateCampaignInsights(campaignId: string, metrics: AnalyticsMetrics, ads: AdAnalytics[]): Promise<any> {
    const topAd = ads.reduce((best, current) => 
      current.metrics.ctr > best.metrics.ctr ? current : best
    );
    
    const worstAd = ads.reduce((worst, current) => 
      current.metrics.ctr < worst.metrics.ctr ? current : worst
    );

    const recommendations = [];
    if (metrics.ctr < 2) recommendations.push('Consider improving ad creative to increase click-through rate');
    if (metrics.cpm > 50) recommendations.push('Optimize targeting to reduce cost per mille');
    if (metrics.frequency > 3) recommendations.push('Reduce ad frequency to avoid ad fatigue');

    return {
      topPerformingAd: topAd.title,
      worstPerformingAd: worstAd.title,
      recommendedOptimizations: recommendations,
      budgetUtilization: 85, // Mock data
      roi: 250 // Mock ROI percentage
    };
  }

  // Generate advertiser insights
  private async generateAdvertiserInsights(advertiserId: string, metrics: AnalyticsMetrics, campaigns: CampaignAnalytics[]): Promise<any> {
    const topPlacement = campaigns.reduce((best, campaign) => {
      const campaignTopPlacement = campaign.ads.reduce((bestAd, ad) => 
        ad.metrics.ctr > bestAd.metrics.ctr ? ad : bestAd
      );
      return campaignTopPlacement.metrics.ctr > best.metrics.ctr ? campaignTopPlacement : best;
    }, campaigns[0]?.ads[0] || { placement: 'HOMEPAGE_HERO' as AdPlacement, metrics: { ctr: 0 } });

    return {
      totalSpend: metrics.spend,
      averageROI: 200, // Mock data
      topPerformingPlacement: topPlacement.placement,
      recommendedBudget: metrics.spend * 1.2, // 20% increase
      growthTrend: 'increasing' as const
    };
  }

  // Generate platform insights
  private async generatePlatformInsights(metrics: AnalyticsMetrics, placementPerformance: any[]): Promise<any> {
    const topPlacement = placementPerformance.reduce((best, current) => 
      current.metrics.ctr > best.metrics.ctr ? current : best
    );

    return {
      totalRevenue: metrics.spend,
      averageCTR: metrics.ctr,
      topPerformingPlacement: topPlacement.placement,
      growthRate: 15 // Mock growth rate percentage
    };
  }

  // Helper methods
  private buildWhereClause(adId: string, filters?: AnalyticsFilters): any {
    const where: any = { adId };
    
    if (filters?.startDate || filters?.endDate) {
      where.timestamp = {};
      if (filters.startDate) where.timestamp.gte = filters.startDate;
      if (filters.endDate) where.timestamp.lte = filters.endDate;
    }

    return where;
  }

  private buildPlatformWhereClause(filters?: AnalyticsFilters): any {
    const where: any = {};
    
    if (filters?.startDate || filters?.endDate) {
      where.timestamp = {};
      if (filters.startDate) where.timestamp.gte = filters.startDate;
      if (filters.endDate) where.timestamp.lte = filters.endDate;
    }

    return where;
  }

  private async calculateReach(adId: string, filters?: AnalyticsFilters): Promise<number> {
    // Calculate unique users who saw the ad
    const uniqueUsers = await this.prisma.adImpression.groupBy({
      by: ['userId'],
      where: {
        adId,
        userId: { not: null },
        ...(filters?.startDate || filters?.endDate ? {
          timestamp: {
            gte: filters.startDate,
            lte: filters.endDate
          }
        } : {})
      }
    });

    return uniqueUsers.length;
  }

  private async calculatePlatformReach(filters?: AnalyticsFilters): Promise<number> {
    const uniqueUsers = await this.prisma.adImpression.groupBy({
      by: ['userId'],
      where: {
        userId: { not: null },
        ...(filters?.startDate || filters?.endDate ? {
          timestamp: {
            gte: filters.startDate,
            lte: filters.endDate
          }
        } : {})
      }
    });

    return uniqueUsers.length;
  }

  private async getPlacementPerformance(filters?: AnalyticsFilters): Promise<Array<{ placement: AdPlacement; metrics: AnalyticsMetrics }>> {
    const placements = Object.values(AdPlacement);
    const results = [];

    for (const placement of placements) {
      const ads = await this.prisma.ad.findMany({
        where: { placement }
      });

      let metrics: AnalyticsMetrics = {
        impressions: 0,
        clicks: 0,
        conversions: 0,
        spend: 0,
        ctr: 0,
        cpm: 0,
        cpc: 0,
        cpa: 0,
        reach: 0,
        frequency: 0
      };

      for (const ad of ads) {
        const adMetrics = await this.calculateAdMetrics(ad.id, filters);
        metrics.impressions += adMetrics.impressions;
        metrics.clicks += adMetrics.clicks;
        metrics.conversions += adMetrics.conversions;
        metrics.spend += adMetrics.spend;
        metrics.reach += adMetrics.reach;
      }

      // Recalculate aggregated metrics
      metrics.ctr = metrics.impressions > 0 ? (metrics.clicks / metrics.impressions) * 100 : 0;
      metrics.cpm = metrics.impressions > 0 ? (metrics.spend / metrics.impressions) * 1000 : 0;
      metrics.cpc = metrics.clicks > 0 ? metrics.spend / metrics.clicks : 0;
      metrics.cpa = metrics.conversions > 0 ? metrics.spend / metrics.conversions : 0;
      metrics.frequency = metrics.reach > 0 ? metrics.impressions / metrics.reach : 0;

      results.push({
        placement,
        metrics: {
          ...metrics,
          ctr: Math.round(metrics.ctr * 100) / 100,
          cpm: Math.round(metrics.cpm * 100) / 100,
          cpc: Math.round(metrics.cpc * 100) / 100,
          cpa: Math.round(metrics.cpa * 100) / 100,
          frequency: Math.round(metrics.frequency * 100) / 100
        }
      });
    }

    return results;
  }

  private async getTopAdvertisers(filters?: AnalyticsFilters): Promise<Array<{ advertiserId: string; companyName: string; spend: number }>> {
    const advertisers = await this.prisma.advertiser.findMany({
      include: {
        campaigns: {
          include: {
            ads: true
          }
        }
      }
    });

    const results = await Promise.all(
      advertisers.map(async (advertiser) => {
        const metrics = await this.calculateAdvertiserMetrics(advertiser.id, filters);
        return {
          advertiserId: advertiser.id,
          companyName: advertiser.companyName,
          spend: metrics.spend
        };
      })
    );

    return results.sort((a, b) => b.spend - a.spend).slice(0, 10);
  }
}
