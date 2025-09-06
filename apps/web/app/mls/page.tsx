'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../components/layout/Navigation'
import MLSSearch from '../components/MLSSearch'
import {
  MagnifyingGlassIcon, MapPinIcon, HomeIcon, BuildingOffice2Icon,
  CurrencyDollarIcon, AdjustmentsHorizontalIcon, EyeIcon, FireIcon,
  StarIcon, ArrowTrendingUpIcon, CalendarDaysIcon, UserGroupIcon,
  HeartIcon, ShareIcon, PhoneIcon, EnvelopeIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'
import { mlsApi, mockMLSApi, type MLSListing } from '../services/mlsApi'

export default function MLSPage() {
  const [activeTab, setActiveTab] = useState<'search' | 'featured' | 'recent' | 'analytics'>('search')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              MLS Property Database
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access the latest MLS listings with advanced search capabilities, market analytics, and professional tools for real estate professionals.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Listings</p>
                  <p className="text-2xl font-bold text-gray-900">1,247</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-xl">
                  <HomeIcon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-green-600">
                <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
                <span>+12% from last month</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Listings</p>
                  <p className="text-2xl font-bold text-gray-900">892</p>
                </div>
                <div className="bg-green-100 p-3 rounded-xl">
                  <EyeIcon className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-green-600">
                <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
                <span>+8% from last month</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg. Days on Market</p>
                  <p className="text-2xl font-bold text-gray-900">23</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-xl">
                  <CalendarDaysIcon className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-red-600">
                <ArrowTrendingUpIcon className="w-4 h-4 mr-1 transform rotate-180" />
                <span>-5% from last month</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Agents</p>
                  <p className="text-2xl font-bold text-gray-900">156</p>
                </div>
                <div className="bg-pink-100 p-3 rounded-xl">
                  <UserGroupIcon className="w-6 h-6 text-pink-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-green-600">
                <ArrowTrendingUpIcon className="w-4 h-4 mr-1" />
                <span>+3% from last month</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl border border-gray-200 mb-8">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                <button
                  onClick={() => setActiveTab('search')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'search'
                      ? 'border-pink-500 text-pink-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <MagnifyingGlassIcon className="w-5 h-5" />
                    <span>Search Listings</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('featured')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'featured'
                      ? 'border-pink-500 text-pink-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <StarIcon className="w-5 h-5" />
                    <span>Featured Properties</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('recent')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'recent'
                      ? 'border-pink-500 text-pink-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <FireIcon className="w-5 h-5" />
                    <span>Recent Listings</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'analytics'
                      ? 'border-pink-500 text-pink-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <ArrowTrendingUpIcon className="w-5 h-5" />
                    <span>Market Analytics</span>
                  </div>
                </button>
              </nav>
            </div>

            <div className="p-6">
              {activeTab === 'search' && (
                <MLSSearch />
              )}
              
              {activeTab === 'featured' && (
                <FeaturedListings />
              )}
              
              {activeTab === 'recent' && (
                <RecentListings />
              )}
              
              {activeTab === 'analytics' && (
                <MarketAnalytics />
              )}
            </div>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="bg-blue-100 p-3 rounded-xl w-fit mb-4">
                <MagnifyingGlassIcon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Advanced Search</h3>
              <p className="text-gray-600">Powerful filters for price, location, property type, and more to find exactly what you're looking for.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="bg-green-100 p-3 rounded-xl w-fit mb-4">
                <MapPinIcon className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Location Intelligence</h3>
              <p className="text-gray-600">Detailed neighborhood information, school districts, and local amenities for informed decisions.</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <div className="bg-purple-100 p-3 rounded-xl w-fit mb-4">
                <ArrowTrendingUpIcon className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Market Insights</h3>
              <p className="text-gray-600">Real-time market data, price trends, and comparative analysis to stay ahead of the market.</p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Ready to Access Professional MLS Data?</h2>
            <p className="text-pink-100 mb-6 max-w-2xl mx-auto">
              Join thousands of real estate professionals who trust our MLS integration for accurate, up-to-date property information.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-pink-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-pink-600 transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Featured Listings Component
function FeaturedListings() {
  const [listings, setListings] = useState<MLSListing[]>([])
  const [loading, setLoading] = useState(true)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  useEffect(() => {
    loadFeaturedListings()
  }, [])

  const loadFeaturedListings = async () => {
    try {
      setLoading(true)
      const api = process.env.NODE_ENV === 'production' ? mlsApi : mockMLSApi
      const response = await api.getFeaturedListings(12)
      setListings(response)
    } catch (error) {
      console.error('Failed to load featured listings:', error)
      const response = await mockMLSApi.getFeaturedListings(12)
      setListings(response)
    } finally {
      setLoading(false)
    }
  }

  const handleFavorite = (listingId: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(listingId)) {
      newFavorites.delete(listingId)
    } else {
      newFavorites.add(listingId)
    }
    setFavorites(newFavorites)
  }

  const formatPrice = (price: number, type: 'sale' | 'rental') => {
    if (type === 'rental') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price) + '/month'
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading featured properties...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Featured Properties</h3>
        <p className="text-gray-600">Premium listings handpicked by our team</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <div key={listing.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <img 
                src={listing.images[0]} 
                alt={listing.address}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  listing.listingType === 'sale' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-purple-500 text-white'
                }`}>
                  {listing.listingType === 'sale' ? 'For Sale' : 'For Rent'}
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => handleFavorite(listing.id)}
                  className="bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
                >
                  {favorites.has(listing.id) ? (
                    <HeartIconSolid className="w-5 h-5 text-red-500" />
                  ) : (
                    <HeartIcon className="w-5 h-5 text-gray-600" />
                  )}
                </button>
              </div>
            </div>

            <div className="p-4">
              <h4 className="font-semibold text-gray-900 text-lg mb-2">{listing.address}</h4>
              <p className="text-gray-600 text-sm mb-3">{listing.city}, {listing.state}</p>
              <p className="text-xl font-bold text-gray-900 mb-3">{formatPrice(listing.price, listing.listingType)}</p>
              
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                <span>{listing.beds} beds</span>
                <span>{listing.baths} baths</span>
                <span>{listing.sqft.toLocaleString()} sqft</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <img 
                    src={listing.agent.avatar} 
                    alt={listing.agent.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{listing.agent.name}</p>
                    <p className="text-xs text-gray-500">{listing.agent.company}</p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                    <PhoneIcon className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                    <EnvelopeIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Recent Listings Component
function RecentListings() {
  const [listings, setListings] = useState<MLSListing[]>([])
  const [loading, setLoading] = useState(true)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  useEffect(() => {
    loadRecentListings()
  }, [])

  const loadRecentListings = async () => {
    try {
      setLoading(true)
      const api = process.env.NODE_ENV === 'production' ? mlsApi : mockMLSApi
      const response = await api.getRecentListings(20)
      setListings(response)
    } catch (error) {
      console.error('Failed to load recent listings:', error)
      const response = await mockMLSApi.getRecentListings(20)
      setListings(response)
    } finally {
      setLoading(false)
    }
  }

  const handleFavorite = (listingId: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(listingId)) {
      newFavorites.delete(listingId)
    } else {
      newFavorites.add(listingId)
    }
    setFavorites(newFavorites)
  }

  const formatPrice = (price: number, type: 'sale' | 'rental') => {
    if (type === 'rental') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price) + '/month'
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading recent listings...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Recent Listings</h3>
        <p className="text-gray-600">Latest properties added to the MLS</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <div key={listing.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <img 
                src={listing.images[0]} 
                alt={listing.address}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  listing.listingType === 'sale' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-purple-500 text-white'
                }`}>
                  {listing.listingType === 'sale' ? 'For Sale' : 'For Rent'}
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => handleFavorite(listing.id)}
                  className="bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
                >
                  {favorites.has(listing.id) ? (
                    <HeartIconSolid className="w-5 h-5 text-red-500" />
                  ) : (
                    <HeartIcon className="w-5 h-5 text-gray-600" />
                  )}
                </button>
              </div>
              <div className="absolute bottom-4 right-4">
                <span className="bg-black/50 text-white px-2 py-1 rounded text-xs">
                  {listing.daysOnMarket} days
                </span>
              </div>
            </div>

            <div className="p-4">
              <h4 className="font-semibold text-gray-900 text-lg mb-2">{listing.address}</h4>
              <p className="text-gray-600 text-sm mb-3">{listing.city}, {listing.state}</p>
              <p className="text-xl font-bold text-gray-900 mb-3">{formatPrice(listing.price, listing.listingType)}</p>
              
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                <span>{listing.beds} beds</span>
                <span>{listing.baths} baths</span>
                <span>{listing.sqft.toLocaleString()} sqft</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <img 
                    src={listing.agent.avatar} 
                    alt={listing.agent.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{listing.agent.name}</p>
                    <p className="text-xs text-gray-500">{listing.agent.company}</p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                    <PhoneIcon className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                    <EnvelopeIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Market Analytics Component
function MarketAnalytics() {
  const [marketStats, setMarketStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMarketStats()
  }, [])

  const loadMarketStats = async () => {
    try {
      setLoading(true)
      const api = process.env.NODE_ENV === 'production' ? mlsApi : mockMLSApi
      const stats = await api.getMarketStats('San Francisco', 'CA')
      setMarketStats(stats)
    } catch (error) {
      console.error('Failed to load market stats:', error)
      // Mock market stats
      setMarketStats({
        totalListings: 1247,
        activeListings: 892,
        avgDaysOnMarket: 23,
        avgPrice: 850000,
        priceChange: 5.2,
        inventoryChange: 12,
        marketTrend: 'up',
        topNeighborhoods: [
          { name: 'Pacific Heights', avgPrice: 1200000, listings: 45 },
          { name: 'Marina District', avgPrice: 950000, listings: 38 },
          { name: 'North Beach', avgPrice: 780000, listings: 52 }
        ]
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading market analytics...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Market Analytics</h3>
        <p className="text-gray-600">Comprehensive market insights and trends</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Market Overview</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Average Price</span>
              <span className="font-semibold text-gray-900">
                ${marketStats?.avgPrice?.toLocaleString() || 'N/A'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Price Change (YoY)</span>
              <span className={`font-semibold ${marketStats?.priceChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {marketStats?.priceChange > 0 ? '+' : ''}{marketStats?.priceChange}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Inventory Change</span>
              <span className={`font-semibold ${marketStats?.inventoryChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {marketStats?.inventoryChange > 0 ? '+' : ''}{marketStats?.inventoryChange}%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Top Neighborhoods</h4>
          <div className="space-y-3">
            {marketStats?.topNeighborhoods?.map((neighborhood: any, index: number) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-gray-600">{neighborhood.name}</span>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">
                    ${neighborhood.avgPrice.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-500">
                    {neighborhood.listings} listings
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Market Trend</h4>
        <div className="text-center">
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mx-auto mb-4 ${
            marketStats?.marketTrend === 'up' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
          }`}>
            <ArrowTrendingUpIcon className={`w-8 h-8 ${marketStats?.marketTrend === 'down' ? 'transform rotate-180' : ''}`} />
          </div>
          <p className="text-gray-600">
            The market is trending {marketStats?.marketTrend === 'up' ? 'upward' : 'downward'} with 
            {marketStats?.priceChange > 0 ? ' increasing' : ' decreasing'} prices and 
            {marketStats?.inventoryChange > 0 ? ' growing' : ' shrinking'} inventory.
          </p>
        </div>
      </div>
    </div>
  )
}

