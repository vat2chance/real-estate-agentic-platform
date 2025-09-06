import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/database/prisma.service';
import { 
  AdPlacement, 
  AdType, 
  PricingModel, 
  AdStatus,
  AdvertiserStatus,
  AdCampaignStatus 
} from '@prisma/client';

export interface AdPricingRequest {
  placement: AdPlacement;
  type: AdType;
  pricingModel: PricingModel;
  duration: number; // days
  targeting?: {
    demographics?: any;
    interests?: any;
    locations?: any;
    devices?: string[];
  };
}

export interface AdPricingResponse {
  basePrice: number;
  finalPrice: number;
  pricingBreakdown: {
    basePrice: number;
    demandMultiplier: number;
    seasonMultiplier: number;
    qualityMultiplier: number;
    targetingMultiplier: number;
  };
  estimatedReach: {
    daily: number;
    total: number;
  };
  estimatedClicks: number;
  estimatedCTR: number;
  currency: string;
}

export interface AdPurchaseRequest {
  advertiserId: string;
  campaignName: string;
  campaignDescription?: string;
  ads: {
    title: string;
    description: string;
    imageUrl: string;
    targetUrl: string;
    placement: AdPlacement;
    type: AdType;
    pricingModel: PricingModel;
    startDate: Date;
    endDate: Date;
  }[];
  totalBudget: number;
  dailyBudget?: number;
  targeting?: any;
}

@Injectable()
export class AdvertisingService {
  constructor(private prisma: PrismaService) {}

  // Get pricing for a specific ad placement and type
  async getAdPricing(request: AdPricingRequest): Promise<AdPricingResponse> {
    const { placement, type, pricingModel, duration, targeting } = request;

    // Get base pricing from database
    const basePricing = await this.prisma.adPricing.findUnique({
      where: {
        placement_type: {
          placement,
          type
        }
      }
    });

    if (!basePricing) {
      throw new Error(`No pricing found for placement ${placement} and type ${type}`);
    }

    // Calculate dynamic pricing factors
    const demandMultiplier = await this.calculateDemandMultiplier(placement, type);
    const seasonMultiplier = this.calculateSeasonMultiplier();
    const qualityMultiplier = 1.0; // Default, can be enhanced based on ad quality
    const targetingMultiplier = this.calculateTargetingMultiplier(targeting);

    // Calculate final price
    const finalPrice = basePricing.basePrice * 
                      demandMultiplier * 
                      seasonMultiplier * 
                      qualityMultiplier * 
                      targetingMultiplier;

    // Get estimated reach based on placement
    const estimatedReach = this.getEstimatedReach(placement, duration);
    const estimatedCTR = this.getEstimatedCTR(placement, type);
    const estimatedClicks = Math.round(estimatedReach.total * estimatedCTR / 100);

    return {
      basePrice: basePricing.basePrice,
      finalPrice: Math.round(finalPrice * 100) / 100, // Round to 2 decimal places
      pricingBreakdown: {
        basePrice: basePricing.basePrice,
        demandMultiplier,
        seasonMultiplier,
        qualityMultiplier,
        targetingMultiplier
      },
      estimatedReach,
      estimatedClicks,
      estimatedCTR,
      currency: 'USD'
    };
  }

  // Calculate demand multiplier based on current ad inventory
  private async calculateDemandMultiplier(placement: AdPlacement, type: AdType): Promise<number> {
    // Get current active ads for this placement
    const activeAdsCount = await this.prisma.ad.count({
      where: {
        placement,
        type,
        status: AdStatus.ACTIVE,
        startDate: { lte: new Date() },
        endDate: { gte: new Date() }
      }
    });

    // Base demand calculation (can be enhanced with more sophisticated algorithms)
    const baseDemand = 10; // Base number of ads that can run simultaneously
    const demandRatio = activeAdsCount / baseDemand;
    
    // Multiplier ranges from 0.8 (low demand) to 1.5 (high demand)
    return Math.max(0.8, Math.min(1.5, 0.8 + (demandRatio * 0.7)));
  }

