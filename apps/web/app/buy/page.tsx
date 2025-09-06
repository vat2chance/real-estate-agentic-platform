'use client'

import { useState, useEffect } from 'react'
import { PropertySearch } from '../components/property/PropertySearch'
import { PropertyGrid } from '../components/property/PropertyGrid'
import { Navigation } from '../components/layout/Navigation'
import { Property } from '../types/property'

// Mock data for demonstration
const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Family Home in Downtown',
    price: 750000,
    beds: 4,
    baths: 3,
    sqft: 2800,
    location: 'Downtown, City Center',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
    propertyType: 'House',
    agent: 'Sarah Johnson',
    status: 'active',
    listingType: 'sale'
  },
  {
    id: '2',
    title: 'Luxury Condo with City Views',
    price: 450000,
    beds: 2,
    baths: 2,
    sqft: 1200,
    location: 'Riverside District',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop',
    propertyType: 'Condo',
    agent: 'Mike Chen',
    status: 'active',
    listingType: 'sale'
  },
  {
    id: '3',
    title: 'Cozy Townhouse in Suburbs',
    price: 380000,
    beds: 3,
    baths: 2.5,
    sqft: 1800,
    location: 'Suburban Heights',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop',
    propertyType: 'Townhouse',
    agent: 'Emily Rodriguez',
    status: 'active',
    listingType: 'sale'
  },
  {
    id: '4',
    title: 'Spacious Family Estate',
    price: 1200000,
    beds: 5,
    baths: 4,
    sqft: 4200,
    location: 'Exclusive Hills',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
    propertyType: 'House',
    agent: 'David Thompson',
    status: 'active',
    listingType: 'sale'
  },
  {
    id: '5',
    title: 'Investment Property - Multi-Unit',
    price: 650000,
    beds: 6,
    baths: 4,
    sqft: 3200,
    location: 'Business District',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop',
    propertyType: 'Multi-Unit',
    agent: 'Lisa Wang',
    status: 'active',
    listingType: 'sale'
  },
  {
    id: '6',
    title: 'Waterfront Cottage',
    price: 520000,
    beds: 2,
    baths: 1,
    sqft: 1100,
    location: 'Lakefront Community',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
    propertyType: 'Cottage',
    agent: 'Robert Kim',
    status: 'active',
    listingType: 'sale'
  }
]

export default function BuyPage() {
  const [properties, setProperties] = useState<Property[]>(mockProperties)
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties)
  const [loading, setLoading] = useState(false)
  const [favorites, setFavorites] = useState<string[]>([])

  const handleFavorite = (propertyId: string) => {
    setFavorites(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    )
  }

  const handleContact = (propertyId: string) => {
    // TODO: Implement contact functionality
    console.log('Contacting agent for property:', propertyId)
  }

  const handleSearch = (filters: any) => {
    setLoading(true)
    
    // Simulate API call delay
    setTimeout(() => {
      let results = [...mockProperties]
      
      if (filters.location) {
        results = results.filter(p => 
          p.location.toLowerCase().includes(filters.location.toLowerCase())
        )
      }
      
      if (filters.propertyType && filters.propertyType !== 'all') {
        results = results.filter(p => 
          p.propertyType.toLowerCase() === filters.propertyType.toLowerCase()
        )
      }
      
      if (filters.minPrice) {
        results = results.filter(p => p.price >= parseInt(filters.minPrice))
      }
      
      if (filters.maxPrice) {
        results = results.filter(p => p.price <= parseInt(filters.maxPrice))
      }
      
      if (filters.beds) {
        results = results.filter(p => p.beds >= parseInt(filters.beds))
      }
      
      if (filters.baths) {
        results = results.filter(p => p.baths >= parseInt(filters.baths))
      }
      
      setFilteredProperties(results)
      setLoading(false)
    }, 1000)
  }

  const handleSort = (sortBy: string) => {
    const sorted = [...filteredProperties]
    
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
        // For demo purposes, we'll sort by ID (assuming higher ID = newer)
        sorted.sort((a, b) => parseInt(b.id) - parseInt(a.id))
        break
      default:
        break
    }
    
    setFilteredProperties(sorted)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Find Your Perfect Home
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover thousands of properties with our advanced search tools and AI-powered recommendations.
            </p>
          </div>

          {/* Search Section */}
          <PropertySearch onSearch={handleSearch} />

          {/* Results Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {loading ? 'Searching...' : `${filteredProperties.length} Properties Found`}
              </h2>
              
              {favorites.length > 0 && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Favorites:</span>
                  <span className="px-3 py-1 bg-red-100 text-red-800 text-sm font-medium rounded-full">
                    {favorites.length}
                  </span>
                </div>
              )}
            </div>

            <PropertyGrid
              properties={filteredProperties}
              loading={loading}
              onFavorite={handleFavorite}
              onContact={handleContact}
              onSort={handleSort}
            />
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">
              Can't find what you're looking for?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Our AI assistant can help you find properties that match your specific needs, 
              even if they're not currently listed.
            </p>
            <button className="px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors">
              Ask AI Assistant
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
