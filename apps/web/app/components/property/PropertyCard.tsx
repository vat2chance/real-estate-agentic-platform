'use client'

import { HeartIcon, MapPinIcon, PhoneIcon, StarIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'
import { useState } from 'react'
import { Button } from '../ui/Button'
import { Property } from '../../types/property'

interface PropertyCardProps {
  property: Property
  onFavorite?: (propertyId: string) => void
  onContact?: (propertyId: string) => void
}

export function PropertyCard({ property, onFavorite, onContact }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsFavorite(!isFavorite)
    if (onFavorite) {
      onFavorite(property.id)
    }
  }

  const handleContact = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onContact) {
      onContact(property.id)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div 
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-48 sm:h-56 lg:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Featured Badge */}
        {property.featured && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
            Featured
          </div>
        )}
        
        {/* Favorite Button */}
        <button
          onClick={handleFavorite}
          className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? (
            <HeartIconSolid className="w-5 h-5 text-red-500" />
          ) : (
            <HeartIcon className="w-5 h-5 text-gray-600" />
          )}
        </button>
        
        {/* Days on Market */}
        <div className="absolute bottom-4 left-4 bg-black/70 text-white px-2 py-1 rounded-lg text-xs font-medium">
          {property.daysOnMarket} days on market
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6">
        {/* Price and Title */}
        <div className="mb-3">
          <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            {formatPrice(property.price)}
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800 line-clamp-2 leading-tight">
            {property.title}
          </h3>
        </div>

        {/* Location */}
        <div className="flex items-center text-gray-600 mb-4">
          <MapPinIcon className="w-4 h-4 mr-2 flex-shrink-0" />
          <span className="text-sm sm:text-base line-clamp-1">{property.location}</span>
        </div>

        {/* Property Details */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="text-lg sm:text-xl font-bold text-gray-900">{property.beds}</div>
            <div className="text-xs sm:text-sm text-gray-600">Bedrooms</div>
          </div>
          <div className="text-center">
            <div className="text-lg sm:text-xl font-bold text-gray-900">{property.baths}</div>
            <div className="text-xs sm:text-sm text-gray-600">Bathrooms</div>
          </div>
          <div className="text-center">
            <div className="text-lg sm:text-xl font-bold text-gray-900">{property.sqft.toLocaleString()}</div>
            <div className="text-xs sm:text-sm text-gray-600">Sq Ft</div>
          </div>
        </div>

        {/* Agent Info */}
        <div className="flex items-center justify-between mb-6 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3">
              {property.agent.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="font-medium text-gray-900 text-sm">{property.agent}</div>
              <div className="flex items-center text-xs text-gray-600">
                <StarIcon className="w-3 h-3 text-yellow-400 mr-1" />
                {property.agentRating}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 justify-center text-sm py-3 border-2 hover:bg-blue-50 hover:border-blue-500 transition-colors"
          >
            <MapPinIcon className="w-4 h-4 mr-2" />
            View Details
          </Button>
          <Button 
            size="sm" 
            className="flex-1 justify-center text-sm py-3 shadow-lg hover:shadow-xl transition-shadow"
          >
            <PhoneIcon className="w-4 h-4 mr-2" />
            Contact Agent
          </Button>
        </div>
      </div>
    </div>
  )
}