  // Calculate seasonal multiplier
  private calculateSeasonMultiplier(): number {
    const month = new Date().getMonth() + 1; // 1-12
    
    // Real estate is typically more active in spring/summer
    const seasonalFactors = {
      1: 0.9,  // January - low
      2: 0.9,  // February - low
      3: 1.1,  // March - increasing
      4: 1.2,  // April - high
      5: 1.3,  // May - peak
      6: 1.3,  // June - peak
      7: 1.2,  // July - high
      8: 1.1,  // August - decreasing
      9: 1.0,  // September - normal
      10: 0.9, // October - low
      11: 0.8, // November - low
      12: 0.8  // December - low
    };

    return seasonalFactors[month] || 1.0;
  }

  // Calculate targeting multiplier based on targeting specificity
  private calculateTargetingMultiplier(targeting?: any): number {
    if (!targeting) return 1.0;

    let multiplier = 1.0;
    
    // More specific targeting = higher price
    if (targeting.demographics) multiplier += 0.1;
    if (targeting.interests) multiplier += 0.1;
    if (targeting.locations) multiplier += 0.1;
    if (targeting.devices && targeting.devices.length > 0) multiplier += 0.05;

    return Math.min(1.5, multiplier); // Cap at 1.5x
  }

  // Get estimated reach based on placement
  private getEstimatedReach(placement: AdPlacement, duration: number): { daily: number; total: number } {
    const reachData = {
      [AdPlacement.HOMEPAGE_HERO]: { daily: 10000, multiplier: 1.0 },
      [AdPlacement.HOMEPAGE_SIDEBAR]: { daily: 8000, multiplier: 0.8 },
      [AdPlacement.HOMEPAGE_FEED]: { daily: 12000, multiplier: 1.2 },
      [AdPlacement.HOMEPAGE_BOTTOM]: { daily: 6000, multiplier: 0.6 },
      [AdPlacement.PROPERTY_DETAIL]: { daily: 5000, multiplier: 0.5 },
      [AdPlacement.PROPERTY_SEARCH]: { daily: 8000, multiplier: 0.8 },
      [AdPlacement.AGENT_PROFILE]: { daily: 3000, multiplier: 0.3 },
      [AdPlacement.AGENT_LISTING]: { daily: 4000, multiplier: 0.4 },
      [AdPlacement.NEWS_ARTICLE]: { daily: 4000, multiplier: 0.4 },
      [AdPlacement.MOBILE_BANNER]: { daily: 15000, multiplier: 1.5 },
      [AdPlacement.MOBILE_INTERSTITIAL]: { daily: 10000, multiplier: 1.0 },
      [AdPlacement.VIDEO_PRE_ROLL]: { daily: 5000, multiplier: 0.5 },
      [AdPlacement.VIDEO_MID_ROLL]: { daily: 3000, multiplier: 0.3 },
      [AdPlacement.EMAIL_HEADER]: { daily: 2000, multiplier: 0.2 },
      [AdPlacement.EMAIL_FOOTER]: { daily: 2000, multiplier: 0.2 }
    };

    const data = reachData[placement] || { daily: 5000, multiplier: 0.5 };
    const daily = Math.round(data.daily * data.multiplier);
    const total = daily * duration;

    return { daily, total };
  }

  // Get estimated CTR based on placement and type
  private getEstimatedCTR(placement: AdPlacement, type: AdType): number {
    const ctrData = {
      [AdPlacement.HOMEPAGE_HERO]: { BANNER: 2.5, DISPLAY: 2.0, NATIVE: 3.0, VIDEO: 1.5 },
      [AdPlacement.HOMEPAGE_SIDEBAR]: { BANNER: 1.8, DISPLAY: 1.5, NATIVE: 2.2, VIDEO: 1.2 },
      [AdPlacement.HOMEPAGE_FEED]: { BANNER: 2.2, DISPLAY: 1.8, NATIVE: 2.8, VIDEO: 1.4 },
      [AdPlacement.PROPERTY_DETAIL]: { BANNER: 2.0, DISPLAY: 1.6, NATIVE: 2.5, VIDEO: 1.3 },
      [AdPlacement.MOBILE_BANNER]: { BANNER: 1.5, DISPLAY: 1.2, NATIVE: 1.8, VIDEO: 1.0 }
    };

    const placementData = ctrData[placement] || { BANNER: 1.5, DISPLAY: 1.2, NATIVE: 1.8, VIDEO: 1.0 };
    return placementData[type] || 1.5;
  }

