'use client'

import { 
  ArrowTrendingUpIcon, 
  ArrowTrendingDownIcon, 
  MinusIcon,
  CurrencyDollarIcon,
  HomeIcon,
  ClockIcon,
  BuildingOfficeIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'
import { MarketSummary as MarketSummaryType } from '../../types/news'

interface MarketSummaryProps {
  data: MarketSummaryType
  className?: string
}

export function MarketSummary({ data, className = '' }: MarketSummaryProps) {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <ArrowTrendingUpIcon className="w-5 h-5 text-green-600" />
      case 'down':
        return <ArrowTrendingDownIcon className="w-5 h-5 text-red-600" />
      case 'stable':
        return <MinusIcon className="w-5 h-5 text-gray-600" />
      default:
        return <MinusIcon className="w-5 h-5 text-gray-600" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600'
      case 'down':
        return 'text-red-600'
      case 'stable':
        return 'text-gray-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTrendText = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'Up'
      case 'down':
        return 'Down'
      case 'stable':
        return 'Stable'
      default:
        return 'Stable'
    }
  }

  const formatPercentage = (value: number) => {
    const sign = value >= 0 ? '+' : ''
    return `${sign}${value.toFixed(1)}%`
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Market Summary</h2>
        <div className="flex items-center space-x-2">
          {getTrendIcon(data.overallTrend)}
          <span className={`font-semibold ${getTrendColor(data.overallTrend)}`}>
            {getTrendText(data.overallTrend)}
          </span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Price Change */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
          <div className="flex items-center space-x-2 mb-2">
            <CurrencyDollarIcon className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Price Change</span>
          </div>
          <div className="text-2xl font-bold text-blue-900">
            {formatPercentage(data.priceChange)}
          </div>
          <p className="text-xs text-blue-600 mt-1">vs. last month</p>
        </div>

        {/* Volume Change */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
          <div className="flex items-center space-x-2 mb-2">
            <ChartBarIcon className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-700">Sales Volume</span>
          </div>
          <div className="text-2xl font-bold text-green-900">
            {formatPercentage(data.volumeChange)}
          </div>
          <p className="text-xs text-green-600 mt-1">vs. last month</p>
        </div>

        {/* Days on Market */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200">
          <div className="flex items-center space-x-2 mb-2">
            <ClockIcon className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-medium text-purple-700">Days on Market</span>
          </div>
          <div className="text-2xl font-bold text-purple-900">
            {data.daysOnMarket}
          </div>
          <p className="text-xs text-purple-600 mt-1">average</p>
        </div>

        {/* Mortgage Rate */}
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl border border-orange-200">
          <div className="flex items-center space-x-2 mb-2">
            <HomeIcon className="w-5 h-5 text-orange-600" />
            <span className="text-sm font-medium text-orange-700">Mortgage Rate</span>
          </div>
          <div className="text-2xl font-bold text-orange-900">
            {data.mortgageRate}%
          </div>
          <div className={`text-sm ${data.mortgageRateChange >= 0 ? 'text-red-600' : 'text-green-600'}`}>
            {formatPercentage(data.mortgageRateChange)}
          </div>
        </div>
      </div>

      {/* Market Status */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Market Status</h3>
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Inventory Level:</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
              {data.inventoryLevel}
            </span>
          </div>
        </div>
      </div>

      {/* Hot and Slow Markets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hot Markets */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <ArrowTrendingUpIcon className="w-5 h-5 text-green-600 mr-2" />
            Hot Markets
          </h3>
          <div className="space-y-2">
            {data.hotMarkets.map((market, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <span className="text-sm font-medium text-green-800">{market}</span>
                <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                  Active
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Slow Markets */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
            <ArrowTrendingDownIcon className="w-5 h-5 text-red-600 mr-2" />
            Slow Markets
          </h3>
          <div className="space-y-2">
            {data.slowMarkets.map((market, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                <span className="text-sm font-medium text-red-800">{market}</span>
                <span className="text-xs text-red-600 bg-red-100 px-2 py-1 rounded-full">
                  Slow
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Insights */}
      <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">Market Insights</h4>
        <div className="text-sm text-blue-800 space-y-1">
          {data.overallTrend === 'up' && (
            <p>• Market showing positive momentum with increasing prices and sales volume</p>
          )}
          {data.overallTrend === 'down' && (
            <p>• Market experiencing downward pressure with declining prices and sales volume</p>
          )}
          {data.overallTrend === 'stable' && (
            <p>• Market maintaining stability with consistent prices and moderate activity</p>
          )}
          {data.daysOnMarket < 30 && (
            <p>• Properties selling quickly, indicating strong buyer demand</p>
          )}
          {data.daysOnMarket > 60 && (
            <p>• Properties taking longer to sell, suggesting buyer hesitation</p>
          )}
          {data.mortgageRateChange < 0 && (
            <p>• Declining mortgage rates improving affordability for buyers</p>
          )}
          {data.mortgageRateChange > 0 && (
            <p>• Rising mortgage rates may impact buyer purchasing power</p>
          )}
        </div>
      </div>
    </div>
  )
}
