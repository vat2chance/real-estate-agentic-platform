'use client';

import { useState, useEffect } from 'react';
import {
  ChartBarIcon,
  EyeIcon,
  CursorArrowRaysIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  CalendarIcon,
  FunnelIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface AnalyticsData {
  totalMetrics: {
    impressions: number;
    clicks: number;
    conversions: number;
    spend: number;
    ctr: number;
    cpm: number;
    cpc: number;
    cpa: number;
    reach: number;
    frequency: number;
  };
  timeSeries: Array<{
    date: string;
    impressions: number;
    clicks: number;
    conversions: number;
    spend: number;
    ctr: number;
  }>;
  placementPerformance: Array<{
    placement: string;
    metrics: {
      impressions: number;
      clicks: number;
      conversions: number;
      spend: number;
      ctr: number;
      cpm: number;
    };
  }>;
  demographics: {
    ageGroups: Record<string, number>;
    genders: Record<string, number>;
    locations: Record<string, number>;
    devices: Record<string, number>;
  };
}

interface AnalyticsDashboardProps {
  campaignId?: string;
  advertiserId?: string;
  dateRange?: {
    startDate: string;
    endDate: string;
  };
}

export default function AnalyticsDashboard({ 
  campaignId, 
  advertiserId, 
  dateRange 
}: AnalyticsDashboardProps) {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMetric, setSelectedMetric] = useState('impressions');
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  // Mock data for demonstration
  const mockData: AnalyticsData = {
    totalMetrics: {
      impressions: 125000,
      clicks: 3125,
      conversions: 156,
      spend: 8750,
      ctr: 2.5,
      cpm: 70,
      cpc: 2.8,
      cpa: 56.1,
      reach: 45000,
      frequency: 2.78
    },
    timeSeries: [
      { date: '2024-01-01', impressions: 5000, clicks: 125, conversions: 6, spend: 350, ctr: 2.5 },
      { date: '2024-01-02', impressions: 5200, clicks: 130, conversions: 7, spend: 364, ctr: 2.5 },
      { date: '2024-01-03', impressions: 4800, clicks: 120, conversions: 5, spend: 336, ctr: 2.5 },
      { date: '2024-01-04', impressions: 5500, clicks: 138, conversions: 8, spend: 385, ctr: 2.5 },
      { date: '2024-01-05', impressions: 6000, clicks: 150, conversions: 9, spend: 420, ctr: 2.5 },
      { date: '2024-01-06', impressions: 5800, clicks: 145, conversions: 7, spend: 406, ctr: 2.5 },
      { date: '2024-01-07', impressions: 6200, clicks: 155, conversions: 8, spend: 434, ctr: 2.5 }
    ],
    placementPerformance: [
      { placement: 'Homepage Hero', metrics: { impressions: 45000, clicks: 1125, conversions: 56, spend: 3150, ctr: 2.5, cpm: 70 } },
      { placement: 'Homepage Sidebar', metrics: { impressions: 35000, clicks: 875, conversions: 44, spend: 2450, ctr: 2.5, cpm: 70 } },
      { placement: 'Property Detail', metrics: { impressions: 25000, clicks: 625, conversions: 31, spend: 1750, ctr: 2.5, cpm: 70 } },
      { placement: 'Mobile Banner', metrics: { impressions: 20000, clicks: 500, conversions: 25, spend: 1400, ctr: 2.5, cpm: 70 } }
    ],
    demographics: {
      ageGroups: { '18-24': 15, '25-34': 35, '35-44': 30, '45-54': 15, '55+': 5 },
      genders: { 'male': 60, 'female': 40 },
      locations: { 'US': 80, 'CA': 10, 'UK': 5, 'Other': 5 },
      devices: { 'desktop': 40, 'mobile': 50, 'tablet': 10 }
    }
  };

  useEffect(() => {
    loadAnalyticsData();
  }, [campaignId, advertiserId, dateRange, selectedPeriod]);

  const loadAnalyticsData = async () => {
    setLoading(true);
    setError(null);

    try {
      // In a real app, this would call the backend API
      // const response = await fetch(`/api/v1/advertising/analytics/${campaignId || 'platform'}?period=${selectedPeriod}`);
      // const analyticsData = await response.json();
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setData(mockData);
    } catch (err) {
      setError('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getMetricChange = (current: number, previous: number) => {
    if (previous === 0) return { change: 0, isPositive: true };
    const change = ((current - previous) / previous) * 100;
    return { change: Math.abs(change), isPositive: change >= 0 };
  };

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-center">
          <div className="text-red-600">{error}</div>
          <button
            onClick={loadAnalyticsData}
            className="ml-4 text-red-600 hover:text-red-800"
          >
            <ArrowPathIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
          <p className="text-gray-600">Campaign performance and insights</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button
            onClick={loadAnalyticsData}
            className="p-2 text-gray-600 hover:text-gray-800"
          >
            <ArrowPathIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Impressions</p>
              <p className="text-2xl font-bold text-gray-900">{formatNumber(data.totalMetrics.impressions)}</p>
            </div>
            <EyeIcon className="h-8 w-8 text-blue-600" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">+12.5%</span>
            <span className="text-gray-500 ml-1">vs last period</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Clicks</p>
              <p className="text-2xl font-bold text-gray-900">{formatNumber(data.totalMetrics.clicks)}</p>
            </div>
            <CursorArrowRaysIcon className="h-8 w-8 text-green-600" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">+8.3%</span>
            <span className="text-gray-500 ml-1">vs last period</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">CTR</p>
              <p className="text-2xl font-bold text-gray-900">{data.totalMetrics.ctr}%</p>
            </div>
            <ChartBarIcon className="h-8 w-8 text-purple-600" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowDownIcon className="h-4 w-4 text-red-500 mr-1" />
            <span className="text-red-600">-2.1%</span>
            <span className="text-gray-500 ml-1">vs last period</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Spend</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(data.totalMetrics.spend)}</p>
            </div>
            <CurrencyDollarIcon className="h-8 w-8 text-yellow-600" />
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">+15.2%</span>
            <span className="text-gray-500 ml-1">vs last period</span>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Performance Over Time</h3>
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm"
          >
            <option value="impressions">Impressions</option>
            <option value="clicks">Clicks</option>
            <option value="conversions">Conversions</option>
            <option value="spend">Spend</option>
            <option value="ctr">CTR</option>
          </select>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data.timeSeries}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(value) => new Date(value).toLocaleDateString()}
              />
              <YAxis />
              <Tooltip 
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
                formatter={(value, name) => [
                  typeof value === 'number' ? formatNumber(value) : value,
                  name
                ]}
              />
              <Line 
                type="monotone" 
                dataKey={selectedMetric} 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Placement Performance */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Placement Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.placementPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="placement" 
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    typeof value === 'number' ? formatNumber(value) : value,
                    name
                  ]}
                />
                <Bar dataKey="metrics.impressions" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Demographics */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Audience Demographics</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Age Groups</h4>
              <div className="h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={Object.entries(data.demographics.ageGroups).map(([age, count]) => ({ age, count }))}
                      cx="50%"
                      cy="50%"
                      outerRadius={50}
                      dataKey="count"
                    >
                      {Object.entries(data.demographics.ageGroups).map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Devices</h4>
              <div className="space-y-2">
                {Object.entries(data.demographics.devices).map(([device, percentage]) => (
                  <div key={device} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 capitalize">{device}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">{percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Metrics Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Placement Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Placement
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
                  Conversions
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Spend
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  CPM
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.placementPerformance.map((placement, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {placement.placement}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatNumber(placement.metrics.impressions)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatNumber(placement.metrics.clicks)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {placement.metrics.ctr}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatNumber(placement.metrics.conversions)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(placement.metrics.spend)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(placement.metrics.cpm)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
