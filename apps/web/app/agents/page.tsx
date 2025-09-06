'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../components/layout/Navigation'
import { AgentSearch } from '../components/agent/AgentSearch'
import { AgentGrid } from '../components/agent/AgentGrid'
import { Agent, AgentSearchFilters } from '../types/agent'
import { 
  UserGroupIcon, 
  ViewColumnsIcon, 
  Bars3Icon,
  ArrowUpIcon,
  HeartIcon,
  StarIcon,
  CheckBadgeIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'

// Enhanced mock data with comprehensive agent information
const mockAgents: Agent[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@reelestate.com',
    phone: '+1 (555) 123-4567',
    licenseNumber: 'CA123456',
    specializations: ['Residential', 'Luxury', 'First-time Buyers'],
    experienceYears: 12,
    rating: 4.9,
    totalSales: 245,
    totalListings: 18,
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face',
    bio: 'Dedicated luxury real estate specialist with over a decade of experience helping clients find their dream homes in San Francisco\'s most prestigious neighborhoods.',
    company: 'Golden Gate Properties',
    office: 'Downtown San Francisco',
    languages: ['English', 'Spanish'],
    certifications: ['Certified Luxury Home Specialist', 'Certified Residential Specialist'],
    awards: ['Top Producer 2023', 'Million Dollar Club 2022'],
    socialMedia: {
      linkedin: 'https://linkedin.com/in/sarahjohnson',
      instagram: 'https://instagram.com/sarahjohnsonre'
    },
    contactInfo: {
      website: 'https://sarahjohnson.com',
      officePhone: '+1 (555) 987-6543',
      officeAddress: '123 Market Street, San Francisco, CA 94105'
    },
    availability: {
      monday: ['9:00 AM', '6:00 PM'],
      tuesday: ['9:00 AM', '6:00 PM'],
      wednesday: ['9:00 AM', '6:00 PM'],
      thursday: ['9:00 AM', '6:00 PM'],
      friday: ['9:00 AM', '5:00 PM'],
      saturday: ['10:00 AM', '4:00 PM'],
      sunday: ['By Appointment']
    },
    featured: true,
    verified: true,
    serviceAreas: ['Downtown', 'Pacific Heights', 'Marina District', 'Nob Hill'],
    specialties: {
      residential: true,
      luxury: true,
      firstTimeBuyers: true,
      waterfront: true,
      historic: false,
      newConstruction: true
    },
    stats: {
      averageDaysOnMarket: 28,
      listToSaleRatio: 0.97,
      clientSatisfactionScore: 4.9,
      repeatClientRate: 0.85,
      referralRate: 0.92
    }
  },
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@reelestate.com',
    phone: '+1 (555) 234-5678',
    licenseNumber: 'CA234567',
    specializations: ['Commercial', 'Investment', 'Multi-Family'],
    experienceYears: 8,
    rating: 4.7,
    totalSales: 156,
    totalListings: 12,
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    bio: 'Commercial real estate expert specializing in investment properties and multi-family developments. Helping investors build wealth through strategic property acquisitions.',
    company: 'Bay Area Commercial Realty',
    office: 'Financial District',
    languages: ['English', 'Mandarin'],
    certifications: ['Certified Commercial Investment Member', 'Certified Property Manager'],
    awards: ['Commercial Agent of the Year 2023'],
    socialMedia: {
      linkedin: 'https://linkedin.com/in/michaelchen',
      twitter: 'https://twitter.com/michaelchenre'
    },
    contactInfo: {
      website: 'https://michaelchen.com',
      officePhone: '+1 (555) 876-5432',
      officeAddress: '456 Montgomery Street, San Francisco, CA 94104'
    },
    availability: {
      monday: ['8:00 AM', '7:00 PM'],
      tuesday: ['8:00 AM', '7:00 PM'],
      wednesday: ['8:00 AM', '7:00 PM'],
      thursday: ['8:00 AM', '7:00 PM'],
      friday: ['8:00 AM', '6:00 PM'],
      saturday: ['By Appointment'],
      sunday: ['By Appointment']
    },
    featured: false,
    verified: true,
    serviceAreas: ['Financial District', 'SOMA', 'Mission Bay', 'Dogpatch'],
    specialties: {
      commercial: true,
      investors: true,

      newConstruction: true,
      waterfront: false,
      historic: false
    },
    stats: {
      averageDaysOnMarket: 45,
      listToSaleRatio: 0.94,
      clientSatisfactionScore: 4.7,
      repeatClientRate: 0.78,
      referralRate: 0.88
    }
  },
  {
    id: '3',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@reelestate.com',
    phone: '+1 (555) 345-6789',
    licenseNumber: 'CA345678',
    specializations: ['Residential', 'First-time Buyers', 'Condos'],
    experienceYears: 5,
    rating: 4.8,
    totalSales: 89,
    totalListings: 15,
    profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    bio: 'Passionate about helping first-time buyers navigate the real estate market. Specializing in condos and starter homes in San Francisco\'s most vibrant neighborhoods.',
    company: 'First Home Realty',
    office: 'Mission District',
    languages: ['English', 'Spanish', 'Portuguese'],
    certifications: ['Certified First-Time Home Buyer Specialist'],
    awards: ['Rising Star 2023'],
    socialMedia: {
      instagram: 'https://instagram.com/emilyrodriguezre',
      facebook: 'https://facebook.com/emilyrodriguezre'
    },
    contactInfo: {
      website: 'https://emilyrodriguez.com',
      officePhone: '+1 (555) 765-4321',
      officeAddress: '789 Valencia Street, San Francisco, CA 94110'
    },
    availability: {
      monday: ['10:00 AM', '7:00 PM'],
      tuesday: ['10:00 AM', '7:00 PM'],
      wednesday: ['10:00 AM', '7:00 PM'],
      thursday: ['10:00 AM', '7:00 PM'],
      friday: ['10:00 AM', '6:00 PM'],
      saturday: ['9:00 AM', '5:00 PM'],
      sunday: ['By Appointment']
    },
    featured: true,
    verified: true,
    serviceAreas: ['Mission District', 'Noe Valley', 'Bernal Heights', 'Potrero Hill'],
    specialties: {
      residential: true,
      firstTimeBuyers: true,

      newConstruction: false,
      waterfront: false
    },
    stats: {
      averageDaysOnMarket: 35,
      listToSaleRatio: 0.96,
      clientSatisfactionScore: 4.8,
      repeatClientRate: 0.72,
      referralRate: 0.85
    }
  },
  {
    id: '4',
    firstName: 'David',
    lastName: 'Thompson',
    email: 'david.thompson@reelestate.com',
    phone: '+1 (555) 456-7890',
    licenseNumber: 'CA456789',
    specializations: ['Luxury', 'Waterfront', 'Historic'],
    experienceYears: 18,
    rating: 5.0,
    totalSales: 312,
    totalListings: 22,
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    bio: 'Premier luxury real estate specialist with nearly two decades of experience. Expert in waterfront properties and historic homes throughout the Bay Area.',
    company: 'Luxury Bay Properties',
    office: 'Pacific Heights',
    languages: ['English', 'French'],
    certifications: ['Certified Luxury Home Specialist', 'Historic Property Specialist'],
    awards: ['Luxury Agent of the Year 2023', 'Hall of Fame Inductee 2022'],
    socialMedia: {
      linkedin: 'https://linkedin.com/in/davidthompson',
      instagram: 'https://instagram.com/davidthompsonre'
    },
    contactInfo: {
      website: 'https://davidthompson.com',
      officePhone: '+1 (555) 654-3210',
      officeAddress: '321 Fillmore Street, San Francisco, CA 94115'
    },
    availability: {
      monday: ['9:00 AM', '8:00 PM'],
      tuesday: ['9:00 AM', '8:00 PM'],
      wednesday: ['9:00 AM', '8:00 PM'],
      thursday: ['9:00 AM', '8:00 PM'],
      friday: ['9:00 AM', '7:00 PM'],
      saturday: ['10:00 AM', '6:00 PM'],
      sunday: ['By Appointment']
    },
    featured: true,
    verified: true,
    serviceAreas: ['Pacific Heights', 'Marina District', 'Presidio Heights', 'Sea Cliff'],
    specialties: {
      luxury: true,
      waterfront: true,
      historic: true,
      residential: true,
      newConstruction: false,
      investors: true
    },
    stats: {
      averageDaysOnMarket: 42,
      listToSaleRatio: 0.98,
      clientSatisfactionScore: 5.0,
      repeatClientRate: 0.91,
      referralRate: 0.95
    }
  },
  {
    id: '5',
    firstName: 'Lisa',
    lastName: 'Wang',
    email: 'lisa.wang@reelestate.com',
    phone: '+1 (555) 567-8901',
    licenseNumber: 'CA567890',
    specializations: ['Investment', 'Multi-Unit', 'International'],
    experienceYears: 10,
    rating: 4.6,
    totalSales: 178,
    totalListings: 20,
    profileImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face',
    bio: 'Investment property specialist helping both domestic and international investors build real estate portfolios. Expert in multi-unit properties and 1031 exchanges.',
    company: 'Global Investment Realty',
    office: 'SOMA',
    languages: ['English', 'Mandarin', 'Cantonese'],
    certifications: ['Certified Commercial Investment Member', 'International Property Specialist'],
    awards: ['Investment Agent of the Year 2023'],
    socialMedia: {
      linkedin: 'https://linkedin.com/in/lisawang',
      instagram: 'https://instagram.com/lisawangre'
    },
    contactInfo: {
      website: 'https://lisawang.com',
      officePhone: '+1 (555) 543-2109',
      officeAddress: '654 Howard Street, San Francisco, CA 94105'
    },
    availability: {
      monday: ['8:00 AM', '7:00 PM'],
      tuesday: ['8:00 AM', '7:00 PM'],
      wednesday: ['8:00 AM', '7:00 PM'],
      thursday: ['8:00 AM', '7:00 PM'],
      friday: ['8:00 AM', '6:00 PM'],
      saturday: ['By Appointment'],
      sunday: ['By Appointment']
    },
    featured: false,
    verified: true,
    serviceAreas: ['SOMA', 'Mission Bay', 'Dogpatch', 'Potrero Hill'],
    specialties: {
      investors: true,

      international: true,
      commercial: true,
      newConstruction: true,
      waterfront: false
    },
    stats: {
      averageDaysOnMarket: 38,
      listToSaleRatio: 0.93,
      clientSatisfactionScore: 4.6,
      repeatClientRate: 0.81,
      referralRate: 0.87
    }
  },
  {
    id: '6',
    firstName: 'Robert',
    lastName: 'Wilson',
    email: 'robert.wilson@reelestate.com',
    phone: '+1 (555) 678-9012',
    licenseNumber: 'CA678901',
    specializations: ['Residential', 'Suburbs', 'Family Homes'],
    experienceYears: 15,
    rating: 4.8,
    totalSales: 267,
    totalListings: 25,
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
    bio: 'Family-focused real estate agent specializing in suburban homes and family-friendly neighborhoods. Helping families find their perfect home in the Bay Area.',
    company: 'Family Home Realty',
    office: 'San Mateo',
    languages: ['English'],
    certifications: ['Certified Residential Specialist', 'Family Home Specialist'],
    awards: ['Family Agent of the Year 2023'],
    socialMedia: {
      linkedin: 'https://linkedin.com/in/robertwilson',
      facebook: 'https://facebook.com/robertwilsonre'
    },
    contactInfo: {
      website: 'https://robertwilson.com',
      officePhone: '+1 (555) 432-1098',
      officeAddress: '987 El Camino Real, San Mateo, CA 94401'
    },
    availability: {
      monday: ['9:00 AM', '6:00 PM'],
      tuesday: ['9:00 AM', '6:00 PM'],
      wednesday: ['9:00 AM', '6:00 PM'],
      thursday: ['9:00 AM', '6:00 PM'],
      friday: ['9:00 AM', '5:00 PM'],
      saturday: ['9:00 AM', '5:00 PM'],
      sunday: ['By Appointment']
    },
    featured: false,
    verified: true,
    serviceAreas: ['San Mateo', 'Burlingame', 'Hillsborough', 'Foster City'],
    specialties: {
      residential: true,
      firstTimeBuyers: true,
      newConstruction: false,
      waterfront: false
    },
    stats: {
      averageDaysOnMarket: 31,
      listToSaleRatio: 0.95,
      clientSatisfactionScore: 4.8,
      repeatClientRate: 0.88,
      referralRate: 0.90
    }
  }
]

