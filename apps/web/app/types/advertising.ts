export interface Ad {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  targetUrl: string;
  advertiser: {
    name: string;
    logo?: string;
    contactEmail: string;
  };
  placement: AdPlacement;
  type: AdType;
  status: AdStatus;
  pricing: AdPricing;
  targeting: AdTargeting;
  metrics: AdMetrics;
  createdAt: string;
  updatedAt: string;
  startDate: string;
  endDate: string;
}

export enum AdPlacement {
  // Homepage placements
  HOMEPAGE_HERO = 'homepage_hero',
  HOMEPAGE_SIDEBAR = 'homepage_sidebar',
  HOMEPAGE_FEED = 'homepage_feed',
  HOMEPAGE_BOTTOM = 'homepage_bottom',
  
  // Property pages
  PROPERTY_DETAIL = 'property_detail',
  PROPERTY_LISTING = 'property_listing',
  PROPERTY_SEARCH = 'property_search',
  
  // Agent pages
  AGENT_PROFILE = 'agent_profile',
  AGENT_LISTING = 'agent_listing',
  
  // News pages
  NEWS_ARTICLE = 'news_article',
  NEWS_LISTING = 'news_listing',
  
  // Mobile placements
  MOBILE_BANNER = 'mobile_banner',
  MOBILE_INTERSTITIAL = 'mobile_interstitial',
  
  // Video placements
  VIDEO_PRE_ROLL = 'video_pre_roll',
  VIDEO_MID_ROLL = 'video_mid_roll',
  VIDEO_POST_ROLL = 'video_post_roll',
  
  // Email placements
  EMAIL_HEADER = 'email_header',
  EMAIL_FOOTER = 'email_footer',
  EMAIL_SIDEBAR = 'email_sidebar',
}

export enum AdType {
  BANNER = 'banner',
  DISPLAY = 'display',
  VIDEO = 'video',
  SPONSORED_CONTENT = 'sponsored_content',
  NATIVE = 'native',
  POPUP = 'popup',
  INTERSTITIAL = 'interstitial',
  FLOATING = 'floating',
}

export enum AdStatus {
  DRAFT = 'draft',
  PENDING_APPROVAL = 'pending_approval',
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  REJECTED = 'rejected',
  EXPIRED = 'expired',
}

export interface AdPricing {
  model: PricingModel;
  amount: number;
  currency: string;
  cpm?: number; // Cost per mille (1000 impressions)
  cpc?: number; // Cost per click
  cpa?: number; // Cost per acquisition
  dailyBudget?: number;
  totalBudget?: number;
}

export enum PricingModel {
  CPM = 'cpm', // Cost per mille
  CPC = 'cpc', // Cost per click
  CPA = 'cpa', // Cost per acquisition
  FIXED = 'fixed', // Fixed price
  DAILY = 'daily', // Daily rate
}

export interface AdTargeting {
  demographics?: {
    ageRange?: [number, number];
    gender?: 'male' | 'female' | 'all';
    income?: string[];
    location?: string[];
  };
  interests?: string[];
  behaviors?: string[];
  devices?: ('desktop' | 'mobile' | 'tablet')[];
  locations?: {
    countries?: string[];
    states?: string[];
    cities?: string[];
    zipCodes?: string[];
  };
  customAudience?: string[];
}

export interface AdMetrics {
  impressions: number;
  clicks: number;
  conversions: number;
  ctr: number; // Click-through rate
  cpm: number; // Cost per mille
  cpc: number; // Cost per click
  cpa: number; // Cost per acquisition
  spend: number;
  reach: number;
  frequency: number;
}

export interface AdCampaign {
  id: string;
  name: string;
  description: string;
  advertiserId: string;
  ads: Ad[];
  budget: {
    total: number;
    daily: number;
    spent: number;
  };
  status: AdStatus;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Advertiser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  website?: string;
  logo?: string;
  description?: string;
  industry: string;
  contactPerson: {
    name: string;
    email: string;
    phone?: string;
  };
  billing: {
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    taxId?: string;
  };
  paymentMethod: {
    type: 'credit_card' | 'bank_transfer' | 'paypal';
    last4?: string;
    expiryMonth?: number;
    expiryYear?: number;
  };
  status: 'active' | 'suspended' | 'pending';
  createdAt: string;
  updatedAt: string;
}

export interface AdPurchaseRequest {
  placement: AdPlacement;
  type: AdType;
  title: string;
  description: string;
  imageUrl: string;
  targetUrl: string;
  advertiser: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
  };
  budget: {
    total: number;
    daily?: number;
  };
  duration: {
    startDate: string;
    endDate: string;
  };
  targeting?: AdTargeting;
  pricingModel: PricingModel;
}

export interface AdPlacementInfo {
  placement: AdPlacement;
  name: string;
  description: string;
  dimensions: {
    width: number;
    height: number;
  };
  pricing: {
    min: number;
    max: number;
    currency: string;
  };
  estimatedReach: {
    daily: number;
    monthly: number;
  };
  features: string[];
  restrictions: string[];
}