  // Purchase ad space
  async purchaseAdSpace(request: AdPurchaseRequest): Promise<{ campaignId: string; ads: any[] }> {
    const { advertiserId, campaignName, campaignDescription, ads, totalBudget, dailyBudget, targeting } = request;

    // Verify advertiser exists and is active
    const advertiser = await this.prisma.advertiser.findUnique({
      where: { id: advertiserId },
      include: { user: true }
    });

    if (!advertiser || advertiser.status !== AdvertiserStatus.ACTIVE) {
      throw new Error('Advertiser not found or not active');
    }

    // Create campaign
    const campaign = await this.prisma.adCampaign.create({
      data: {
        advertiserId,
        name: campaignName,
        description: campaignDescription,
        totalBudget,
        dailyBudget,
        startDate: new Date(Math.min(...ads.map(ad => new Date(ad.startDate).getTime()))),
        endDate: new Date(Math.max(...ads.map(ad => new Date(ad.endDate).getTime()))),
        status: AdCampaignStatus.PENDING_APPROVAL,
        targetDemographics: targeting?.demographics,
        targetInterests: targeting?.interests,
        targetLocations: targeting?.locations,
        targetDevices: targeting?.devices || []
      }
    });

    // Create ads
    const createdAds = [];
    for (const adData of ads) {
      // Get pricing for this ad
      const pricing = await this.getAdPricing({
        placement: adData.placement,
        type: adData.type,
        pricingModel: adData.pricingModel,
        duration: Math.ceil((new Date(adData.endDate).getTime() - new Date(adData.startDate).getTime()) / (1000 * 60 * 60 * 24)),
        targeting
      });

      const ad = await this.prisma.ad.create({
        data: {
          campaignId: campaign.id,
          title: adData.title,
          description: adData.description,
          imageUrl: adData.imageUrl,
          targetUrl: adData.targetUrl,
          placement: adData.placement,
          type: adData.type,
          status: AdStatus.PENDING_APPROVAL,
          pricingModel: adData.pricingModel,
          basePrice: pricing.basePrice,
          cpmPrice: adData.pricingModel === PricingModel.CPM ? pricing.finalPrice : null,
          cpcPrice: adData.pricingModel === PricingModel.CPC ? pricing.finalPrice : null,
          cpaPrice: adData.pricingModel === PricingModel.CPA ? pricing.finalPrice : null,
          startDate: new Date(adData.startDate),
          endDate: new Date(adData.endDate)
        }
      });

      createdAds.push(ad);
    }

    return { campaignId: campaign.id, ads: createdAds };
  }

  // Get all ad placements with pricing
  async getAdPlacements(): Promise<any[]> {
    const placements = await this.prisma.adPricing.findMany({
      where: { isActive: true },
      orderBy: [
        { placement: 'asc' },
        { type: 'asc' }
      ]
    });

    return placements.map(placement => ({
      ...placement,
      estimatedReach: this.getEstimatedReach(placement.placement, 30),
      estimatedCTR: this.getEstimatedCTR(placement.placement, placement.type)
    }));
  }

  // Track ad impression
  async trackImpression(adId: string, userId?: string, metadata?: any): Promise<void> {
    await this.prisma.adImpression.create({
      data: {
        adId,
        userId,
        ipAddress: metadata?.ipAddress,
        userAgent: metadata?.userAgent,
        referrer: metadata?.referrer,
        country: metadata?.country,
        state: metadata?.state,
        city: metadata?.city
      }
    });

    // Update ad impression count
    await this.prisma.ad.update({
      where: { id: adId },
      data: {
        impressions: { increment: 1 }
      }
    });
  }

  // Track ad click
  async trackClick(adId: string, userId?: string, metadata?: any): Promise<void> {
    await this.prisma.adClick.create({
      data: {
        adId,
        userId,
        ipAddress: metadata?.ipAddress,
        userAgent: metadata?.userAgent,
        referrer: metadata?.referrer,
        country: metadata?.country,
        state: metadata?.state,
        city: metadata?.city
      }
    });

    // Update ad click count
    await this.prisma.ad.update({
      where: { id: adId },
      data: {
        clicks: { increment: 1 }
      }
    });
  }

  // Get active ads for a specific placement
  async getActiveAds(placement: AdPlacement, limit: number = 10): Promise<any[]> {
    return this.prisma.ad.findMany({
      where: {
        placement,
        status: AdStatus.ACTIVE,
        startDate: { lte: new Date() },
        endDate: { gte: new Date() }
      },
      include: {
        campaign: {
          include: {
            advertiser: true
          }
        }
      },
      take: limit,
      orderBy: { createdAt: 'desc' }
    });
  }

