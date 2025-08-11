'use client'

import { XMarkIcon, MapPinIcon, HomeIcon, UserIcon, PhoneIcon, EnvelopeIcon, CalendarIcon } from '@heroicons/react/24/outline'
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
  description?: string
  yearBuilt?: number
  lotSize?: number
  parking?: string
  heating?: string
  cooling?: string
}

interface PropertyDetailsProps {
  property: Property
  isOpen: boolean
  onClose: () => void
  onFavorite?: (id: string) => void
  onContact?: (id: string) => void
}

export function PropertyDetails({ property, isOpen, onClose, onFavorite, onContact }: PropertyDetailsProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [activeImage, setActiveImage] = useState(0)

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

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">{property.title}</h2>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleFavorite}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              {isFavorite ? (
                <HeartIconSolid className="h-6 w-6 text-red-500" />
              ) : (
                <HeartIconSolid className="h-6 w-6 text-gray-400" />
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <XMarkIcon className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Image Gallery */}
          <div className="mb-6">
            <div className="relative h-80 bg-gray-200 rounded-xl overflow-hidden">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                  {property.propertyType}
                </span>
              </div>
            </div>
          </div>

          {/* Property Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Left Column */}
            <div>
              <div className="mb-4">
                <span className="text-3xl font-bold text-blue-600">{formatPrice(property.price)}</span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <MapPinIcon className="h-5 w-5 mr-3" />
                  <span>{property.location}</span>
                </div>
                
                <div className="flex items-center text-gray-600">
                  <HomeIcon className="h-5 w-5 mr-3" />
                  <span>{property.beds} beds • {property.baths} baths • {formatSqft(property.sqft)}</span>
                </div>

                {property.yearBuilt && (
                  <div className="flex items-center text-gray-600">
                    <CalendarIcon className="h-5 w-5 mr-3" />
                    <span>Built in {property.yearBuilt}</span>
                  </div>
                )}

                {property.lotSize && (
                  <div className="flex items-center text-gray-600">
                    <HomeIcon className="h-5 w-5 mr-3" />
                    <span>Lot size: {property.lotSize} acres</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Property Features</h3>
              <div className="space-y-2">
                {property.parking && (
                  <div className="text-gray-600">🚗 {property.parking}</div>
                )}
                {property.heating && (
                  <div className="text-gray-600">🔥 {property.heating}</div>
                )}
                {property.cooling && (
                  <div className="text-gray-600">❄️ {property.cooling}</div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          {property.description && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>
          )}

          {/* Agent Contact */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Agent</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <UserIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">{property.agent}</div>
                  <div className="text-sm text-gray-600">Real Estate Agent</div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                  <PhoneIcon className="h-4 w-4" />
                  <span>Call</span>
                </button>
                <button className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2">
                  <EnvelopeIcon className="h-4 w-4" />
                  <span>Email</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
