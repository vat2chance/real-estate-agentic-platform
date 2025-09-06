'use client';

import { useState, useEffect } from 'react';
import { 
  CalculatorIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  EyeIcon,
  CursorArrowRaysIcon,
  ArrowTrendingUpIcon,
  ClockIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { AdPlacement, AdType, PricingModel } from '../../types/advertising';
import { adPlacements, getAdPlacement } from '../../data/adPlacements';

interface PricingCalculatorProps {
  placement: AdPlacement;
  type: AdType;
  pricingModel: PricingModel;
  duration: number;
  targeting?: any;
  onPricingChange?: (pricing: any) => void;
}

interface PricingData {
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

export default function PricingCalculator({
  placement,
  type,
  pricingModel,
  duration,
  targeting,
  onPricingChange
}: PricingCalculatorProps) {
  const [pricing, setPricing] = useState<PricingData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const placementInfo = getAdPlacement(placement);

  useEffect(() => {
    calculatePricing();
  }, [placement, type, pricingModel, duration, targeting]);

  const calculatePricing = async () => {
    setLoading(true);
    setError(null);

    try {
      // Mock pricing calculation (in real app, this would call the backend)
      const mockPricing = calculateMockPricing();
      setPricing(mockPricing);
      
      if (onPricingChange) {
        onPricingChange(mockPricing);
      }
    } catch (err) {
      setError('Failed to calculate pricing');
    } finally {
      setLoading(false);
    }
  };

  const calculateMockPricing = (): PricingData => {
    if (!placementInfo) {
      throw new Error('Invalid placement');
    }

    // Base pricing from placement info
    const basePrice = placementInfo.pricing.min + 
      (placementInfo.pricing.max - placementInfo.pricing.min) * 0.6; // Use 60% of range as base

    // Mock multipliers
    const demandMultiplier = 0.8 + Math.random() * 0.4; // 0.8 to 1.2
    const seasonMultiplier = 0.9 + Math.random() * 0.2; // 0.9 to 1.1
    const qualityMultiplier = 1.0; // Default
    const targetingMultiplier = targeting ? 1.1 : 1.0;

    const finalPrice = basePrice * demandMultiplier * seasonMultiplier * qualityMultiplier * targetingMultiplier;

    // Calculate estimated metrics
    const estimatedReach = {
      daily: placementInfo.estimatedReach.daily,
      total: placementInfo.estimatedReach.daily * duration
    };

    const estimatedCTR = getEstimatedCTR(placement, type);
    const estimatedClicks = Math.round(estimatedReach.total * estimatedCTR / 100);

    return {
      basePrice: Math.round(basePrice * 100) / 100,
      finalPrice: Math.round(finalPrice * 100) / 100,
      pricingBreakdown: {
        basePrice: Math.round(basePrice * 100) / 100,
        demandMultiplier: Math.round(demandMultiplier * 100) / 100,
        seasonMultiplier: Math.round(seasonMultiplier * 100) / 100,
        qualityMultiplier: Math.round(qualityMultiplier * 100) / 100,
        targetingMultiplier: Math.round(targetingMultiplier * 100) / 100
      },
      estimatedReach,
      estimatedClicks,
      estimatedCTR,
      currency: 'USD'
    };
  };

  const getEstimatedCTR = (placement: AdPlacement, type: AdType): number => {
    const ctrData = {
      [AdPlacement.HOMEPAGE_HERO]: { BANNER: 2.5, DISPLAY: 2.0, NATIVE: 3.0, VIDEO: 1.5 },
      [AdPlacement.HOMEPAGE_SIDEBAR]: { BANNER: 1.8, DISPLAY: 1.5, NATIVE: 2.2, VIDEO: 1.2 },
      [AdPlacement.HOMEPAGE_FEED]: { BANNER: 2.2, DISPLAY: 1.8, NATIVE: 2.8, VIDEO: 1.4 },
      [AdPlacement.PROPERTY_DETAIL]: { BANNER: 2.0, DISPLAY: 1.6, NATIVE: 2.5, VIDEO: 1.3 },
      [AdPlacement.MOBILE_BANNER]: { BANNER: 1.5, DISPLAY: 1.2, NATIVE: 1.8, VIDEO: 1.0 }
    };

    const placementData = ctrData[placement] || { BANNER: 1.5, DISPLAY: 1.2, NATIVE: 1.8, VIDEO: 1.0 };
    return placementData[type] || 1.5;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
            <div className="h-3 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center">
          <div className="text-red-600 text-sm">{error}</div>
        </div>
      </div>
    );
  }

  if (!pricing) {
    return null;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <CalculatorIcon className="h-5 w-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-900">Pricing Calculator</h3>
      </div>

      {/* Main Pricing Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <CurrencyDollarIcon className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Total Cost</span>
          </div>
          <div className="text-2xl font-bold text-blue-900">
            {formatPrice(pricing.finalPrice)}
          </div>
          <div className="text-sm text-blue-700">
            {pricingModel === PricingModel.CPM && 'Cost per 1,000 impressions'}
            {pricingModel === PricingModel.CPC && 'Cost per click'}
            {pricingModel === PricingModel.CPA && 'Cost per acquisition'}
            {pricingModel === PricingModel.FIXED && 'Fixed price'}
            {pricingModel === PricingModel.DAILY && 'Daily rate'}
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <EyeIcon className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-green-900">Estimated Reach</span>
          </div>
          <div className="text-2xl font-bold text-green-900">
            {formatNumber(pricing.estimatedReach.total)}
          </div>
          <div className="text-sm text-green-700">
            {formatNumber(pricing.estimatedReach.daily)} daily
          </div>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <CursorArrowRaysIcon className="h-5 w-5 text-purple-600" />
            <span className="text-sm font-medium text-purple-900">Estimated Clicks</span>
          </div>
          <div className="text-2xl font-bold text-purple-900">
            {formatNumber(pricing.estimatedClicks)}
          </div>
          <div className="text-sm text-purple-700">
            {pricing.estimatedCTR.toFixed(1)}% CTR
          </div>
        </div>
      </div>

      {/* Pricing Breakdown */}
      <div className="border-t border-gray-200 pt-6">
        <h4 className="text-md font-semibold text-gray-900 mb-4">Pricing Breakdown</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Base Price</span>
              <span className="text-sm font-medium">{formatPrice(pricing.pricingBreakdown.basePrice)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Demand Multiplier</span>
              <span className="text-sm font-medium">{pricing.pricingBreakdown.demandMultiplier}x</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Season Multiplier</span>
              <span className="text-sm font-medium">{pricing.pricingBreakdown.seasonMultiplier}x</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Quality Multiplier</span>
              <span className="text-sm font-medium">{pricing.pricingBreakdown.qualityMultiplier}x</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Targeting Multiplier</span>
              <span className="text-sm font-medium">{pricing.pricingBreakdown.targetingMultiplier}x</span>
            </div>
            <div className="flex justify-between items-center border-t border-gray-200 pt-2">
              <span className="text-sm font-semibold text-gray-900">Final Price</span>
              <span className="text-sm font-bold text-gray-900">{formatPrice(pricing.finalPrice)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="border-t border-gray-200 pt-6 mt-6">
        <h4 className="text-md font-semibold text-gray-900 mb-4">Performance Metrics</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <ArrowTrendingUpIcon className="h-5 w-5 text-gray-400" />
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {formatNumber(pricing.estimatedReach.daily)}
            </div>
            <div className="text-xs text-gray-500">Daily Impressions</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <CursorArrowRaysIcon className="h-5 w-5 text-gray-400" />
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {pricing.estimatedCTR.toFixed(1)}%
            </div>
            <div className="text-xs text-gray-500">Click-Through Rate</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <ChartBarIcon className="h-5 w-5 text-gray-400" />
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {formatNumber(pricing.estimatedClicks)}
            </div>
            <div className="text-xs text-gray-500">Estimated Clicks</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <ClockIcon className="h-5 w-5 text-gray-400" />
            </div>
            <div className="text-lg font-semibold text-gray-900">
              {duration}
            </div>
            <div className="text-xs text-gray-500">Campaign Days</div>
          </div>
        </div>
      </div>

      {/* Placement Info */}
      {placementInfo && (
        <div className="border-t border-gray-200 pt-6 mt-6">
          <h4 className="text-md font-semibold text-gray-900 mb-4">Placement Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Placement:</span>
              <p className="text-gray-600">{placementInfo.name}</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Dimensions:</span>
              <p className="text-gray-600">{placementInfo.dimensions.width}×{placementInfo.dimensions.height}px</p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Price Range:</span>
              <p className="text-gray-600">
                {formatPrice(placementInfo.pricing.min)} - {formatPrice(placementInfo.pricing.max)}
              </p>
            </div>
            <div>
              <span className="font-medium text-gray-700">Features:</span>
              <p className="text-gray-600">{placementInfo.features.join(', ')}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
