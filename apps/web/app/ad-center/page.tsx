'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../components/layout/Navigation'
import { Button } from '../components/ui/Button'
import { 
  MegaphoneIcon, 
  PlusIcon, 
  EyeIcon,
  CursorArrowRaysIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  XMarkIcon,
  CheckIcon,
  ExclamationTriangleIcon,
  AdjustmentsHorizontalIcon,
  TagIcon,
  PhotoIcon,
  PencilIcon,
  CalendarDaysIcon,
  UsersIcon,
  MapPinIcon,
  GlobeAltIcon,
  ClockIcon,
  PlayIcon,
  PauseIcon,
  StopIcon
} from '@heroicons/react/24/outline'
import { AdCampaign, AdCreative } from '../types/dashboard'

export default function AdCenterPage() {
  const [campaigns, setCampaigns] = useState<AdCampaign[]>([])
  const [creatives, setCreatives] = useState<AdCreative[]>([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showCreativeModal, setShowCreativeModal] = useState(false)
  const [selectedTab, setSelectedTab] = useState('campaigns')
  const [loading, setLoading] = useState(false)

  const [campaignData, setCampaignData] = useState({
    name: '',
    type: 'property',
    budget: 0,
    startDate: '',
    endDate: '',
    targetAudience: '',
    creative: {
      title: '',
      description: '',
      image: '',
      cta: 'Learn More'
    }
  })

  const [creativeData, setCreativeData] = useState({
    title: '',
    description: '',
    image: '',
    cta: 'Learn More'
  })

  // Mock data for demonstration
  useEffect(() => {
    const mockCampaigns: AdCampaign[] = [
      {
        id: '1',
        name: 'Luxury Properties Campaign',
        type: 'property',
        status: 'active',
        budget: 1000,
        spent: 450,
        impressions: 12500,
        clicks: 234,
        conversions: 12,
        ctr: 1.87,
        cpc: 1.92,
        cpm: 36.00,
        startDate: '2024-02-01',
        endDate: '2024-02-28',
        targetAudience: 'High-income buyers',
        creative: {
          title: 'Luxury Homes in San Francisco',
          description: 'Discover premium properties in the heart of SF',
          image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
          cta: 'View Properties'
        },
        performance: {
          views: 12500,
          likes: 89,
          shares: 23,
          comments: 15,
          leads: 12
        }
      },
      {
        id: '2',
        name: 'First-Time Buyer Service',
        type: 'service',
        status: 'active',
        budget: 500,
        spent: 180,
        impressions: 8900,
        clicks: 156,
        conversions: 8,
        ctr: 1.75,
        cpc: 1.15,
        cpm: 20.22,
        startDate: '2024-02-10',
        endDate: '2024-03-10',
        targetAudience: 'First-time buyers',
        creative: {
          title: 'Your First Home Awaits',
          description: 'Expert guidance for first-time home buyers',
          image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
          cta: 'Get Started'
        },
        performance: {
          views: 8900,
          likes: 67,
          shares: 12,
          comments: 8,
          leads: 8
        }
      },
      {
        id: '3',
        name: 'Investment Properties',
        type: 'property',
        status: 'paused',
        budget: 750,
        spent: 320,
        impressions: 6800,
        clicks: 98,
        conversions: 5,
        ctr: 1.44,
        cpc: 3.27,
        cpm: 47.06,
        startDate: '2024-01-15',
        endDate: '2024-02-15',
        targetAudience: 'Real estate investors',
        creative: {
          title: 'High ROI Investment Properties',
          description: 'Find properties with excellent return potential',
          image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
          cta: 'View Investments'
        },
        performance: {
          views: 6800,
          likes: 45,
          shares: 8,
          comments: 6,
          leads: 5
        }
      }
    ]

    const mockCreatives: AdCreative[] = [
      {
        id: '1',
        title: 'Modern Living Spaces',
        description: 'Contemporary homes with smart features',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
        cta: 'Explore Now',
        status: 'active',
        performance: {
          impressions: 15000,
          clicks: 280,
          conversions: 18,
          ctr: 1.87
        },
        createdAt: '2024-02-01',
        updatedAt: '2024-02-15'
      },
      {
        id: '2',
        title: 'Family-Friendly Neighborhoods',
        description: 'Safe communities perfect for families',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
        cta: 'Find Your Home',
        status: 'active',
        performance: {
          impressions: 12000,
          clicks: 195,
          conversions: 12,
          ctr: 1.63
        },
        createdAt: '2024-01-28',
        updatedAt: '2024-02-10'
      }
    ]

    setCampaigns(mockCampaigns)
    setCreatives(mockCreatives)
  }, [])

  const handleCreateCampaign = async () => {
    setLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const newCampaign: AdCampaign = {
      id: Date.now().toString(),
      name: campaignData.name,
      type: campaignData.type as any,
      status: 'draft',
      budget: campaignData.budget,
      spent: 0,
      impressions: 0,
      clicks: 0,
      conversions: 0,
      ctr: 0,
      cpc: 0,
      cpm: 0,
      startDate: campaignData.startDate,
      endDate: campaignData.endDate,
      targetAudience: campaignData.targetAudience,
      creative: campaignData.creative,
      performance: {
        views: 0,
        likes: 0,
        shares: 0,
        comments: 0,
        leads: 0
      }
    }

    setCampaigns(prev => [newCampaign, ...prev])
    setShowCreateModal(false)
    setCampaignData({
      name: '',
      type: 'property',
      budget: 0,
      startDate: '',
      endDate: '',
      targetAudience: '',
      creative: {
        title: '',
        description: '',
        image: '',
        cta: 'Learn More'
      }
    })
    setLoading(false)
  }

  const handleCreateCreative = async () => {
    setLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const newCreative: AdCreative = {
      id: Date.now().toString(),
      title: creativeData.title,
      description: creativeData.description,
      image: creativeData.image,
      cta: creativeData.cta,
      status: 'active',
      performance: {
        impressions: 0,
        clicks: 0,
        conversions: 0,
        ctr: 0
      },
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    }

    setCreatives(prev => [newCreative, ...prev])
    setShowCreativeModal(false)
    setCreativeData({
      title: '',
      description: '',
      image: '',
      cta: 'Learn More'
    })
    setLoading(false)
  }

  const handleCampaignAction = (campaignId: string, action: 'play' | 'pause' | 'stop') => {
    setCampaigns(prev => prev.map(campaign => 
      campaign.id === campaignId 
        ? { 
            ...campaign, 
            status: action === 'play' ? 'active' : action === 'pause' ? 'paused' : 'completed'
          }
        : campaign
    ))
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  const tabs = [
    { id: 'campaigns', label: 'Campaigns', count: campaigns.length },
    { id: 'creatives', label: 'Ad Creatives', count: creatives.length }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Header */}
      <div className="pt-20 pb-8 bg-gradient-to-br from-purple-600 via-pink-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Ad Center</h1>
              <p className="text-purple-100">Create and manage your advertising campaigns</p>
            </div>
            <div className="flex space-x-3">
              <Button 
                onClick={() => setShowCreativeModal(true)}
                className="bg-white/20 text-white hover:bg-white/30 border-white/30"
              >
                <PhotoIcon className="w-5 h-5 mr-2" />
                Create Ad Creative
              </Button>
              <Button 
                onClick={() => setShowCreateModal(true)}
                className="bg-white text-purple-600 hover:bg-gray-100"
              >
                <PlusIcon className="w-5 h-5 mr-2" />
                Create Campaign
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    selectedTab === tab.id
                      ? 'border-purple-500 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                  <span className="ml-2 bg-gray-100 text-gray-600 py-0.5 px-2 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Campaigns Tab */}
        {selectedTab === 'campaigns' && (
          <div className="space-y-6">
            {campaigns.map((campaign) => (
              <div key={campaign.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{campaign.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <CalendarDaysIcon className="w-4 h-4 mr-1" />
                          {campaign.startDate} - {campaign.endDate}
                        </span>
                        <span className="flex items-center">
                          <UsersIcon className="w-4 h-4 mr-1" />
                          {campaign.targetAudience}
                        </span>
                        <span className="flex items-center">
                          <CurrencyDollarIcon className="w-4 h-4 mr-1" />
                          {formatCurrency(campaign.budget)} budget
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        campaign.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : campaign.status === 'paused'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {campaign.status}
                      </span>
                      <div className="flex space-x-1">
                        {campaign.status === 'active' ? (
                          <button
                            onClick={() => handleCampaignAction(campaign.id, 'pause')}
                            className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg"
                          >
                            <PauseIcon className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleCampaignAction(campaign.id, 'play')}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                          >
                            <PlayIcon className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleCampaignAction(campaign.id, 'stop')}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <StopIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Campaign Performance */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <EyeIcon className="w-5 h-5 text-gray-600" />
                        <span className="text-sm text-gray-500">Impressions</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(campaign.impressions)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <CursorArrowRaysIcon className="w-5 h-5 text-gray-600" />
                        <span className="text-sm text-gray-500">Clicks</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{formatNumber(campaign.clicks)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <ChartBarIcon className="w-5 h-5 text-gray-600" />
                        <span className="text-sm text-gray-500">CTR</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{campaign.ctr}%</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <CurrencyDollarIcon className="w-5 h-5 text-gray-600" />
                        <span className="text-sm text-gray-500">Spent</span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{formatCurrency(campaign.spent)}</p>
                    </div>
                  </div>

                  {/* Budget Progress */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Budget Usage</span>
                      <span className="text-sm text-gray-500">
                        {formatCurrency(campaign.spent)} of {formatCurrency(campaign.budget)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full" 
                        style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Ad Creative Preview */}
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Ad Creative</h4>
                    <div className="flex items-start space-x-4">
                      <img
                        src={campaign.creative.image}
                        alt={campaign.creative.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h5 className="font-semibold text-gray-900 mb-1">{campaign.creative.title}</h5>
                        <p className="text-gray-600 text-sm mb-2">{campaign.creative.description}</p>
                        <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                          {campaign.creative.cta}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Creatives Tab */}
        {selectedTab === 'creatives' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {creatives.map((creative) => (
              <div key={creative.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <img
                  src={creative.image}
                  alt={creative.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{creative.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      creative.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {creative.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{creative.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500">Impressions</p>
                      <p className="font-semibold">{formatNumber(creative.performance.impressions)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Clicks</p>
                      <p className="font-semibold">{formatNumber(creative.performance.clicks)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Conversions</p>
                      <p className="font-semibold">{creative.performance.conversions}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">CTR</p>
                      <p className="font-semibold">{creative.performance.ctr}%</p>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button size="sm" className="flex-1">
                      {creative.cta}
                    </Button>
                    <Button variant="outline" size="sm">
                      <PencilIcon className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Campaign Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Create Ad Campaign</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <XMarkIcon className="w-6 h-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Campaign Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Name *
                </label>
                <input
                  type="text"
                  value={campaignData.name}
                  onChange={(e) => setCampaignData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter campaign name"
                />
              </div>

              {/* Campaign Type and Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Campaign Type *
                  </label>
                  <select
                    value={campaignData.type}
                    onChange={(e) => setCampaignData(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="property">Property</option>
                    <option value="service">Service</option>
                    <option value="general">General</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget *
                  </label>
                  <div className="relative">
                    <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={campaignData.budget}
                      onChange={(e) => setCampaignData(prev => ({ ...prev, budget: parseFloat(e.target.value) || 0 }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>

              {/* Date Range */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={campaignData.startDate}
                    onChange={(e) => setCampaignData(prev => ({ ...prev, startDate: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date *
                  </label>
                  <input
                    type="date"
                    value={campaignData.endDate}
                    onChange={(e) => setCampaignData(prev => ({ ...prev, endDate: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Target Audience */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Audience *
                </label>
                <input
                  type="text"
                  value={campaignData.targetAudience}
                  onChange={(e) => setCampaignData(prev => ({ ...prev, targetAudience: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="e.g., First-time buyers, Luxury home seekers"
                />
              </div>

              {/* Ad Creative */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Ad Creative</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ad Title *
                    </label>
                    <input
                      type="text"
                      value={campaignData.creative.title}
                      onChange={(e) => setCampaignData(prev => ({ 
                        ...prev, 
                        creative: { ...prev.creative, title: e.target.value }
                      }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter ad title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ad Description *
                    </label>
                    <textarea
                      value={campaignData.creative.description}
                      onChange={(e) => setCampaignData(prev => ({ 
                        ...prev, 
                        creative: { ...prev.creative, description: e.target.value }
                      }))}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter ad description"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Image URL *
                    </label>
                    <input
                      type="url"
                      value={campaignData.creative.image}
                      onChange={(e) => setCampaignData(prev => ({ 
                        ...prev, 
                        creative: { ...prev.creative, image: e.target.value }
                      }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Call-to-Action
                    </label>
                    <select
                      value={campaignData.creative.cta}
                      onChange={(e) => setCampaignData(prev => ({ 
                        ...prev, 
                        creative: { ...prev.creative, cta: e.target.value }
                      }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="Learn More">Learn More</option>
                      <option value="View Properties">View Properties</option>
                      <option value="Get Started">Get Started</option>
                      <option value="Contact Us">Contact Us</option>
                      <option value="Book Now">Book Now</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowCreateModal(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateCampaign}
                disabled={loading || !campaignData.name || !campaignData.targetAudience || !campaignData.creative.title || !campaignData.creative.description}
              >
                {loading ? 'Creating...' : 'Create Campaign'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Create Creative Modal */}
      {showCreativeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Create Ad Creative</h2>
                <button
                  onClick={() => setShowCreativeModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <XMarkIcon className="w-6 h-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Creative Title *
                </label>
                <input
                  type="text"
                  value={creativeData.title}
                  onChange={(e) => setCreativeData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter creative title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={creativeData.description}
                  onChange={(e) => setCreativeData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter description"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image URL *
                </label>
                <input
                  type="url"
                  value={creativeData.image}
                  onChange={(e) => setCreativeData(prev => ({ ...prev, image: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Call-to-Action
                </label>
                <select
                  value={creativeData.cta}
                  onChange={(e) => setCreativeData(prev => ({ ...prev, cta: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="Learn More">Learn More</option>
                  <option value="View Properties">View Properties</option>
                  <option value="Get Started">Get Started</option>
                  <option value="Contact Us">Contact Us</option>
                  <option value="Book Now">Book Now</option>
                </select>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowCreativeModal(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateCreative}
                disabled={loading || !creativeData.title || !creativeData.description || !creativeData.image}
              >
                {loading ? 'Creating...' : 'Create Creative'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
