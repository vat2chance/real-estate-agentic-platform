'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../components/layout/Navigation'
import { PropertySearch } from '../components/property/PropertySearch'
import { PropertyGrid } from '../components/property/PropertyGrid'
import { Property } from '../types/property'
import { 
  MapIcon, 
  ViewColumnsIcon, 
  Bars3Icon,
  ArrowUpIcon,
  HeartIcon,
  ShareIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline'

// Enhanced mock data with more properties and details
const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Downtown Condo with City Views',
    price: 450000,
    beds: 2,
    baths: 2,
    sqft: 1200,
    location: 'Downtown, San Francisco',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
    propertyType: 'condo',
    agent: 'Sarah Johnson',
    featured: true,
    agentRating: 4.9,
    daysOnMarket: 5,
    address: '123 Market Street',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    yearBuilt: 2020,
    lotSize: 0,
    parking: 'Garage',
    heating: 'Central',
    cooling: 'Central AC',
    amenities: ['Pool', 'Gym', 'Security System', 'Balcony'],
    description: 'Luxurious downtown condo with stunning city views, modern amenities, and prime location.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop'
    ],
    status: 'active',
    listingType: 'sale',
    mlsNumber: 'SF123456',
    hoaFee: 450,
    propertyTax: 5600,
    estimatedPayment: 2800
  },
  {
    id: '2',
    title: 'Family Home with Garden in Suburban Neighborhood',
    price: 750000,
    beds: 4,
    baths: 3,
    sqft: 2800,
    location: 'Suburban Heights, San Francisco',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop',
    propertyType: 'house',
    agent: 'Mike Chen',
    featured: false,
    agentRating: 4.8,
    daysOnMarket: 12,
    address: '456 Oak Avenue',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94118',
    yearBuilt: 1995,
    lotSize: 5000,
    parking: 'Driveway',
    heating: 'Forced Air',
    cooling: 'Central AC',
    amenities: ['Garden', 'Fireplace', 'Hardwood Floors', 'Updated Kitchen'],
    description: 'Spacious family home with beautiful garden, updated kitchen, and plenty of room to grow.',
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop'
    ],
    status: 'active',
    listingType: 'sale',
    mlsNumber: 'SF789012',
    hoaFee: 0,
    propertyTax: 8900,
    estimatedPayment: 4200
  },
  {
    id: '3',
    title: 'Luxury Waterfront Villa with Private Dock',
    price: 1200000,
    beds: 5,
    baths: 4,
    sqft: 4200,
    location: 'Waterfront District, San Francisco',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
    propertyType: 'villa',
    agent: 'Emily Rodriguez',
    featured: true,
    agentRating: 5.0,
    daysOnMarket: 3,
    address: '789 Bay View Drive',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94130',
    yearBuilt: 2018,
    lotSize: 8000,
    parking: 'Garage + Driveway',
    heating: 'Radiant',
    cooling: 'Central AC',
    amenities: ['Private Dock', 'Pool', 'Wine Cellar', 'Home Theater', 'Chef\'s Kitchen'],
    description: 'Exclusive waterfront villa with private dock, luxury finishes, and breathtaking bay views.',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop'
    ],
    status: 'active',
    listingType: 'sale',
    mlsNumber: 'SF345678',
    hoaFee: 0,
    propertyTax: 15000,
    estimatedPayment: 6800
  },
  {
    id: '4',
    title: 'Cozy Starter Home in Family Community',
    price: 320000,
    beds: 3,
    baths: 2,
    sqft: 1600,
    location: 'Family Community, San Francisco',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
    propertyType: 'house',
    agent: 'David Kim',
    featured: false,
    agentRating: 4.7,
    daysOnMarket: 18,
    address: '321 Pine Street',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94102',
    yearBuilt: 1985,
    lotSize: 3000,
    parking: 'Street',
    heating: 'Forced Air',
    cooling: 'Window Units',
    amenities: ['Fenced Yard', 'Storage Shed', 'Updated Bathrooms'],
    description: 'Perfect starter home in a family-friendly neighborhood with good schools and parks nearby.',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop'
    ],
    status: 'active',
    listingType: 'sale',
    mlsNumber: 'SF901234',
    hoaFee: 0,
    propertyTax: 3800,
    estimatedPayment: 1800
  },
  {
    id: '5',
    title: 'Investment Property Duplex Near University',
    price: 580000,
    beds: 6,
    baths: 4,
    sqft: 2400,
    location: 'University Area, San Francisco',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
    propertyType: 'duplex',
    agent: 'Lisa Thompson',
    featured: false,
    agentRating: 4.6,
    daysOnMarket: 25,
    address: '654 College Boulevard',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94117',
    yearBuilt: 1990,
    lotSize: 4000,
    parking: 'Garage',
    heating: 'Forced Air',
    cooling: 'Central AC',
    amenities: ['Separate Units', 'Laundry Hookups', 'Storage Space'],
    description: 'Great investment opportunity with two separate units, perfect for rental income.',
    images: [
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop'
    ],
    status: 'active',
    listingType: 'sale',
    mlsNumber: 'SF567890',
    hoaFee: 0,
    propertyTax: 7200,
    estimatedPayment: 3200
  },
  {
    id: '6',
    title: 'Mountain View Retreat with Panoramic Views',
    price: 890000,
    beds: 4,
    baths: 3,
    sqft: 3200,
    location: 'Mountain Community, San Francisco',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
    propertyType: 'house',
    agent: 'Robert Wilson',
    featured: true,
    agentRating: 4.9,
    daysOnMarket: 8,
    address: '987 Summit Ridge',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94131',
    yearBuilt: 2005,
    lotSize: 12000,
    parking: 'Garage + Driveway',
    heating: 'Radiant',
    cooling: 'Central AC',
    amenities: ['Mountain Views', 'Deck', 'Fireplace', 'Workshop', 'Garden'],
    description: 'Stunning mountain retreat with panoramic views, perfect for nature lovers and outdoor enthusiasts.',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop'
    ],
    status: 'active',
    listingType: 'sale',
    mlsNumber: 'SF234567',
    hoaFee: 0,
    propertyTax: 11000,
    estimatedPayment: 4800
  }
]

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>(mockProperties)
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties)
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('newest')
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [showContactModal, setShowContactModal] = useState<string | null>(null)

  const handleSearch = (filters: any) => {
    setLoading(true)
    
    // Simulate API call delay
    setTimeout(() => {
      let results = [...mockProperties]
      
      // Apply filters
      if (filters.location) {
        results = results.filter(p => 
          p.location.toLowerCase().includes(filters.location.toLowerCase()) ||
          p.city.toLowerCase().includes(filters.location.toLowerCase()) ||
          p.address.toLowerCase().includes(filters.location.toLowerCase())
        )
      }
      
      if (filters.propertyType && filters.propertyType !== 'all') {
        results = results.filter(p => 
          p.propertyType.toLowerCase() === filters.propertyType.toLowerCase()
        )
      }

      if (filters.listingType && filters.listingType !== 'all') {
        results = results.filter(p => 
          p.listingType === filters.listingType
        )
      }

      if (filters.status && filters.status !== 'all') {
        results = results.filter(p => 
          p.status === filters.status
        )
      }
      
      if (filters.minPrice) {
        results = results.filter(p => p.price >= parseInt(filters.minPrice))
      }
      
      if (filters.maxPrice) {
        results = results.filter(p => p.price <= parseInt(filters.maxPrice))
      }

      if (filters.minSqft) {
        results = results.filter(p => p.sqft >= parseInt(filters.minSqft))
      }

      if (filters.maxSqft) {
        results = results.filter(p => p.sqft <= parseInt(filters.maxSqft))
      }
      
      if (filters.beds) {
        results = results.filter(p => p.beds >= parseInt(filters.beds))
      }
      
      if (filters.baths) {
        results = results.filter(p => p.baths >= parseFloat(filters.baths))
      }

      if (filters.yearBuilt) {
        results = results.filter(p => p.yearBuilt && p.yearBuilt >= parseInt(filters.yearBuilt))
      }

      if (filters.amenities && filters.amenities.length > 0) {
        results = results.filter(p => 
          p.amenities && filters.amenities.some((amenity: string) => 
            p.amenities!.includes(amenity)
          )
        )
      }

      if (filters.openHouse) {
        results = results.filter(p => p.openHouse)
      }

      if (filters.featured) {
        results = results.filter(p => p.featured)
      }

      // Apply sorting
      results = sortProperties(results, sortBy)
      
      setFilteredProperties(results)
      setLoading(false)
    }, 1000)
  }

  const sortProperties = (props: Property[], sortBy: string) => {
    const sorted = [...props]
    
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'beds':
        sorted.sort((a, b) => b.beds - a.beds)
        break
      case 'sqft':
        sorted.sort((a, b) => b.sqft - a.sqft)
        break
      case 'newest':
        sorted.sort((a, b) => (b.yearBuilt || 0) - (a.yearBuilt || 0))
        break
      case 'oldest':
        sorted.sort((a, b) => (a.yearBuilt || 0) - (b.yearBuilt || 0))
        break
      case 'days-on-market':
        sorted.sort((a, b) => (a.daysOnMarket || 0) - (b.daysOnMarket || 0))
        break
      default:
        break
    }
    
    return sorted
  }

  const handleSort = (newSortBy: string) => {
    setSortBy(newSortBy)
    const sorted = sortProperties(filteredProperties, newSortBy)
    setFilteredProperties(sorted)
  }

  const handleFavorite = (propertyId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(propertyId)) {
        newFavorites.delete(propertyId)
      } else {
        newFavorites.add(propertyId)
      }
      return newFavorites
    })
  }

  const handleContact = (propertyId: string) => {
    setShowContactModal(propertyId)
  }

  const handleClearFilters = () => {
    setFilteredProperties(mockProperties)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Find Your Perfect Property
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover amazing properties in San Francisco with our comprehensive search tools and expert guidance
            </p>
          </div>

          {/* Search and Filters */}
          <PropertySearch
            onSearch={handleSearch}
            onClearFilters={handleClearFilters}
            totalResults={filteredProperties.length}
            loading={loading}
          />

          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-semibold text-gray-900">
                {filteredProperties.length} Properties Found
              </h2>
              {favorites.size > 0 && (
                <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-medium">
                  {favorites.size} Favorites
                </span>
              )}
            </div>

            <div className="flex items-center space-x-4">
              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => handleSort(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="newest">Newest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="beds">Most Bedrooms</option>
                  <option value="sqft">Largest Square Footage</option>
                  <option value="oldest">Oldest First</option>
                  <option value="days-on-market">Days on Market</option>
                </select>
                <ArrowUpIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>

              {/* View Mode Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <ViewColumnsIcon className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Bars3Icon className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Properties Grid/List */}
          <PropertyGrid
            properties={filteredProperties}
            loading={loading}
            onFavorite={handleFavorite}
            onContact={handleContact}
          />

          {/* No Results */}
          {!loading && filteredProperties.length === 0 && (
            <div className="text-center py-12">
              <MapIcon className="mx-auto h-16 w-16 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search criteria or browse our featured properties
              </p>
              <button
                onClick={handleClearFilters}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Contact Agent</h3>
              <button
                onClick={() => setShowContactModal(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <PhoneIcon className="w-5 h-5 text-blue-600" />
                <span className="text-gray-900">Call Agent</span>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <EnvelopeIcon className="w-5 h-5 text-green-600" />
                <span className="text-gray-900">Send Email</span>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <HeartIcon className="w-5 h-5 text-red-600" />
                <span className="text-gray-900">Add to Favorites</span>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <ShareIcon className="w-5 h-5 text-purple-600" />
                <span className="text-gray-900">Share Property</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
