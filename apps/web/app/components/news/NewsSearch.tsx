'use client'

import { useState } from 'react'
import { Button } from '../ui/Button'
import { 
  MagnifyingGlassIcon, 
  FunnelIcon,
  XMarkIcon,
  CalendarIcon,
  MapPinIcon,
  TagIcon,
  CheckBadgeIcon,
  SparklesIcon,
  ArrowTrendingUpIcon,
  FireIcon
} from '@heroicons/react/24/outline'
import { NewsSearchFilters, NewsCategory } from '../../types/news'

interface NewsSearchProps {
  onSearch: (filters: NewsSearchFilters) => void
  onClearFilters?: () => void
  totalResults?: number
  loading?: boolean
}

export function NewsSearch({ 
  onSearch, 
  onClearFilters, 
  totalResults = 0,
  loading = false 
}: NewsSearchProps) {
  const [filters, setFilters] = useState<NewsSearchFilters>({
    query: '',
    category: [],
    location: '',
    dateRange: 'week',
    sentiment: [],
    marketImpact: [],
    featured: false,
    trending: false,
    tags: [],
    source: [],
    author: ''
  })
  const [isExpanded, setIsExpanded] = useState(false)

  const handleFilterChange = (key: keyof NewsSearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleCategoryToggle = (category: NewsCategory) => {
    setFilters(prev => ({
      ...prev,
      category: prev.category?.includes(category)
        ? prev.category.filter(c => c !== category)
        : [...(prev.category || []), category]
    }))
  }

  const handleSentimentToggle = (sentiment: 'positive' | 'negative' | 'neutral') => {
    setFilters(prev => ({
      ...prev,
      sentiment: prev.sentiment?.includes(sentiment)
        ? prev.sentiment.filter(s => s !== sentiment)
        : [...(prev.sentiment || []), sentiment]
    }))
  }

  const handleMarketImpactToggle = (impact: 'high' | 'medium' | 'low') => {
    setFilters(prev => ({
      ...prev,
      marketImpact: prev.marketImpact?.includes(impact)
        ? prev.marketImpact.filter(i => i !== impact)
        : [...(prev.marketImpact || []), impact]
    }))
  }

  const handleSearch = () => {
    onSearch(filters)
  }

  const handleClearFilters = () => {
    const clearedFilters: NewsSearchFilters = {
      query: '',
      category: [],
      location: '',
      dateRange: 'week',
      sentiment: [],
      marketImpact: [],
      featured: false,
      trending: false,
      tags: [],
      source: [],
      author: ''
    }
    setFilters(clearedFilters)
    onClearFilters?.()
  }

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== '' && value !== 'week' && value !== false && 
    (Array.isArray(value) ? value.length > 0 : true)
  )

  const categories: NewsCategory[] = [
    'market-trends',
    'mortgage-rates',
    'investment',
    'luxury-real-estate',
    'commercial-real-estate',
    'new-construction',
    'foreclosures',
    'rental-market',
    'government-policy',
    'technology',
    'sustainability',
    'international',
    'local-market',
    'agent-news',
    'company-news',
    'legal-updates'
  ]

  const quickFilters = [
    {
      label: 'Breaking News',
      onClick: () => setFilters(prev => ({ ...prev, dateRange: 'today' }))
    },
    {
      label: 'Market Trends',
      onClick: () => setFilters(prev => ({ 
        ...prev, 
        category: [...(prev.category || []), 'market-trends'] 
      }))
    },
    {
      label: 'Mortgage Updates',
      onClick: () => setFilters(prev => ({ 
        ...prev, 
        category: [...(prev.category || []), 'mortgage-rates'] 
      }))
    },
    {
      label: 'Featured Articles',
      onClick: () => setFilters(prev => ({ ...prev, featured: true }))
    },
    {
      label: 'Trending Now',
      onClick: () => setFilters(prev => ({ ...prev, trending: true }))
    },
    {
      label: 'High Impact',
      onClick: () => setFilters(prev => ({ 
        ...prev, 
        marketImpact: [...(prev.marketImpact || []), 'high'] 
      }))
    }
  ]

  const getCategoryDisplayName = (category: NewsCategory): string => {
    const displayNames: Record<NewsCategory, string> = {
      'market-trends': 'Market Trends',
      'mortgage-rates': 'Mortgage Rates',
      'investment': 'Investment',
      'luxury-real-estate': 'Luxury Real Estate',
      'commercial-real-estate': 'Commercial Real Estate',
      'new-construction': 'New Construction',
      'foreclosures': 'Foreclosures',
      'rental-market': 'Rental Market',
      'government-policy': 'Government Policy',
      'technology': 'Technology',
      'sustainability': 'Sustainability',
      'international': 'International',
      'local-market': 'Local Market',
      'agent-news': 'Agent News',
      'company-news': 'Company News',
      'legal-updates': 'Legal Updates'
    }
    return displayNames[category] || category
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Real Estate News</h2>
          {totalResults > 0 && (
            <p className="text-gray-600 mt-1">{totalResults.toLocaleString()} articles found</p>
          )}
        </div>
        <div className="flex items-center space-x-3">
          {hasActiveFilters && (
            <Button
              variant="outline"
              onClick={handleClearFilters}
              className="text-red-600 border-red-200 hover:bg-red-50"
            >
              <XMarkIcon className="h-4 w-4 mr-2" />
              Clear All
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => setIsExpanded(!isExpanded)}
            className={`flex items-center space-x-2 ${isExpanded ? 'bg-blue-50 border-blue-200 text-blue-700' : ''}`}
          >
            <FunnelIcon className="h-5 w-5" />
            <span>Advanced Filters</span>
          </Button>
        </div>
      </div>

      {/* Basic Search */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search news articles..."
            value={filters.query || ''}
            onChange={(e) => handleFilterChange('query', e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div className="relative">
          <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <select
            value={filters.dateRange || 'week'}
            onChange={(e) => handleFilterChange('dateRange', e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>

        <Button 
          onClick={handleSearch} 
          disabled={loading}
          className="w-full md:w-auto"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
          ) : (
            <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
          )}
          {loading ? 'Searching...' : 'Search News'}
        </Button>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {quickFilters.map((filter, index) => (
          <button
            key={index}
            onClick={filter.onClick}
            className="px-3 py-1 text-sm bg-blue-50 text-blue-700 rounded-full hover:bg-blue-100 transition-colors border border-blue-200"
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Advanced Filters */}
      {isExpanded && (
        <div className="border-t border-gray-200 pt-6 space-y-6">
          {/* Categories */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">News Categories</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {categories.map((category) => (
                <label key={category} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.category?.includes(category) || false}
                    onChange={() => handleCategoryToggle(category)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{getCategoryDisplayName(category)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Location and Author */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <div className="relative">
                <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="City, state, or region"
                  value={filters.location || ''}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Author</label>
              <div className="relative">
                <TagIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Author name"
                  value={filters.author || ''}
                  onChange={(e) => handleFilterChange('author', e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Sentiment and Market Impact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Market Sentiment</label>
              <div className="space-y-2">
                {(['positive', 'negative', 'neutral'] as const).map((sentiment) => (
                  <label key={sentiment} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.sentiment?.includes(sentiment) || false}
                      onChange={() => handleSentimentToggle(sentiment)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700 capitalize">{sentiment}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Market Impact</label>
              <div className="space-y-2">
                {(['high', 'medium', 'low'] as const).map((impact) => (
                  <label key={impact} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.marketImpact?.includes(impact) || false}
                      onChange={() => handleMarketImpactToggle(impact)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700 capitalize">{impact}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Special Features */}
          <div className="flex items-center space-x-6">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.featured || false}
                onChange={(e) => handleFilterChange('featured', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <SparklesIcon className="h-4 w-4 text-yellow-600" />
              <span className="text-sm text-gray-700">Featured Articles Only</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.trending || false}
                onChange={(e) => handleFilterChange('trending', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <ArrowTrendingUpIcon className="h-4 w-4 text-green-600" />
              <span className="text-sm text-gray-700">Trending Articles Only</span>
            </label>
          </div>
        </div>
      )}
    </div>
  )
}
