'use client';

import { useState } from 'react';
import { 
  MegaphoneIcon,
  CheckCircleIcon,
  StarIcon,
  UsersIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  ClockIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  PlayIcon
} from '@heroicons/react/24/outline';
import { AdPlacement, AdType, PricingModel } from '../types/advertising';
import { adPlacements, getPlacementsByCategory } from '../data/adPlacements';
import AdPurchaseModal from '../components/advertising/AdPurchaseModal';
import PricingCalculator from '../components/advertising/PricingCalculator';
import { AdPurchaseRequest } from '../types/advertising';

export default function AdvertisePage() {
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedPlacement, setSelectedPlacement] = useState<AdPlacement | null>(null);
  const [selectedType, setSelectedType] = useState<AdType>(AdType.BANNER);
  const [selectedPricingModel, setSelectedPricingModel] = useState<PricingModel>(PricingModel.FIXED);
  const [duration, setDuration] = useState(30);
  const [targeting, setTargeting] = useState<any>(null);

  const handlePurchaseAd = (request: AdPurchaseRequest) => {
    console.log('Ad purchase request:', request);
    // In a real app, this would send the request to the backend
    setShowPurchaseModal(false);
    // Show success message
    alert('Ad purchase request submitted successfully! Our team will review and approve your ad within 24 hours.');
  };

  const stats = [
    { label: 'Monthly Active Users', value: '500K+', icon: UsersIcon },
    { label: 'Average CTR', value: '2.3%', icon: ChartBarIcon },
    { label: 'Starting Price', value: '$100', icon: CurrencyDollarIcon },
    { label: 'Approval Time', value: '< 24h', icon: ClockIcon }
  ];

  const benefits = [
    {
      title: 'High-Quality Traffic',
      description: 'Reach engaged real estate professionals and property seekers',
      icon: StarIcon
    },
    {
      title: 'Advanced Targeting',
      description: 'Target by location, demographics, interests, and behavior',
      icon: UsersIcon
    },
    {
      title: 'Real-Time Analytics',
      description: 'Track impressions, clicks, and conversions in real-time',
      icon: ChartBarIcon
    },
    {
      title: 'Flexible Pricing',
      description: 'Choose from CPM, CPC, CPA, or fixed pricing models',
      icon: CurrencyDollarIcon
    },
    {
      title: 'Quick Approval',
      description: 'Get your ads approved and running within 24 hours',
      icon: ClockIcon
    },
    {
      title: 'Secure Platform',
      description: 'Enterprise-grade security and fraud protection',
      icon: ShieldCheckIcon
    }
  ];

  const categories = [
    { name: 'Homepage', key: 'homepage', description: 'High-visibility placements on the main page' },
    { name: 'Property Pages', key: 'property', description: 'Target users actively browsing properties' },
    { name: 'Agent Pages', key: 'agent', description: 'Reach real estate professionals and agents' },
    { name: 'News & Content', key: 'news', description: 'Engage users reading real estate news' },
    { name: 'Mobile', key: 'mobile', description: 'Mobile-optimized ad placements' },
    { name: 'Video', key: 'video', description: 'Video ad placements for maximum engagement' },
    { name: 'Email', key: 'email', description: 'Email newsletter advertising opportunities' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <MegaphoneIcon className="h-16 w-16" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Advertise on Reel Estate
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Reach thousands of real estate professionals and property seekers with targeted advertising
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowPurchaseModal(true)}
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
              >
                <span>Start Advertising</span>
                <ArrowRightIcon className="h-5 w-5" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors flex items-center justify-center space-x-2">
                <PlayIcon className="h-5 w-5" />
                <span>Watch Demo</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <stat.icon className="h-8 w-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Advertise with Us?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join hundreds of successful advertisers who trust Reel Estate to reach their target audience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <benefit.icon className="h-8 w-8 text-blue-600 mr-3" />
                  <h3 className="text-lg font-semibold text-gray-900">{benefit.title}</h3>
                </div>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ad Placements Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Ad Placement</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Select from a variety of high-performing ad placements across our platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => {
              const placements = getPlacementsByCategory(category.key);
              return (
                <div key={category.key} className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="space-y-2">
                    {placements.slice(0, 3).map((placement) => (
                      <div key={placement.placement} className="flex items-center justify-between text-sm">
                        <span className="text-gray-700">{placement.name}</span>
                        <span className="text-blue-600 font-medium">
                          ${placement.pricing.min}-${placement.pricing.max}
                        </span>
                      </div>
                    ))}
                    {placements.length > 3 && (
                      <div className="text-sm text-gray-500">
                        +{placements.length - 3} more options
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      setSelectedPlacement(placements[0]?.placement || null);
                      setShowPurchaseModal(true);
                    }}
                    className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    View Options
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pricing Calculator Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Calculate Your Ad Cost</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get instant pricing estimates for your advertising campaign
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Placement</label>
                  <select
                    value={selectedPlacement || ''}
                    onChange={(e) => setSelectedPlacement(e.target.value as AdPlacement)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  >
                    <option value="">Select placement</option>
                    {adPlacements.map((placement) => (
                      <option key={placement.placement} value={placement.placement}>
                        {placement.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Ad Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value as AdType)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  >
                    {Object.values(AdType).map((type) => (
                      <option key={type} value={type}>
                        {type.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pricing Model</label>
                  <select
                    value={selectedPricingModel}
                    onChange={(e) => setSelectedPricingModel(e.target.value as PricingModel)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  >
                    {Object.values(PricingModel).map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration (days)</label>
                  <input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value) || 30)}
                    min="1"
                    max="365"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            {selectedPlacement && (
              <PricingCalculator
                placement={selectedPlacement}
                type={selectedType}
                pricingModel={selectedPricingModel}
                duration={duration}
                targeting={targeting}
              />
            )}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of successful advertisers and start reaching your target audience today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowPurchaseModal(true)}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Purchase Ad Space</span>
              <ArrowRightIcon className="h-5 w-5" />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors">
              Contact Sales
            </button>
          </div>
        </div>
      </div>

      {/* Purchase Modal */}
      <AdPurchaseModal
        isOpen={showPurchaseModal}
        onClose={() => setShowPurchaseModal(false)}
        onSubmit={handlePurchaseAd}
        selectedPlacement={selectedPlacement || undefined}
      />
    </div>
  );
}
