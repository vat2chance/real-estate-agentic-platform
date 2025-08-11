'use client'

import { HeartIcon, MapPinIcon, HomeIcon, UserIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'
import { useState } from 'react'

interface Property {
  id: string
  title: string
  price: number
  beds: number
  baths: number
  sqft: number
  location: string
  image: string
  propertyType: string
  agent: string
}

interface PropertyCardProps {
  property: Property
  onFavorite?: (id: string) => void
  onContact?: (id: string) => void
}

export function PropertyCard({ property, onFavorite, onContact }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [imageError, setImageError] = useState(false)

  const handleFavorite = () => {
    setIsFavorite(!isFavorite)
    onFavorite?.(property.id)
  }

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M`
    } else if (price >= 1000) {
      return `$${(price / 1000).toFixed(0)}K`
    }
    return `$${price.toLocaleString()}`
  }

  const formatSqft = (sqft: number) => {
    if (sqft >= 1000) {
      return `${(sqft / 1000).toFixed(1)}k sqft`
    }
    return `${sqft} sqft`
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Image Section */}
      <div className="relative h-64 bg-gray-200">
        {!imageError ? (
          <img
            src={property.image || '/api/placeholder/400/300'}
            alt={property.title}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-100">
            <HomeIcon className="h-16 w-16 text-blue-400" />
          </div>
        )}
        
        {/* Favorite Button */}
        <button
          onClick={handleFavorite}
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
        >
          {isFavorite ? (
            <HeartIconSolid className="h-5 w-5 text-red-500" />
          ) : (
            <HeartIcon className="h-5 w-5 text-gray-600" />
          )}
        </button>

        {/* Property Type Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
            {property.propertyType}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-2">{property.title}</h3>
        </div>

        <div className="flex items-center mb-3">
          <MapPinIcon className="h-4 w-4 text-gray-400 mr-2" />
          <span className="text-gray-600 text-sm">{property.location}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-blue-600">{formatPrice(property.price)}</span>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>{property.beds} beds</span>
            <span>{property.baths} baths</span>
            <span>{formatSqft(property.sqft)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-600">
            <UserIcon className="h-4 w-4 mr-2" />
            <span>{property.agent}</span>
          </div>
          
          <button
            onClick={() => onContact?.(property.id)}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Contact Agent
          </button>
        </div>
      </div>
    </div>
  )
}
