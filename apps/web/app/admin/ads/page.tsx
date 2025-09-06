'use client';

import { useState, useEffect } from 'react';
import { 
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  PlayIcon,
  PauseIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';
import { Ad, AdStatus, AdPlacement, AdType } from '../../types/advertising';
import AdPurchaseModal from '../../components/advertising/AdPurchaseModal';
import { AdPurchaseRequest } from '../../types/advertising';

// Mock data for demonstration
const mockAds: Ad[] = [
  {
    id: '1',
    title: 'Premium Real Estate Services',
    description: 'Find your dream home with our expert agents',
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
    targetUrl: 'https://example.com',
    advertiser: {
      name: 'Dream Homes Realty',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop',
      contactEmail: 'contact@dreamhomes.com'
    },
    placement: AdPlacement.HOMEPAGE_HERO,
    type: AdType.BANNER,
    status: AdStatus.ACTIVE,
    pricing: {
      model: 'fixed' as any,
      amount: 1500,
      currency: 'USD'
    },
    targeting: {},
    metrics: {
      impressions: 45000,
      clicks: 1200,
      conversions: 45,
      ctr: 2.67,
      cpm: 33.33,
      cpc: 1.25,
      cpa: 33.33,
      spend: 1500,
      reach: 45000,
      frequency: 1.2
    },
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T15:30:00Z',
    startDate: '2024-01-15T00:00:00Z',
    endDate: '2024-02-15T00:00:00Z'
  },
  {
    id: '2',
    title: 'Luxury Properties Available',
    description: 'Exclusive listings in prime locations',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
    targetUrl: 'https://example.com/luxury',
    advertiser: {
      name: 'Elite Properties',
      contactEmail: 'info@eliteproperties.com'
    },
    placement: AdPlacement.HOMEPAGE_SIDEBAR,
    type: AdType.DISPLAY,
    status: AdStatus.PENDING_APPROVAL,
    pricing: {
      model: 'cpm' as any,
      amount: 800,
      currency: 'USD',
      cpm: 5.0
    },
    targeting: {},
    metrics: {
      impressions: 0,
      clicks: 0,
      conversions: 0,
      ctr: 0,
      cpm: 5.0,
      cpc: 0,
      cpa: 0,
      spend: 0,
      reach: 0,
      frequency: 0
    },
    createdAt: '2024-01-18T14:20:00Z',
    updatedAt: '2024-01-18T14:20:00Z',
    startDate: '2024-01-20T00:00:00Z',
    endDate: '2024-02-20T00:00:00Z'
  }
];

export default function AdsManagementPage() {
  const [ads, setAds] = useState<Ad[]>(mockAds);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [filter, setFilter] = useState<AdStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAds = ads.filter(ad => {
    const matchesFilter = filter === 'all' || ad.status === filter;
    const matchesSearch = ad.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ad.advertiser.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handlePurchaseAd = (request: AdPurchaseRequest) => {
    // In a real app, this would send the request to the backend
    console.log('Ad purchase request:', request);
    
    // Create a new ad from the request
    const newAd: Ad = {
      id: Date.now().toString(),
      title: request.title,
      description: request.description,
      imageUrl: request.imageUrl,
      targetUrl: request.targetUrl,
      advertiser: {
        name: request.advertiser.name,
        contactEmail: request.advertiser.email
      },
      placement: request.placement,
      type: request.type,
      status: AdStatus.PENDING_APPROVAL,
      pricing: {
        model: request.pricingModel,
        amount: request.budget.total,
        currency: 'USD',
        dailyBudget: request.budget.daily
      },
      targeting: request.targeting || {},
      metrics: {
        impressions: 0,
        clicks: 0,
        conversions: 0,
        ctr: 0,
        cpm: 0,
        cpc: 0,
        cpa: 0,
        spend: 0,
        reach: 0,
        frequency: 0
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startDate: request.duration.startDate,
      endDate: request.duration.endDate
    };

    setAds(prev => [newAd, ...prev]);
    setShowPurchaseModal(false);
  };

  const handleStatusChange = (adId: string, newStatus: AdStatus) => {
    setAds(prev => prev.map(ad => 
      ad.id === adId 
        ? { ...ad, status: newStatus, updatedAt: new Date().toISOString() }
        : ad
    ));
  };

  const handleDeleteAd = (adId: string) => {
    if (confirm('Are you sure you want to delete this ad?')) {
      setAds(prev => prev.filter(ad => ad.id !== adId));
    }
  };

  const getStatusColor = (status: AdStatus) => {
    switch (status) {
      case AdStatus.ACTIVE:
        return 'bg-green-100 text-green-800';
      case AdStatus.PENDING_APPROVAL:
        return 'bg-yellow-100 text-yellow-800';
      case AdStatus.PAUSED:
        return 'bg-gray-100 text-gray-800';
      case AdStatus.COMPLETED:
        return 'bg-blue-100 text-blue-800';
      case AdStatus.REJECTED:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const totalRevenue = ads.reduce((sum, ad) => sum + ad.metrics.spend, 0);
  const activeAds = ads.filter(ad => ad.status === AdStatus.ACTIVE).length;
  const pendingAds = ads.filter(ad => ad.status === AdStatus.PENDING_APPROVAL).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Ad Management</h1>
              <p className="text-gray-600">Manage advertising campaigns and placements</p>
            </div>
            <button
              onClick={() => setShowPurchaseModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center space-x-2"
            >
              <PlusIcon className="h-5 w-5" />
              <span>Purchase Ad Space</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <CurrencyDollarIcon className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Total Revenue</dt>
                    <dd className="text-lg font-medium text-gray-900">${totalRevenue.toLocaleString()}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <PlayIcon className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Active Ads</dt>
                    <dd className="text-lg font-medium text-gray-900">{activeAds}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <CalendarIcon className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Pending Approval</dt>
                    <dd className="text-lg font-medium text-gray-900">{pendingAds}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <UserGroupIcon className="h-6 w-6 text-gray-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Total Ads</dt>
                    <dd className="text-lg font-medium text-gray-900">{ads.length}</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white shadow rounded-lg mb-6">
          <div className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value as AdStatus | 'all')}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value={AdStatus.ACTIVE}>Active</option>
                    <option value={AdStatus.PENDING_APPROVAL}>Pending</option>
                    <option value={AdStatus.PAUSED}>Paused</option>
                    <option value={AdStatus.COMPLETED}>Completed</option>
                    <option value={AdStatus.REJECTED}>Rejected</option>
                  </select>
                </div>
              </div>
              
              <div className="flex-1 max-w-md">
                <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ads..."
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Ads Table */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ad
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Advertiser
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Placement
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Budget
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Performance
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAds.map((ad) => (
                  <tr key={ad.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={ad.imageUrl}
                          alt={ad.title}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{ad.title}</div>
                          <div className="text-sm text-gray-500">{ad.type}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{ad.advertiser.name}</div>
                      <div className="text-sm text-gray-500">{ad.advertiser.contactEmail}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{ad.placement.replace('_', ' ')}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(ad.status)}`}>
                        {ad.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">${ad.pricing.amount}</div>
                      <div className="text-sm text-gray-500">{ad.pricing.model}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{ad.metrics.impressions.toLocaleString()} impressions</div>
                      <div className="text-sm text-gray-500">{ad.metrics.clicks} clicks ({ad.metrics.ctr.toFixed(2)}% CTR)</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedAd(ad)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setSelectedAd(ad)}
                          className="text-gray-600 hover:text-gray-900"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        {ad.status === AdStatus.ACTIVE ? (
                          <button
                            onClick={() => handleStatusChange(ad.id, AdStatus.PAUSED)}
                            className="text-yellow-600 hover:text-yellow-900"
                          >
                            <PauseIcon className="h-4 w-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleStatusChange(ad.id, AdStatus.ACTIVE)}
                            className="text-green-600 hover:text-green-900"
                          >
                            <PlayIcon className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteAd(ad.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredAds.length === 0 && (
          <div className="text-center py-12">
            <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No ads found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchQuery ? 'Try adjusting your search criteria.' : 'Get started by purchasing ad space.'}
            </p>
            {!searchQuery && (
              <div className="mt-6">
                <button
                  onClick={() => setShowPurchaseModal(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Purchase Ad Space
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Purchase Modal */}
      <AdPurchaseModal
        isOpen={showPurchaseModal}
        onClose={() => setShowPurchaseModal(false)}
        onSubmit={handlePurchaseAd}
      />
    </div>
  );
}
