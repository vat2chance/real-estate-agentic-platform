'use client'

import { useState, useEffect } from 'react'
import { Button } from '../components/ui/Button'
import { Navigation } from '../components/layout/Navigation'
import { 
  ChartBarIcon, 
  UserGroupIcon, 
  HomeIcon, 
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  EyeIcon
} from '@heroicons/react/24/outline'

interface AnalyticsData {
  totalClients: number
  activeListings: number
  monthlyRevenue: number
  responseTime: number
  clientSatisfaction: number
  propertyViews: number
}

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    totalClients: 0,
    activeListings: 0,
    monthlyRevenue: 0,
    responseTime: 0,
    clientSatisfaction: 0,
    propertyViews: 0
  })
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30d')

  useEffect(() => {
    // Simulate loading analytics data
    const loadAnalytics = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setAnalyticsData({
        totalClients: 47,
        activeListings: 23,
        monthlyRevenue: 12500,
        responseTime: 2.3,
        clientSatisfaction: 4.8,
        propertyViews: 1247
      })
      setLoading(false)
    }

    loadAnalytics()
  }, [timeRange])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const StatCard = ({ title, value, icon: Icon, change, changeType }: {
    title: string
    value: string | number
    icon: any
    change?: string
    changeType?: 'positive' | 'negative'
  }) => (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change && (
            <p className={`text-sm ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
              {changeType === 'positive' ? '↗' : '↘'} {change}
            </p>
          )}
        </div>
        <div className="p-3 bg-blue-100 rounded-lg">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
              <p className="mt-2 text-gray-600">
                Track your performance and client engagement metrics
              </p>
            </div>
            
            <div className="mt-4 sm:mt-0 flex space-x-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              
              <Button variant="outline" size="sm">
                Export Report
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Total Clients"
              value={analyticsData.totalClients}
              icon={UserGroupIcon}
              change="+12%"
              changeType="positive"
            />
            <StatCard
              title="Active Listings"
              value={analyticsData.activeListings}
              icon={HomeIcon}
              change="+5%"
              changeType="positive"
            />
            <StatCard
              title="Monthly Revenue"
              value={formatCurrency(analyticsData.monthlyRevenue)}
              icon={CurrencyDollarIcon}
              change="+18%"
              changeType="positive"
            />
            <StatCard
              title="Avg Response Time"
              value={`${analyticsData.responseTime}h`}
              icon={ArrowTrendingUpIcon}
              change="-15%"
              changeType="positive"
            />
            <StatCard
              title="Client Satisfaction"
              value={`${analyticsData.clientSatisfaction}/5`}
              icon={ChartBarIcon}
              change="+0.2"
              changeType="positive"
            />
            <StatCard
              title="Property Views"
              value={analyticsData.propertyViews.toLocaleString()}
              icon={EyeIcon}
              change="+23%"
              changeType="positive"
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Revenue Chart */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <ChartBarIcon className="h-12 w-12 mx-auto mb-2" />
                  <p>Revenue chart visualization</p>
                  <p className="text-sm">Chart component would go here</p>
                </div>
              </div>
            </div>

            {/* Client Activity Chart */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Client Activity</h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <UserGroupIcon className="h-12 w-12 mx-auto mb-2" />
                  <p>Client activity visualization</p>
                  <p className="text-sm">Chart component would go here</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { action: 'New client inquiry', time: '2 hours ago', type: 'inquiry' },
                { action: 'Property listing updated', time: '4 hours ago', type: 'update' },
                { action: 'Client message received', time: '6 hours ago', type: 'message' },
                { action: 'New property added', time: '1 day ago', type: 'property' },
                { action: 'Client feedback received', time: '1 day ago', type: 'feedback' }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'inquiry' ? 'bg-blue-500' :
                      activity.type === 'update' ? 'bg-green-500' :
                      activity.type === 'message' ? 'bg-purple-500' :
                      activity.type === 'property' ? 'bg-orange-500' : 'bg-gray-500'
                    }`} />
                    <span className="text-gray-900">{activity.action}</span>
                  </div>
                  <span className="text-sm text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="flex flex-wrap gap-3">
              <Button size="sm">
                Add New Client
              </Button>
              <Button variant="outline" size="sm">
                Create Report
              </Button>
              <Button variant="outline" size="sm">
                Schedule Follow-up
              </Button>
              <Button variant="outline" size="sm">
                Update Listings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
