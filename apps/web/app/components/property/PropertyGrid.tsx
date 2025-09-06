'use client'

import { PropertyCard } from './PropertyCard'
import { Property } from '../../types/property'

interface PropertyGridProps {
  properties?: Property[]
  loading?: boolean
  onFavorite?: (propertyId: string) => void
  onContact?: (propertyId: string) => void
  onSort?: (sortBy: string) => void
}

const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Downtown Condo',
    price: 450000,
    beds: 2,
    baths: 2,
    sqft: 1200,
    location: 'Downtown, City Center',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
    propertyType: 'Condo',
    agent: 'Sarah Johnson',
    featured: true,
    agentRating: 4.9,
    daysOnMarket: 5,
    status: 'active',
    listingType: 'sale'
  },
  {
    id: '2',
    title: 'Family Home with Garden',
    price: 750000,
    beds: 4,
    baths: 3,
    sqft: 2800,
    location: 'Suburban Neighborhood',
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop',
    propertyType: 'House',
    agent: 'Mike Chen',
    featured: false,
    agentRating: 4.8,
    daysOnMarket: 12,
    status: 'active',
    listingType: 'sale'
  },
  {
    id: '3',
    title: 'Luxury Waterfront Villa',
    price: 1200000,
    beds: 5,
    baths: 4,
    sqft: 4200,
    location: 'Waterfront District',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
    propertyType: 'Villa',
    agent: 'Emily Rodriguez',
    featured: true,
    agentRating: 5.0,
    daysOnMarket: 3,
    status: 'active',
    listingType: 'sale'
  },
  {
    id: '4',
    title: 'Cozy Starter Home',
    price: 320000,
    beds: 3,
    baths: 2,
    sqft: 1600,
    location: 'Family Community',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
    propertyType: 'House',
    agent: 'David Kim',
    featured: false,
    agentRating: 4.7,
    daysOnMarket: 18,
    status: 'active',
    listingType: 'sale'
  },
  {
    id: '5',
    title: 'Investment Property Duplex',
    price: 580000,
    beds: 6,
    baths: 4,
    sqft: 2400,
    location: 'University Area',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
    propertyType: 'Duplex',
    agent: 'Lisa Thompson',
    featured: false,
    agentRating: 4.6,
    daysOnMarket: 25,
    status: 'active',
    listingType: 'sale'
  },
  {
    id: '6',
    title: 'Mountain View Retreat',
    price: 890000,
    beds: 4,
    baths: 3,
    sqft: 3200,
    location: 'Mountain Community',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
    propertyType: 'House',
    agent: 'Robert Wilson',
    featured: true,
    agentRating: 4.9,
    daysOnMarket: 8,
    status: 'active',
    listingType: 'sale'
  }
]

export function PropertyGrid({ 
  properties = mockProperties, 
  loading = false, 
  onFavorite, 
  onContact, 
  onSort 
}: PropertyGridProps) {
  if (loading) {
    return (
      <div className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading properties...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured Properties
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Discover your perfect home from our curated selection of premium properties
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {properties.map((property) => (
            <PropertyCard 
              key={property.id} 
              property={property}
              onFavorite={onFavorite}
              onContact={onContact}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
