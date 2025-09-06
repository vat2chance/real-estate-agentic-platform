'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../components/layout/Navigation'
import { Button } from '../components/ui/Button'
import { 
  ChartBarIcon, 
  EyeIcon,
  CursorArrowRaysIcon,
  CurrencyDollarIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  CalendarDaysIcon,
  UsersIcon,
  MapPinIcon,
  GlobeAltIcon,
  AdjustmentsHorizontalIcon,
  FunnelIcon,
  ArrowPathIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  PencilIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  CheckIcon
} from '@heroicons/react/24/outline'
import { AdCampaign, AnalyticsData } from '../types/dashboard'

export default function AdManagerPage() {
  const [campaigns, setCampaigns] = useState<AdCampaign[]>([])
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData[]>([])
  const [selectedCampaigns, setSelectedCampaigns] = useState<string[]>([])
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('impressions')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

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
      },
      {
        id: '4',
        name: 'Commercial Real Estate',
        type: 'property',
        status: 'completed',
        budget: 2000,
        spent: 1950,
        impressions: 25000,
        clicks: 450,
        conversions: 25,
        ctr: 1.80,
        cpc: 4.33,
        cpm: 78.00,
        startDate: '2024-01-01',
        endDate: '2024-01-31',
        targetAudience: 'Commercial investors',
        creative: {
          title: 'Prime Commercial Properties',
          description: 'Exclusive commercial real estate opportunities',
          image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
          cta: 'Explore Now'
        },
        performance: {
          views: 25000,
          likes: 156,
          shares: 34,
          comments: 28,
          leads: 25
        }
      }
    ]

    const mockAnalytics: AnalyticsData[] = [
      { date: '2024-02-01', views: 1200, likes: 45, shares: 12, comments: 8, revenue: 150 },
      { date: '2024-02-02', views: 1350, likes: 52, shares: 15, comments: 10, revenue: 180 },
      { date: '2024-02-03', views: 1100, likes: 38, shares: 9, comments: 6, revenue: 120 },
      { date: '2024-02-04', views: 1600, likes: 67, shares: 18, comments: 12, revenue: 220 },
      { date: '2024-02-05', views: 1450, likes: 58, shares: 14, comments: 9, revenue: 190 },
      { date: '2024-02-06', views: 1700, likes: 72, shares: 21, comments: 15, revenue: 250 },
      { date: '2024-02-07', views: 1820, likes: 89, shares: 25, comments: 18, revenue: 280 }
    ]

    setTimeout(() => {
      setCampaigns(mockCampaigns)
      setAnalyticsData(mockAnalytics)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredCampaigns = campaigns.filter(campaign =>
    campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    campaign.targetAudience.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalStats = campaigns.reduce((acc, campaign) => ({
    impressions: acc.impressions + campaign.impressions,
    clicks: acc.clicks + campaign.clicks,
    conversions: acc.conversions + campaign.conversions,
    spent: acc.spent + campaign.spent,
    budget: acc.budget + campaign.budget
  }), { impressions: 0, clicks: 0, conversions: 0, spent: 0, budget: 0 })

  const overallCTR = totalStats.impressions > 0 ? (totalStats.clicks / totalStats.impressions) * 100 : 0
  const overallCPC = totalStats.clicks > 0 ? totalStats.spent / totalStats.clicks : 0
  const overallCPM = totalStats.impressions > 0 ? (totalStats.spent / totalStats.impressions) * 1000 : 0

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

  const handleSelectCampaign = (campaignId: string) => {
    setSelectedCampaigns(prev => 
      prev.includes(campaignId) 
        ? prev.filter(id => id !== campaignId)
        : [...prev, campaignId]
    )
  }

  const handleSelectAll = () => {
    setSelectedCampaigns(
      selectedCampaigns.length === filteredCampaigns.length 
        ? [] 
        : filteredCampaigns.map(campaign => campaign.id)
    )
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'paused':
        return 'bg-yellow-100 text-yellow-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-20 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading ad manager...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Header */}
      <div className="pt-20 pb-8 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Ad Manager</h1>
              <p className="text-blue-100">Advanced analytics and campaign management</p>
            </div>
            <div className="flex space-x-3">
              <Button 
                onClick={() => window.location.href = '/ad-center'}
                className="bg-white/20 text-white hover:bg-white/30 border-white/30"
              >
                <ArrowPathIcon className="w-5 h-5 mr-2" />
                Refresh Data
              </Button>
              <Button 
                onClick={() => window.location.href = '/ad-center'}
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                <ChartBarIcon className="w-5 h-5 mr-2" />
                Create Campaign
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search campaigns..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Time Range */}
            <div className="flex space-x-2">
              {['7d', '30d', '90d', '1y'].map((range) => (
                <button
                  key={range}
                  onClick={() => setSelectedTimeRange(range)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedTimeRange === range
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : range === '90d' ? '90 Days' : '1 Year'}
                </button>
              ))}
            </div>

            {/* Metric Selector */}
            <div>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="impressions">Impressions</option>
                <option value="clicks">Clicks</option>
                <option value="conversions">Conversions</option>
                <option value="revenue">Revenue</option>
              </select>
            </div>
          </div>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <EyeIcon className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm text-gray-500">Total</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{formatNumber(totalStats.impressions)}</h3>
            <p className="text-gray-600">Impressions</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <CursorArrowRaysIcon className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm text-gray-500">Total</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{formatNumber(totalStats.clicks)}</h3>
            <p className="text-gray-600">Clicks</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <ChartBarIcon className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm text-gray-500">Overall</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{overallCTR.toFixed(2)}%</h3>
            <p className="text-gray-600">CTR</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <CurrencyDollarIcon className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-sm text-gray-500">Total</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">{formatCurrency(totalStats.spent)}</h3>
            <p className="text-gray-600">Spent</p>
          </div>
        </div>

        {/* Analytics Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Performance Over Time</h2>
            <div className="flex space-x-2">
              <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                {selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)}
              </button>
            </div>
          </div>
          
          {/* Simple Chart Representation */}
          <div className="h-64 flex items-end justify-between space-x-2">
            {analyticsData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-blue-500 rounded-t-lg mb-2"
                  style={{ 
                    height: `${(data[selectedMetric as keyof AnalyticsData] as number / 3000) * 200}px` 
                  }}
                ></div>
                <span className="text-xs text-gray-500">
                  {new Date(data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Campaigns Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Campaigns</h2>
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-500">
                  {selectedCampaigns.length} of {filteredCampaigns.length} selected
                </span>
                {selectedCampaigns.length > 0 && (
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <PlayIcon className="w-4 h-4 mr-1" />
                      Start
                    </Button>
                    <Button size="sm" variant="outline">
                      <PauseIcon className="w-4 h-4 mr-1" />
                      Pause
                    </Button>
                    <Button size="sm" variant="outline">
                      <TrashIcon className="w-4 h-4 mr-1" />
                      Delete
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedCampaigns.length === filteredCampaigns.length && filteredCampaigns.length > 0}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Campaign
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Impressions
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Clicks
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    CTR
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    CPC
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Spent
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedCampaigns.includes(campaign.id)}
                        onChange={() => handleSelectCampaign(campaign.id)}
                        className="rounded border-gray-300"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{campaign.name}</div>
                        <div className="text-sm text-gray-500">{campaign.targetAudience}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {formatNumber(campaign.impressions)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {formatNumber(campaign.clicks)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {campaign.ctr}%
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {formatCurrency(campaign.cpc)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {formatCurrency(campaign.spent)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        {campaign.status === 'active' ? (
                          <button
                            onClick={() => handleCampaignAction(campaign.id, 'pause')}
                            className="p-1 text-yellow-600 hover:bg-yellow-50 rounded"
                            title="Pause"
                          >
                            <PauseIcon className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleCampaignAction(campaign.id, 'play')}
                            className="p-1 text-green-600 hover:bg-green-50 rounded"
                            title="Start"
                          >
                            <PlayIcon className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleCampaignAction(campaign.id, 'stop')}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                          title="Stop"
                        >
                          <StopIcon className="w-4 h-4" />
                        </button>
                        <button
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          title="Edit"
                        >
                          <PencilIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