export default function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>(mockAgents)
  const [filteredAgents, setFilteredAgents] = useState<Agent[]>(mockAgents)
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('rating')
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [showContactModal, setShowContactModal] = useState<string | null>(null)

  const handleSearch = (filters: AgentSearchFilters) => {
    setLoading(true)
    
    // Simulate API call delay
    setTimeout(() => {
      let results = [...mockAgents]
      
      // Apply filters
      if (filters.location) {
        results = results.filter(agent => 
          agent.serviceAreas?.some(area => 
            area.toLowerCase().includes(filters.location!.toLowerCase())
          ) ||
          agent.office?.toLowerCase().includes(filters.location.toLowerCase())
        )
      }
      
      if (filters.specializations && filters.specializations.length > 0) {
        results = results.filter(agent => 
          filters.specializations!.some(spec => 
            agent.specializations.includes(spec)
          )
        )
      }

      if (filters.experienceYears > 0) {
        results = results.filter(agent => 
          agent.experienceYears >= filters.experienceYears
        )
      }

      if (filters.minRating > 0) {
        results = results.filter(agent => 
          agent.rating >= filters.minRating
        )
      }

      if (filters.minSales > 0) {
        results = results.filter(agent => 
          agent.totalSales >= filters.minSales
        )
      }

      if (filters.languages && filters.languages.length > 0) {
        results = results.filter(agent => 
          filters.languages!.some(lang => 
            agent.languages?.includes(lang)
          )
        )
      }

      if (filters.serviceAreas && filters.serviceAreas.length > 0) {
        results = results.filter(agent => 
          filters.serviceAreas!.some(area => 
            agent.serviceAreas?.includes(area)
          )
        )
      }

      if (filters.specialties && filters.specialties.length > 0) {
        results = results.filter(agent => 
          filters.specialties!.some(specialty => 
            agent.specialties?.[specialty as keyof typeof agent.specialties]
          )
        )
      }

      if (filters.verified) {
        results = results.filter(agent => agent.verified)
      }

      if (filters.featured) {
        results = results.filter(agent => agent.featured)
      }

      // Apply sorting
      results = sortAgents(results, sortBy)
      
      setFilteredAgents(results)
      setLoading(false)
    }, 1000)
  }

  const sortAgents = (agents: Agent[], sortBy: string) => {
    const sorted = [...agents]
    
    switch (sortBy) {
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case 'experience':
        sorted.sort((a, b) => b.experienceYears - a.experienceYears)
        break
      case 'sales':
        sorted.sort((a, b) => b.totalSales - a.totalSales)
        break
      case 'listings':
        sorted.sort((a, b) => b.totalListings - a.totalListings)
        break
      case 'name':
        sorted.sort((a, b) => a.firstName.localeCompare(b.firstName))
        break
      case 'company':
        sorted.sort((a, b) => (a.company || '').localeCompare(b.company || ''))
        break
      default:
        break
    }
    
    return sorted
  }

  const handleSort = (newSortBy: string) => {
    setSortBy(newSortBy)
    const sorted = sortAgents(filteredAgents, newSortBy)
    setFilteredAgents(sorted)
  }

  const handleFavorite = (agentId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(agentId)) {
        newFavorites.delete(agentId)
      } else {
        newFavorites.add(agentId)
      }
      return newFavorites
    })
  }

  const handleContact = (agentId: string) => {
    setShowContactModal(agentId)
  }

  const handleViewProfile = (agentId: string) => {
    // Navigate to agent profile page
    window.location.href = `/agents/${agentId}`
  }

  const handleClearFilters = () => {
    setFilteredAgents(mockAgents)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Find Your Perfect Real Estate Agent
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect with experienced, verified agents who specialize in your area and property type
            </p>
          </div>

          {/* Search and Filters */}
          <AgentSearch
            onSearch={handleSearch}
            onClearFilters={handleClearFilters}
            totalResults={filteredAgents.length}
            loading={loading}
          />

          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <h2 className="text-2xl font-semibold text-gray-900">
                {filteredAgents.length} Agents Found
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
                  <option value="rating">Highest Rated</option>
                  <option value="experience">Most Experienced</option>
                  <option value="sales">Most Sales</option>
                  <option value="listings">Most Listings</option>
                  <option value="name">Name A-Z</option>
                  <option value="company">Company A-Z</option>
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

          {/* Agents Grid */}
          <AgentGrid
            agents={filteredAgents}
            loading={loading}
            onFavorite={handleFavorite}
            onContact={handleContact}
            onViewProfile={handleViewProfile}
            favorites={favorites}
          />
        </div>
      </div>
    </div>
  )
}
