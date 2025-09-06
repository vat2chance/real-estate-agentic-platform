'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../components/layout/Navigation'
import { Button } from '../components/ui/Button'
import { 
  ChartBarIcon, 
  EyeIcon,
  HeartIcon,
  ShareIcon,
  ChatBubbleLeftRightIcon,
  BuildingOffice2Icon,
  UserGroupIcon,
  UsersIcon,
  CurrencyDollarIcon,
  PlusIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  CalendarDaysIcon,
  ClockIcon,
  StarIcon,
  FireIcon,
  GlobeAltIcon,
  MegaphoneIcon,
  ShoppingBagIcon,
  CalculatorIcon
} from '@heroicons/react/24/outline'
import { 
  HeartIcon as HeartIconSolid, 
  StarIcon as StarIconSolid,
  FireIcon as FireIconSolid
} from '@heroicons/react/24/solid'
import { DashboardStats, AdCampaign, AnalyticsData, UserActivity } from '../types/dashboard'

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [adCampaigns, setAdCampaigns] = useState<AdCampaign[]>([])
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData[]>([])
  const [recentActivity, setRecentActivity] = useState<UserActivity[]>([])
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d')
  const [loading, setLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    const mockStats: DashboardStats = {
      totalViews: 15420,
      totalLikes: 892,
      totalShares: 234,
      totalComments: 156,
      totalListings: 12,
      totalGroups: 3,
      totalFollowers: 456,
      totalRevenue: 2340,
      monthlyGrowth: {
        views: 12.5,
        likes: 8.3,
        shares: 15.2,
        comments: 6.7,
        listings: 25.0,
        revenue: 18.9
      }
    }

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

    const mockActivity: UserActivity[] = [
      {
        id: '1',
        type: 'listing_created',
        description: 'Created new listing: "Modern 3BR Condo in Downtown"',
        timestamp: '2024-02-15T10:30:00Z'
      },
      {
        id: '2',
        type: 'ad_created',
        description: 'Launched new ad campaign: "Luxury Properties Campaign"',
        timestamp: '2024-02-15T09:15:00Z'
      },
      {
        id: '3',
        type: 'group_joined',
        description: 'Joined group: "San Francisco Real Estate Investors"',
        timestamp: '2024-02-14T16:45:00Z'
      },
      {
        id: '4',
        type: 'listing_viewed',
        description: 'Your listing received 25 new views',
        timestamp: '2024-02-14T14:20:00Z'
      },
      {
        id: '5',
        type: 'message_sent',
        description: 'Received 3 new messages about your listings',
        timestamp: '2024-02-14T11:30:00Z'
      }
    ]

    setTimeout(() => {
      setStats(mockStats)
      setAdCampaigns(mockCampaigns)
      setAnalyticsData(mockAnalytics)
      setRecentActivity(mockActivity)
      setLoading(false)
    }, 1000)
  }, [])

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getGrowthIcon = (growth: number) => {
    return growth >= 0 ? (
      <ArrowUpIcon className="w-4 h-4 text-green-500" />
    ) : (
      <ArrowDownIcon className="w-4 h-4 text-red-500" />
    )
  }

  const getGrowthColor = (growth: number) => {
    return growth >= 0 ? 'text-green-600' : 'text-red-600'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-20 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Header */}
      <div className="pt-20 pb-8 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Professional Dashboard</h1>
              <p className="text-blue-100">Monitor your real estate business performance and manage your presence</p>
            </div>
            <div className="flex space-x-3">
              <Button 
                onClick={() => window.location.href = '/ad-center'}
                className="bg-white/20 text-white hover:bg-white/30 border-white/30"
              >
                <MegaphoneIcon className="w-5 h-5 mr-2" />
                Ad Center
              </Button>
              <Button 
                onClick={() => window.location.href = '/ad-manager'}
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                <ChartBarIcon className="w-5 h-5 mr-2" />
                Ad Manager
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Time Range Selector */}
        <div className="mb-8">
          <div className="flex space-x-2">
            {['7d', '30d', '90d', '1y'].map((range) => (
              <button
                key={range}
                onClick={() => setSelectedTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedTimeRange === range
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : range === '90d' ? '90 Days' : '1 Year'}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Overview */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <EyeIcon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex items-center space-x-1">
                  {getGrowthIcon(stats.monthlyGrowth.views)}
                  <span className={`text-sm font-medium ${getGrowthColor(stats.monthlyGrowth.views)}`}>
                    {Math.abs(stats.monthlyGrowth.views)}%
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{formatNumber(stats.totalViews)}</h3>
              <p className="text-gray-600">Total Views</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <HeartIcon className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex items-center space-x-1">
                  {getGrowthIcon(stats.monthlyGrowth.likes)}
                  <span className={`text-sm font-medium ${getGrowthColor(stats.monthlyGrowth.likes)}`}>
                    {Math.abs(stats.monthlyGrowth.likes)}%
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{formatNumber(stats.totalLikes)}</h3>
              <p className="text-gray-600">Total Likes</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <ShareIcon className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex items-center space-x-1">
                  {getGrowthIcon(stats.monthlyGrowth.shares)}
                  <span className={`text-sm font-medium ${getGrowthColor(stats.monthlyGrowth.shares)}`}>
                    {Math.abs(stats.monthlyGrowth.shares)}%
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{formatNumber(stats.totalShares)}</h3>
              <p className="text-gray-600">Total Shares</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <CurrencyDollarIcon className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex items-center space-x-1">
                  {getGrowthIcon(stats.monthlyGrowth.revenue)}
                  <span className={`text-sm font-medium ${getGrowthColor(stats.monthlyGrowth.revenue)}`}>
                    {Math.abs(stats.monthlyGrowth.revenue)}%
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{formatCurrency(stats.totalRevenue)}</h3>
              <p className="text-gray-600">Total Revenue</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Analytics Chart */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Performance Overview</h2>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium">
                    Views
                  </button>
                  <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                    Revenue
                  </button>
                </div>
              </div>
              
              {/* Simple Chart Representation */}
              <div className="h-64 flex items-end justify-between space-x-2">
                {analyticsData.map((data, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div 
                      className="w-full bg-blue-500 rounded-t-lg mb-2"
                      style={{ height: `${(data.views / 2000) * 200}px` }}
                    ></div>
                    <span className="text-xs text-gray-500">
                      {new Date(data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ad Campaigns */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Active Ad Campaigns</h2>
                <Button 
                  onClick={() => window.location.href = '/ad-center'}
                  size="sm"
                >
                  <PlusIcon className="w-4 h-4 mr-2" />
                  Create Campaign
                </Button>
              </div>

              <div className="space-y-4">
                {adCampaigns.map((campaign) => (
                  <div key={campaign.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{campaign.name}</h3>
                        <p className="text-sm text-gray-600">{campaign.targetAudience}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        campaign.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {campaign.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-gray-500">Impressions</p>
                        <p className="font-semibold">{formatNumber(campaign.impressions)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Clicks</p>
                        <p className="font-semibold">{formatNumber(campaign.clicks)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">CTR</p>
                        <p className="font-semibold">{campaign.ctr}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Spent</p>
                        <p className="font-semibold">{formatCurrency(campaign.spent)}</p>
                      </div>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatCurrency(campaign.spent)} of {formatCurrency(campaign.budget)} budget used
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Button 
                  onClick={() => window.location.href = '/properties'}
                  className="w-full justify-start"
                  variant="outline"
                >
                  <BuildingOffice2Icon className="w-5 h-5 mr-3" />
                  Manage Listings
                </Button>
                <Button 
                  onClick={() => window.location.href = '/groups'}
                  className="w-full justify-start"
                  variant="outline"
                >
                  <UserGroupIcon className="w-5 h-5 mr-3" />
                  Manage Groups
                </Button>
                <Button 
                  onClick={() => window.location.href = '/marketplace'}
                  className="w-full justify-start"
                  variant="outline"
                >
                  <ShoppingBagIcon className="w-5 h-5 mr-3" />
                  Marketplace
                </Button>
                <Button 
                  onClick={() => window.location.href = '/calculator'}
                  className="w-full justify-start"
                  variant="outline"
                >
                  <CalculatorIcon className="w-5 h-5 mr-3" />
                  Affordability Calculator
                </Button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      {activity.type === 'listing_created' && <BuildingOffice2Icon className="w-4 h-4 text-blue-600" />}
                      {activity.type === 'ad_created' && <MegaphoneIcon className="w-4 h-4 text-blue-600" />}
                      {activity.type === 'group_joined' && <UserGroupIcon className="w-4 h-4 text-blue-600" />}
                      {activity.type === 'listing_viewed' && <EyeIcon className="w-4 h-4 text-blue-600" />}
                      {activity.type === 'message_sent' && <ChatBubbleLeftRightIcon className="w-4 h-4 text-blue-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.description}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.timestamp).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Summary */}
            {stats && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Performance Summary</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <BuildingOffice2Icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <span className="text-gray-700">Listings</span>
                    </div>
                    <span className="font-semibold">{stats.totalListings}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <UserGroupIcon className="w-5 h-5 text-purple-600" />
                      </div>
                      <span className="text-gray-700">Groups</span>
                    </div>
                    <span className="font-semibold">{stats.totalGroups}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <UsersIcon className="w-5 h-5 text-green-600" />
                      </div>
                      <span className="text-gray-700">Followers</span>
                    </div>
                    <span className="font-semibold">{formatNumber(stats.totalFollowers)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <ChatBubbleLeftRightIcon className="w-5 h-5 text-yellow-600" />
                      </div>
                      <span className="text-gray-700">Comments</span>
                    </div>
                    <span className="font-semibold">{formatNumber(stats.totalComments)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
