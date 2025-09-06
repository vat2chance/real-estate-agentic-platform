'use client';

import { useState, useEffect } from 'react';
import { Ad, AdPlacement as AdPlacementType } from '../../types/advertising';
import AdBanner from './AdBanner';
import NativeAd from './NativeAd';
import FloatingAd from './FloatingAd';

interface AdPlacementProps {
  placement: AdPlacementType;
  className?: string;
  onAdClick?: (ad: Ad) => void;
}

// Mock ads for demonstration
const mockAds: Record<AdPlacementType, Ad[]> = {
  [AdPlacementType.HOMEPAGE_HERO]: [
    {
      id: 'hero-1',
      title: 'Find Your Dream Home Today',
      description: 'Premium real estate services with expert agents',
      imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=400&fit=crop',
      targetUrl: 'https://example.com',
      advertiser: {
        name: 'Dream Homes Realty',
        contactEmail: 'contact@dreamhomes.com'
      },
      placement: AdPlacementType.HOMEPAGE_HERO,
      type: 'banner' as any,
      status: 'active' as any,
      pricing: { model: 'fixed' as any, amount: 1500, currency: 'USD' },
      targeting: {},
      metrics: { impressions: 0, clicks: 0, conversions: 0, ctr: 0, cpm: 0, cpc: 0, cpa: 0, spend: 0, reach: 0, frequency: 0 },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  [AdPlacementType.HOMEPAGE_SIDEBAR]: [
    {
      id: 'sidebar-1',
      title: 'Luxury Properties Available',
      description: 'Exclusive listings in prime locations',
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=300&h=250&fit=crop',
      targetUrl: 'https://example.com/luxury',
      advertiser: {
        name: 'Elite Properties',
        contactEmail: 'info@eliteproperties.com'
      },
      placement: AdPlacementType.HOMEPAGE_SIDEBAR,
      type: 'display' as any,
      status: 'active' as any,
      pricing: { model: 'cpm' as any, amount: 800, currency: 'USD' },
      targeting: {},
      metrics: { impressions: 0, clicks: 0, conversions: 0, ctr: 0, cpm: 0, cpc: 0, cpa: 0, spend: 0, reach: 0, frequency: 0 },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  [AdPlacementType.HOMEPAGE_FEED]: [
    {
      id: 'feed-1',
      title: 'New Development Launch',
      description: 'Modern condos in downtown with amazing amenities',
      imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=300&fit=crop',
      targetUrl: 'https://example.com/development',
      advertiser: {
        name: 'Urban Developments',
        contactEmail: 'sales@urbandev.com'
      },
      placement: AdPlacementType.HOMEPAGE_FEED,
      type: 'native' as any,
      status: 'active' as any,
      pricing: { model: 'cpc' as any, amount: 1200, currency: 'USD' },
      targeting: {},
      metrics: { impressions: 0, clicks: 0, conversions: 0, ctr: 0, cpm: 0, cpc: 0, cpa: 0, spend: 0, reach: 0, frequency: 0 },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  [AdPlacementType.MOBILE_BANNER]: [
    {
      id: 'mobile-1',
      title: 'Download Our App',
      description: 'Get instant property alerts',
      imageUrl: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=320&h=50&fit=crop',
      targetUrl: 'https://example.com/app',
      advertiser: {
        name: 'Reel Estate',
        contactEmail: 'support@reelestate.com'
      },
      placement: AdPlacementType.MOBILE_BANNER,
      type: 'banner' as any,
      status: 'active' as any,
      pricing: { model: 'fixed' as any, amount: 400, currency: 'USD' },
      targeting: {},
      metrics: { impressions: 0, clicks: 0, conversions: 0, ctr: 0, cpm: 0, cpc: 0, cpa: 0, spend: 0, reach: 0, frequency: 0 },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  [AdPlacementType.HOMEPAGE_BOTTOM]: [
    {
      id: 'bottom-1',
      title: 'Real Estate Investment Opportunities',
      description: 'Build your portfolio with our expert guidance',
      imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=200&fit=crop',
      targetUrl: 'https://example.com/investment',
      advertiser: {
        name: 'Investment Properties Co',
        contactEmail: 'invest@properties.com'
      },
      placement: AdPlacementType.HOMEPAGE_BOTTOM,
      type: 'banner' as any,
      status: 'active' as any,
      pricing: { model: 'fixed' as any, amount: 600, currency: 'USD' },
      targeting: {},
      metrics: { impressions: 0, clicks: 0, conversions: 0, ctr: 0, cpm: 0, cpc: 0, cpa: 0, spend: 0, reach: 0, frequency: 0 },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  ],
  // Add empty arrays for other placements
  [AdPlacementType.PROPERTY_DETAIL]: [],
  [AdPlacementType.PROPERTY_LISTING]: [],
  [AdPlacementType.PROPERTY_SEARCH]: [],
  [AdPlacementType.AGENT_PROFILE]: [],
  [AdPlacementType.AGENT_LISTING]: [],
  [AdPlacementType.NEWS_ARTICLE]: [],
  [AdPlacementType.NEWS_LISTING]: [],
  [AdPlacementType.MOBILE_INTERSTITIAL]: [],
  [AdPlacementType.VIDEO_PRE_ROLL]: [],
  [AdPlacementType.VIDEO_MID_ROLL]: [],
  [AdPlacementType.VIDEO_POST_ROLL]: [],
  [AdPlacementType.EMAIL_HEADER]: [],
  [AdPlacementType.EMAIL_FOOTER]: [],
  [AdPlacementType.EMAIL_SIDEBAR]: []
};

export default function AdPlacement({ placement, className = '', onAdClick }: AdPlacementProps) {
  const [currentAd, setCurrentAd] = useState<Ad | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const ads = mockAds[placement];
    if (ads.length > 0) {
      // Randomly select an ad for this placement
      const randomAd = ads[Math.floor(Math.random() * ads.length)];
      setCurrentAd(randomAd);
    }
  }, [placement]);

  const handleAdClick = (ad: Ad) => {
    if (onAdClick) {
      onAdClick(ad);
    }
    // Track the click
    console.log('Ad clicked:', ad.id, 'placement:', placement);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!currentAd || !isVisible) {
    return null;
  }

  // Render different ad types based on placement
  if (placement === AdPlacementType.HOMEPAGE_FEED) {
    return (
      <div className={className}>
        <NativeAd 
          ad={currentAd} 
          onAdClick={handleAdClick}
        />
      </div>
    );
  }

  if (placement === AdPlacementType.MOBILE_BANNER) {
    return (
      <div className={`${className} md:hidden`}>
        <AdBanner 
          ad={currentAd} 
          size="small"
          onAdClick={handleAdClick}
        />
      </div>
    );
  }

  if (placement === AdPlacementType.HOMEPAGE_HERO) {
    return (
      <div className={className}>
        <AdBanner 
          ad={currentAd} 
          size="large"
          onAdClick={handleAdClick}
        />
      </div>
    );
  }

  // Default banner for other placements
  return (
    <div className={className}>
      <AdBanner 
        ad={currentAd} 
        size="medium"
        showCloseButton={placement === AdPlacementType.HOMEPAGE_SIDEBAR}
        onClose={handleClose}
        onAdClick={handleAdClick}
      />
    </div>
  );
}
