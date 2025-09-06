'use client'

import { useState } from 'react'
import { 
  MegaphoneIcon, 
  EyeIcon, 
  PencilIcon, 
  TrashIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  UserGroupIcon,
  CalendarIcon,
  FunnelIcon
} from '@heroicons/react/24/outline'

interface AdCampaign {
  id: string
  title: string
  advertiser: string
  status: 'active' | 'paused' | 'pending' | 'rejected' | 'completed'
  budget: number
  spent: number
  impressions: number
  clicks: number
  ctr: number
  cpc: number
  startDate: string
  endDate: string
  targetAudience: string
  adType: 'banner' | 'video' | 'sponsored' | 'native'
  priority: 'low' | 'medium' | 'high'
  createdAt: string
}

export function AdManager() {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedCampaign, setSelectedCampaign] = useState<AdCampaign | null>(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Mock data - in production, this would come from an API
  const [campaigns] = useState<AdCampaign[]>([
    {
      id: '1',
      title: 'Luxury Condos Downtown',
      advertiser: 'Metro Realty Group',
      status: 'active',
      budget: 5000,
      spent: 3200,
      impressions: 125000,
      clicks: 2500,
      ctr: 2.0,
      cpc: 1.28,
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      targetAudience: 'High-income professionals, 25-45',
      adType: 'video',
      priority: 'high',
      createdAt: '2024-01-10'
    },
    {
      id: '2',
      title: 'Family Homes Suburbs',
      advertiser: 'Suburban Properties LLC',
      status: 'pending',
      budget: 3000,
      spent: 0,
      impressions: 0,
      clicks: 0,
      ctr: 0,
      cpc: 0,
      startDate: '2024-02-01',
      endDate: '2024-03-01',
      targetAudience: 'Families with children, 30-50',
      adType: 'banner',
      priority: 'medium',
      createdAt: '2024-01-25'
    },
    {
      id: '3',
      title: 'Investment Properties',
      advertiser: 'InvestPro Realty',
      status: 'paused',
      budget: 2000,
      spent: 800,
      impressions: 45000,
      clicks: 900,
      ctr: 2.0,
      cpc: 0.89,
      startDate: '2024-01-01',
      endDate: '2024-01-31',
      targetAudience: 'Real estate investors, 35-60',
      adType: 'sponsored',
      priority: 'medium',
      createdAt: '2023-12-20'
    },
    {
      id: '4',
      title: 'First-Time Buyer Program',
      advertiser: 'Starter Homes Inc',
      status: 'rejected',
      budget: 1500,
      spent: 0,
      impressions: 0,
      clicks: 0,
      ctr: 0,
      cpc: 0,
      startDate: '2024-02-15',
      endDate: '2024-03-15',
      targetAudience: 'First-time buyers, 22-35',
      adType: 'native',
      priority: 'low',
      createdAt: '2024-01-30'
    }
  ])

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesStatus = filterStatus === 'all' || campaign.status === filterStatus
    const matchesSearch = campaign.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         campaign.advertiser.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const totalBudget = campaigns.reduce((sum, campaign) => sum + campaign.budget, 0)
  const totalSpent = campaigns.reduce((sum, campaign) => sum + campaign.spent, 0)
  const totalImpressions = campaigns.reduce((sum, campaign) => sum + campaign.impressions, 0)
  const totalClicks = campaigns.reduce((sum, campaign) => sum + campaign.clicks, 0)
  const averageCTR = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100'
      case 'paused': return 'text-yellow-600 bg-yellow-100'
      case 'pending': return 'text-blue-600 bg-blue-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      case 'completed': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'low': return 'text-green-600 bg-green-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const handleStatusChange = (campaignId: string, newStatus: AdCampaign['status']) => {
    // In production, this would make an API call
    console.log(`Changing campaign ${campaignId} status to ${newStatus}`)
  }

  const handleDeleteCampaign = (campaignId: string) => {
    // In production, this would make an API call
    console.log(`Deleting campaign ${campaignId}`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Ad Manager</h2>
            <p className="text-gray-600">Manage and monitor advertising campaigns</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <MegaphoneIcon className="w-5 h-5 inline mr-2" />
            Create Campaign
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CurrencyDollarIcon className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Budget</p>
              <p className="text-2xl font-semibold text-gray-900">${totalBudget.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ChartBarIcon className="h-8 w-8 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Spent</p>
              <p className="text-2xl font-semibold text-gray-900">${totalSpent.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <EyeIcon className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Impressions</p>
              <p className="text-2xl font-semibold text-gray-900">{totalImpressions.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <UserGroupIcon className="h-8 w-8 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Average CTR</p>
              <p className="text-2xl font-semibold text-gray-900">{averageCTR.toFixed(2)}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              Search Campaigns
            </label>
            <input
              type="text"
              id="search"
              placeholder="Search by title or advertiser..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Status
            </label>
            <select
              id="status-filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Campaigns ({filteredCampaigns.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Campaign
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Advertiser
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Budget/Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCampaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{campaign.title}</div>
                      <div className="text-sm text-gray-500">{campaign.adType}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.advertiser}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>${campaign.spent.toLocaleString()} / ${campaign.budget.toLocaleString()}</div>
                    <div className="text-xs text-gray-500">
                      {((campaign.spent / campaign.budget) * 100).toFixed(1)}% spent
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>Impressions: {campaign.impressions.toLocaleString()}</div>
                    <div>Clicks: {campaign.clicks.toLocaleString()}</div>
                    <div>CTR: {campaign.ctr.toFixed(2)}%</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(campaign.priority)}`}>
                      {campaign.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setSelectedCampaign(campaign)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <EyeIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => console.log('Edit campaign', campaign.id)}
                        className="text-green-600 hover:text-green-900"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteCampaign(campaign.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Campaign Detail Modal */}
      {selectedCampaign && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Campaign Details</h3>
                <button
                  onClick={() => setSelectedCampaign(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="w-6 h-6" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Campaign Information</h4>
                  <dl className="space-y-2">
                    <div>
                      <dt className="text-sm text-gray-500">Title</dt>
                      <dd className="text-sm text-gray-900">{selectedCampaign.title}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Advertiser</dt>
                      <dd className="text-sm text-gray-900">{selectedCampaign.advertiser}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Ad Type</dt>
                      <dd className="text-sm text-gray-900">{selectedCampaign.adType}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Target Audience</dt>
                      <dd className="text-sm text-gray-900">{selectedCampaign.targetAudience}</dd>
                    </div>
                  </dl>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Performance Metrics</h4>
                  <dl className="space-y-2">
                    <div>
                      <dt className="text-sm text-gray-500">Budget</dt>
                      <dd className="text-sm text-gray-900">${selectedCampaign.budget.toLocaleString()}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Spent</dt>
                      <dd className="text-sm text-gray-900">${selectedCampaign.spent.toLocaleString()}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Impressions</dt>
                      <dd className="text-sm text-gray-900">{selectedCampaign.impressions.toLocaleString()}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Clicks</dt>
                      <dd className="text-sm text-gray-900">{selectedCampaign.clicks.toLocaleString()}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">CTR</dt>
                      <dd className="text-sm text-gray-900">{selectedCampaign.ctr.toFixed(2)}%</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">CPC</dt>
                      <dd className="text-sm text-gray-900">${selectedCampaign.cpc.toFixed(2)}</dd>
                    </div>
                  </dl>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setSelectedCampaign(null)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Close
                </button>
                <button
                  onClick={() => console.log('Edit campaign', selectedCampaign.id)}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  Edit Campaign
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
