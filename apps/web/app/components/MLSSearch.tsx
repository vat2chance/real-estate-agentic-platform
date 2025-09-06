'use client'

import { useState, useEffect } from 'react'
import {
  MagnifyingGlassIcon, MapPinIcon, HomeIcon, BuildingOffice2Icon,
  CurrencyDollarIcon, AdjustmentsHorizontalIcon, XMarkIcon,
  HeartIcon, ShareIcon, PhoneIcon, EnvelopeIcon, CalendarDaysIcon,
  StarIcon, EyeIcon, ArrowTrendingUpIcon, FireIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'
import { mlsApi, mockMLSApi, type MLSListing, type MLSSearchFilters, type MLSSearchResponse } from '../services/mlsApi'



interface MLSSearchProps {
  onListingSelect?: (listing: MLSListing) => void
}

export default function MLSSearch({ onListingSelect }: MLSSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [listings, setListings] = useState<MLSListing[]>([])
  const [filteredListings, setFilteredListings] = useState<MLSListing[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedListing, setSelectedListing] = useState<MLSListing | null>(null)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    beds: '',
    baths: '',
    propertyType: '',
    listingType: 'all' as 'all' | 'sale' | 'rental',
    status: 'active' as 'active' | 'pending' | 'sold' | 'rented'
  })
  const [showFilters, setShowFilters] = useState(false)

  // Use mock API for development, real API for production
  const api = process.env.NODE_ENV === 'production' ? mlsApi : mockMLSApi

  useEffect(() => {
    // Load initial data
    loadInitialData()
  }, [])

  const loadInitialData = async () => {
    try {
      setLoading(true)
      const response = await api.getRecentListings(20)
      setListings(response)
      setFilteredListings(response)
    } catch (error) {
      console.error('Failed to load MLS data:', error)
      // Fallback to mock data if API fails
      const response = await mockMLSApi.getRecentListings(20)
      setListings(response)
      setFilteredListings(response)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    setLoading(true)
    try {
      const searchFilters: MLSSearchFilters = {
        query: searchQuery || undefined,
        minPrice: filters.minPrice ? parseInt(filters.minPrice) : undefined,
        maxPrice: filters.maxPrice ? parseInt(filters.maxPrice) : undefined,
        beds: filters.beds ? parseInt(filters.beds) : undefined,
        baths: filters.baths ? parseFloat(filters.baths) : undefined,
        propertyType: filters.propertyType || undefined,
        listingType: filters.listingType === 'all' ? undefined : filters.listingType,
        status: filters.status,
        page: 1,
        limit: 50
      }

      const response = await api.searchListings(searchFilters)
      setFilteredListings(response.listings)
    } catch (error) {
      console.error('MLS search failed:', error)
      // Fallback to local filtering if API fails
      const filtered = listings.filter(listing => {
        const matchesQuery = searchQuery === '' || 
          listing.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
          listing.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          listing.mlsNumber.toLowerCase().includes(searchQuery.toLowerCase())
        
        const matchesPrice = (!filters.minPrice || listing.price >= parseInt(filters.minPrice)) &&
                           (!filters.maxPrice || listing.price <= parseInt(filters.maxPrice))
        
        const matchesBeds = !filters.beds || listing.beds >= parseInt(filters.beds)
        const matchesBaths = !filters.baths || listing.baths >= parseFloat(filters.baths)
        const matchesType = !filters.propertyType || listing.propertyType === filters.propertyType
        const matchesListingType = filters.listingType === 'all' || listing.listingType === filters.listingType
        const matchesStatus = listing.status === filters.status

        return matchesQuery && matchesPrice && matchesBeds && matchesBaths && 
               matchesType && matchesListingType && matchesStatus
      })
      
      setFilteredListings(filtered)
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

  const clearFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      beds: '',
      baths: '',
      propertyType: '',
      listingType: 'all',
      status: 'active'
    })
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">MLS Property Search</h2>
        <p className="text-gray-600">Search the latest MLS listings with advanced filters</p>
      </div>

      {/* Search Bar */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by address, city, or MLS number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-200 disabled:opacity-50"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="bg-gray-100 text-gray-700 px-4 py-3 rounded-xl hover:bg-gray-200 transition-colors"
        >
          <AdjustmentsHorizontalIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-gray-50 rounded-xl p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Beds</label>
              <select
                value={filters.beds}
                onChange={(e) => setFilters({...filters, beds: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
                <option value="5">5+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Baths</label>
              <select
                value={filters.baths}
                onChange={(e) => setFilters({...filters, baths: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="">Any</option>
                <option value="1">1+</option>
                <option value="1.5">1.5+</option>
                <option value="2">2+</option>
                <option value="2.5">2.5+</option>
                <option value="3">3+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={filters.propertyType}
                onChange={(e) => setFilters({...filters, propertyType: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="">Any</option>
                <option value="Single Family">Single Family</option>
                <option value="Condo">Condo</option>
                <option value="Townhouse">Townhouse</option>
                <option value="Apartment">Apartment</option>
              </select>
            </div>
          </div>
          
          <div className="flex gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Listing Type</label>
              <select
                value={filters.listingType}
                onChange={(e) => setFilters({...filters, listingType: e.target.value as any})}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="all">All</option>
                <option value="sale">For Sale</option>
                <option value="rental">For Rent</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value as any})}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              >
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="sold">Sold</option>
                <option value="rented">Rented</option>
              </select>
            </div>
            
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            {filteredListings.length} Properties Found
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <EyeIcon className="w-4 h-4" />
            <span>MLS Data</span>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500 mx-auto"></div>
            <p className="mt-2 text-gray-600">Searching MLS database...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredListings.map((listing) => (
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
                      MLS: {listing.mlsNumber}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900 text-lg">{listing.address}</h4>
                      <p className="text-gray-600">{listing.city}, {listing.state} {listing.zipCode}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">{formatPrice(listing.price, listing.listingType)}</p>
                      <p className="text-sm text-gray-500">{listing.daysOnMarket} days on market</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6 mb-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <HomeIcon className="w-4 h-4 mr-1" />
                      {listing.beds} beds
                    </span>
                    <span className="flex items-center">
                      <BuildingOffice2Icon className="w-4 h-4 mr-1" />
                      {listing.baths} baths
                    </span>
                    <span>{listing.sqft.toLocaleString()} sqft</span>
                  </div>

                  <p className="text-gray-700 text-sm mb-4 line-clamp-2">{listing.description}</p>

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
                      <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors">
                        <ShareIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredListings.length === 0 && (
          <div className="text-center py-8">
            <MagnifyingGlassIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        )}
      </div>
    </div>
  )
}

