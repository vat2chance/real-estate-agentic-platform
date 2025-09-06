'use client'

import { useState } from 'react'
import { Button } from '../ui/Button'
import { 
  MagnifyingGlassIcon, 
  AdjustmentsHorizontalIcon, 
  MapPinIcon, 
  CurrencyDollarIcon, 
  HomeIcon,
  FunnelIcon,
  XMarkIcon,
  StarIcon,
  CalendarIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline'

interface SearchFilters {
  location: string
  minPrice: string
  maxPrice: string
  beds: string
  baths: string
  propertyType: string
  listingType: string
  status: string
  minSqft: string
  maxSqft: string
  yearBuilt: string
  amenities: string[]
  openHouse: boolean
  featured: boolean
}

interface PropertySearchProps {
  onSearch: (filters: SearchFilters) => void
  onClearFilters?: () => void
  totalResults?: number
  loading?: boolean
}

export function PropertySearch({ 
  onSearch, 
  onClearFilters, 
  totalResults = 0,
  loading = false 
}: PropertySearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    location: '',
    minPrice: '',
    maxPrice: '',
    beds: '',
    baths: '',
    propertyType: 'all',
    listingType: 'all',
    status: 'all',
    minSqft: '',
    maxSqft: '',
    yearBuilt: '',
    amenities: [],
    openHouse: false,
    featured: false
  })
  const [isExpanded, setIsExpanded] = useState(false)

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleAmenityToggle = (amenity: string) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }))
  }

  const handleSearch = () => {
    onSearch(filters)
  }

  const handleClearFilters = () => {
    const clearedFilters: SearchFilters = {
      location: '',
      minPrice: '',
      maxPrice: '',
      beds: '',
      baths: '',
      propertyType: 'all',
      listingType: 'all',
      status: 'all',
      minSqft: '',
      maxSqft: '',
      yearBuilt: '',
      amenities: [],
      openHouse: false,
      featured: false
    }
    setFilters(clearedFilters)
    onClearFilters?.()
  }

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== '' && value !== 'all' && value !== false && 
    (Array.isArray(value) ? value.length > 0 : true)
  )

  const quickFilters = [
    {
      label: '$300k - $500k',
      onClick: () => setFilters(prev => ({ ...prev, minPrice: '300000', maxPrice: '500000' }))
    },
    {
      label: '3+ Bed Houses',
      onClick: () => setFilters(prev => ({ ...prev, beds: '3', propertyType: 'house' }))
    },
    {
      label: 'Condos Under $400k',
      onClick: () => setFilters(prev => ({ ...prev, propertyType: 'condo', maxPrice: '400000' }))
    },
    {
      label: 'New Construction',
      onClick: () => setFilters(prev => ({ ...prev, yearBuilt: '2020' }))
    },
    {
      label: 'Open House',
      onClick: () => setFilters(prev => ({ ...prev, openHouse: true }))
    },
    {
      label: 'Featured Properties',
      onClick: () => setFilters(prev => ({ ...prev, featured: true }))
    }
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Find Your Dream Home</h2>
          {totalResults > 0 && (
            <p className="text-gray-600 mt-1">{totalResults.toLocaleString()} properties found</p>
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="relative">
          <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="City, neighborhood, or address"
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div className="relative">
          <HomeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <select
            value={filters.propertyType}
            onChange={(e) => handleFilterChange('propertyType', e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
          >
            <option value="all">All Property Types</option>
            <option value="house">House</option>
            <option value="condo">Condo</option>
            <option value="townhouse">Townhouse</option>
            <option value="land">Land</option>
            <option value="multi-unit">Multi-Unit</option>
            <option value="cottage">Cottage</option>
            <option value="villa">Villa</option>
            <option value="duplex">Duplex</option>
          </select>
        </div>

        <div className="relative">
          <BuildingOfficeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <select
            value={filters.listingType}
            onChange={(e) => handleFilterChange('listingType', e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
          >
            <option value="all">All Listings</option>
            <option value="sale">For Sale</option>
            <option value="rental">For Rent</option>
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
          {loading ? 'Searching...' : 'Search Properties'}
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
          {/* Price and Size Range */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Price</label>
              <div className="relative">
                <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="number"
                  placeholder="0"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Price</label>
              <div className="relative">
                <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="number"
                  placeholder="Any"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Min Sq Ft</label>
              <input
                type="number"
                placeholder="0"
                value={filters.minSqft}
                onChange={(e) => handleFilterChange('minSqft', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Sq Ft</label>
              <input
                type="number"
                placeholder="Any"
                value={filters.maxSqft}
                onChange={(e) => handleFilterChange('maxSqft', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Bedrooms, Bathrooms, Year Built */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
              <select
                value={filters.beds}
                onChange={(e) => handleFilterChange('beds', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms</label>
              <select
                value={filters.baths}
                onChange={(e) => handleFilterChange('baths', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Year Built</label>
              <select
                value={filters.yearBuilt}
                onChange={(e) => handleFilterChange('yearBuilt', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Any</option>
                <option value="2020">2020+</option>
                <option value="2010">2010+</option>
                <option value="2000">2000+</option>
                <option value="1990">1990+</option>
                <option value="1980">1980+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="sold">Sold</option>
                <option value="rented">Rented</option>
              </select>
            </div>
          </div>

          {/* Amenities */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Amenities</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {[
                'Pool', 'Garden', 'Garage', 'Fireplace', 'Central AC', 
                'Hardwood Floors', 'Updated Kitchen', 'Master Suite',
                'Walk-in Closet', 'Balcony', 'Gym', 'Security System'
              ].map((amenity) => (
                <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.amenities.includes(amenity)}
                    onChange={() => handleAmenityToggle(amenity)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Special Features */}
          <div className="flex items-center space-x-6">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.openHouse}
                onChange={(e) => handleFilterChange('openHouse', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <CalendarIcon className="h-4 w-4 text-gray-600" />
              <span className="text-sm text-gray-700">Open House Available</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.featured}
                onChange={(e) => handleFilterChange('featured', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <StarIcon className="h-4 w-4 text-gray-600" />
              <span className="text-sm text-gray-700">Featured Properties</span>
            </label>
          </div>
        </div>
      )}
    </div>
  )
}
