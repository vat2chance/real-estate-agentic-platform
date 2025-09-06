'use client'

import { useState } from 'react'
import { Button } from '../ui/Button'
import { 
  MagnifyingGlassIcon, 
  FunnelIcon,
  XMarkIcon,
  StarIcon,
  MapPinIcon,
  UserIcon,
  BuildingOfficeIcon,
  CheckBadgeIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import { AgentSearchFilters } from '../../types/agent'

interface AgentSearchProps {
  onSearch: (filters: AgentSearchFilters) => void
  onClearFilters?: () => void
  totalResults?: number
  loading?: boolean
}

export function AgentSearch({ 
  onSearch, 
  onClearFilters, 
  totalResults = 0,
  loading = false 
}: AgentSearchProps) {
  const [filters, setFilters] = useState<AgentSearchFilters>({
    location: '',
    specializations: [],
    experienceYears: 0,
    minRating: 0,
    minSales: 0,
    languages: [],
    serviceAreas: [],
    specialties: [],
    availability: [],
    verified: false,
    featured: false
  })
  const [isExpanded, setIsExpanded] = useState(false)

  const handleFilterChange = (key: keyof AgentSearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleSpecializationToggle = (specialization: string) => {
    setFilters(prev => ({
      ...prev,
      specializations: prev.specializations?.includes(specialization)
        ? prev.specializations.filter(s => s !== specialization)
        : [...(prev.specializations || []), specialization]
    }))
  }

  const handleLanguageToggle = (language: string) => {
    setFilters(prev => ({
      ...prev,
      languages: prev.languages?.includes(language)
        ? prev.languages.filter(l => l !== language)
        : [...(prev.languages || []), language]
    }))
  }

  const handleSpecialtyToggle = (specialty: string) => {
    setFilters(prev => ({
      ...prev,
      specialties: prev.specialties?.includes(specialty)
        ? prev.specialties.filter(s => s !== specialty)
        : [...(prev.specialties || []), specialty]
    }))
  }

  const handleSearch = () => {
    onSearch(filters)
  }

  const handleClearFilters = () => {
    const clearedFilters: AgentSearchFilters = {
      location: '',
      specializations: [],
      experienceYears: 0,
      minRating: 0,
      minSales: 0,
      languages: [],
      serviceAreas: [],
      specialties: [],
      availability: [],
      verified: false,
      featured: false
    }
    setFilters(clearedFilters)
    onClearFilters?.()
  }

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== '' && value !== 0 && value !== false && 
    (Array.isArray(value) ? value.length > 0 : true)
  )

  const specializations = [
    'Residential', 'Commercial', 'Luxury', 'First-time Buyers', 
    'Investors', 'International', 'New Construction', 'Waterfront',
    'Historic', 'Rental', 'Property Management'
  ]

  const languages = [
    'English', 'Spanish', 'Mandarin', 'French', 'German', 
    'Italian', 'Portuguese', 'Russian', 'Japanese', 'Korean'
  ]

  const specialties = [
    'Residential', 'Commercial', 'Luxury', 'First-time Buyers',
    'Investors', 'International', 'New Construction', 'Waterfront',
    'Historic', 'Condo', 'Townhouse', 'Single Family'
  ]

  const quickFilters = [
    {
      label: 'Top Rated (4.5+)',
      onClick: () => setFilters(prev => ({ ...prev, minRating: 4.5 }))
    },
    {
      label: '10+ Years Experience',
      onClick: () => setFilters(prev => ({ ...prev, experienceYears: 10 }))
    },
    {
      label: '100+ Sales',
      onClick: () => setFilters(prev => ({ ...prev, minSales: 100 }))
    },
    {
      label: 'Verified Agents',
      onClick: () => setFilters(prev => ({ ...prev, verified: true }))
    },
    {
      label: 'Featured Agents',
      onClick: () => setFilters(prev => ({ ...prev, featured: true }))
    },
    {
      label: 'Luxury Specialists',
      onClick: () => setFilters(prev => ({ 
        ...prev, 
        specializations: [...(prev.specializations || []), 'Luxury'] 
      }))
    }
  ]

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Find Your Perfect Agent</h2>
          {totalResults > 0 && (
            <p className="text-gray-600 mt-1">{totalResults.toLocaleString()} agents found</p>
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
          <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="City, neighborhood, or area"
            value={filters.location || ''}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div className="relative">
          <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <select
            value={filters.experienceYears || 0}
            onChange={(e) => handleFilterChange('experienceYears', parseInt(e.target.value))}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
          >
            <option value={0}>Any Experience Level</option>
            <option value={1}>1+ Years</option>
            <option value={3}>3+ Years</option>
            <option value={5}>5+ Years</option>
            <option value={10}>10+ Years</option>
            <option value={15}>15+ Years</option>
            <option value={20}>20+ Years</option>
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
          {loading ? 'Searching...' : 'Search Agents'}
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
          {/* Rating and Sales */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
              <div className="relative">
                <StarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  value={filters.minRating || 0}
                  onChange={(e) => handleFilterChange('minRating', parseFloat(e.target.value))}
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value={0}>Any Rating</option>
                  <option value={3.0}>3.0+ Stars</option>
                  <option value={3.5}>3.5+ Stars</option>
                  <option value={4.0}>4.0+ Stars</option>
                  <option value={4.5}>4.5+ Stars</option>
                  <option value={5.0}>5.0 Stars</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Sales</label>
              <input
                type="number"
                placeholder="0"
                value={filters.minSales || ''}
                onChange={(e) => handleFilterChange('minSales', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Service Areas</label>
              <input
                type="text"
                placeholder="e.g., Downtown, Suburbs"
                value={filters.serviceAreas?.join(', ') || ''}
                onChange={(e) => handleFilterChange('serviceAreas', e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Specializations */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Specializations</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {specializations.map((specialization) => (
                <label key={specialization} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.specializations?.includes(specialization) || false}
                    onChange={() => handleSpecializationToggle(specialization)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{specialization}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Languages</label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {languages.map((language) => (
                <label key={language} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.languages?.includes(language) || false}
                    onChange={() => handleLanguageToggle(language)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{language}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Specialties */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Property Specialties</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {specialties.map((specialty) => (
                <label key={specialty} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.specialties?.includes(specialty) || false}
                    onChange={() => handleSpecialtyToggle(specialty)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{specialty}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Special Features */}
          <div className="flex items-center space-x-6">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.verified || false}
                onChange={(e) => handleFilterChange('verified', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <CheckBadgeIcon className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-gray-700">Verified Agents Only</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.featured || false}
                onChange={(e) => handleFilterChange('featured', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <SparklesIcon className="h-4 w-4 text-yellow-600" />
              <span className="text-sm text-gray-700">Featured Agents Only</span>
            </label>
          </div>
        </div>
      )}
    </div>
  )
}