  // Initialize default pricing data
  async initializePricingData(): Promise<void> {
    const defaultPricing = [
      // Homepage placements
      { placement: AdPlacement.HOMEPAGE_HERO, type: AdType.BANNER, basePrice: 1500, minPrice: 500, maxPrice: 3000, cpmPrice: 25 },
      { placement: AdPlacement.HOMEPAGE_HERO, type: AdType.DISPLAY, basePrice: 1200, minPrice: 400, maxPrice: 2500, cpmPrice: 20 },
      { placement: AdPlacement.HOMEPAGE_HERO, type: AdType.VIDEO, basePrice: 2000, minPrice: 800, maxPrice: 4000, cpmPrice: 35 },
      
      { placement: AdPlacement.HOMEPAGE_SIDEBAR, type: AdType.BANNER, basePrice: 800, minPrice: 200, maxPrice: 1500, cpmPrice: 15 },
      { placement: AdPlacement.HOMEPAGE_SIDEBAR, type: AdType.DISPLAY, basePrice: 600, minPrice: 150, maxPrice: 1200, cpmPrice: 12 },
      
      { placement: AdPlacement.HOMEPAGE_FEED, type: AdType.NATIVE, basePrice: 1200, minPrice: 300, maxPrice: 2000, cpmPrice: 18 },
      { placement: AdPlacement.HOMEPAGE_FEED, type: AdType.SPONSORED_CONTENT, basePrice: 1000, minPrice: 250, maxPrice: 1800, cpmPrice: 16 },
      
      { placement: AdPlacement.HOMEPAGE_BOTTOM, type: AdType.BANNER, basePrice: 600, minPrice: 150, maxPrice: 1000, cpmPrice: 10 },
      
      // Property pages
      { placement: AdPlacement.PROPERTY_DETAIL, type: AdType.BANNER, basePrice: 400, minPrice: 100, maxPrice: 800, cpmPrice: 8 },
      { placement: AdPlacement.PROPERTY_SEARCH, type: AdType.DISPLAY, basePrice: 800, minPrice: 200, maxPrice: 1200, cpmPrice: 14 },
      
      // Agent pages
      { placement: AdPlacement.AGENT_PROFILE, type: AdType.BANNER, basePrice: 300, minPrice: 80, maxPrice: 600, cpmPrice: 6 },
      { placement: AdPlacement.AGENT_LISTING, type: AdType.DISPLAY, basePrice: 600, minPrice: 150, maxPrice: 1000, cpmPrice: 12 },
      
      // News pages
      { placement: AdPlacement.NEWS_ARTICLE, type: AdType.BANNER, basePrice: 500, minPrice: 120, maxPrice: 900, cpmPrice: 10 },
      
      // Mobile placements
      { placement: AdPlacement.MOBILE_BANNER, type: AdType.BANNER, basePrice: 400, minPrice: 100, maxPrice: 800, cpmPrice: 8 },
      { placement: AdPlacement.MOBILE_INTERSTITIAL, type: AdType.INTERSTITIAL, basePrice: 800, minPrice: 200, maxPrice: 1200, cpmPrice: 15 },
      
      // Video placements
      { placement: AdPlacement.VIDEO_PRE_ROLL, type: AdType.VIDEO, basePrice: 300, minPrice: 100, maxPrice: 600, cpmPrice: 12 },
      { placement: AdPlacement.VIDEO_MID_ROLL, type: AdType.VIDEO, basePrice: 400, minPrice: 150, maxPrice: 800, cpmPrice: 16 },
      
      // Email placements
      { placement: AdPlacement.EMAIL_HEADER, type: AdType.BANNER, basePrice: 200, minPrice: 50, maxPrice: 400, cpmPrice: 5 },
      { placement: AdPlacement.EMAIL_FOOTER, type: AdType.BANNER, basePrice: 100, minPrice: 25, maxPrice: 200, cpmPrice: 3 }
    ];

    for (const pricing of defaultPricing) {
      await this.prisma.adPricing.upsert({
        where: {
          placement_type: {
            placement: pricing.placement,
            type: pricing.type
          }
        },
        update: pricing,
        create: pricing
      });
    }
  }
}
