// MLS API Service
// This service handles all MLS-related API calls and data management

export interface MLSListing {
  id: string
  mlsNumber: string
  address: string
  city: string
  state: string
  zipCode: string
  price: number
  beds: number
  baths: number
  sqft: number
  lotSize: number
  propertyType: string
  listingType: 'sale' | 'rental'
  status: 'active' | 'pending' | 'sold' | 'rented'
  daysOnMarket: number
  yearBuilt: number
  description: string
  features: string[]
  images: string[]
  agent: {
    name: string
    phone: string
    email: string
    company: string
    avatar: string
  }
  schoolDistrict: string
  taxInfo: {
    annualTax: number
    taxYear: number
  }
  utilities: string[]
  createdAt: string
  updatedAt: string
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface MLSSearchFilters {
  query?: string
  minPrice?: number
  maxPrice?: number
  beds?: number
  baths?: number
  propertyType?: string
  listingType?: 'sale' | 'rental' | 'all'
  status?: 'active' | 'pending' | 'sold' | 'rented'
  city?: string
  state?: string
  zipCode?: string
  radius?: number
  sortBy?: 'price' | 'date' | 'beds' | 'sqft'
  sortOrder?: 'asc' | 'desc'
  page?: number
  limit?: number
}

export interface MLSSearchResponse {
  listings: MLSListing[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

class MLSAPIService {
  private baseURL: string
  private apiKey: string
  private cache: Map<string, { data: any; timestamp: number }> = new Map()
  private cacheTimeout = 5 * 60 * 1000 // 5 minutes

  constructor() {
    // In production, these would come from environment variables
    this.baseURL = process.env.NEXT_PUBLIC_MLS_API_URL || 'https://api.mls.example.com'
    this.apiKey = process.env.NEXT_PUBLIC_MLS_API_KEY || 'demo-key'
  }

  private async makeRequest(endpoint: string, options: RequestInit = {}): Promise<any> {
    const url = `${this.baseURL}${endpoint}`
    const cacheKey = `${options.method || 'GET'}-${url}-${JSON.stringify(options.body || '')}`
    
    // Check cache first
    const cached = this.cache.get(cacheKey)
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          ...options.headers,
        },
      })

      if (!response.ok) {
        throw new Error(`MLS API error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      
      // Cache the response
      this.cache.set(cacheKey, { data, timestamp: Date.now() })
      
      return data
    } catch (error) {
      console.error('MLS API request failed:', error)
      throw error
    }
  }

  // Search MLS listings
  async searchListings(filters: MLSSearchFilters): Promise<MLSSearchResponse> {
    const params = new URLSearchParams()
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString())
      }
    })

    return this.makeRequest(`/listings/search?${params.toString()}`)
  }

  // Get listing by ID
  async getListing(id: string): Promise<MLSListing> {
    return this.makeRequest(`/listings/${id}`)
  }

  // Get listings by MLS number
  async getListingByMLS(mlsNumber: string): Promise<MLSListing> {
    return this.makeRequest(`/listings/mls/${mlsNumber}`)
  }

  // Get featured listings
  async getFeaturedListings(limit: number = 10): Promise<MLSListing[]> {
    return this.makeRequest(`/listings/featured?limit=${limit}`)
  }

  // Get recent listings
  async getRecentListings(limit: number = 20): Promise<MLSListing[]> {
    return this.makeRequest(`/listings/recent?limit=${limit}`)
  }

  // Get similar listings
  async getSimilarListings(listingId: string, limit: number = 6): Promise<MLSListing[]> {
    return this.makeRequest(`/listings/${listingId}/similar?limit=${limit}`)
  }

  // Get market statistics
  async getMarketStats(city?: string, state?: string): Promise<any> {
    const params = new URLSearchParams()
    if (city) params.append('city', city)
    if (state) params.append('state', state)
    
    return this.makeRequest(`/market/stats?${params.toString()}`)
  }

  // Get property history
  async getPropertyHistory(address: string, city: string, state: string): Promise<any> {
    const params = new URLSearchParams({ address, city, state })
    return this.makeRequest(`/property/history?${params.toString()}`)
  }

  // Get school information
  async getSchoolInfo(zipCode: string): Promise<any> {
    return this.makeRequest(`/schools/${zipCode}`)
  }

  // Get tax information
  async getTaxInfo(address: string, city: string, state: string): Promise<any> {
    const params = new URLSearchParams({ address, city, state })
    return this.makeRequest(`/tax/info?${params.toString()}`)
  }

  // Save listing to favorites
  async saveFavorite(userId: string, listingId: string): Promise<void> {
    return this.makeRequest('/favorites', {
      method: 'POST',
      body: JSON.stringify({ userId, listingId }),
    })
  }

  // Remove listing from favorites
  async removeFavorite(userId: string, listingId: string): Promise<void> {
    return this.makeRequest(`/favorites/${userId}/${listingId}`, {
      method: 'DELETE',
    })
  }

  // Get user favorites
  async getFavorites(userId: string): Promise<MLSListing[]> {
    return this.makeRequest(`/favorites/${userId}`)
  }

  // Contact agent about listing
  async contactAgent(listingId: string, contactInfo: {
    name: string
    email: string
    phone: string
    message: string
  }): Promise<void> {
    return this.makeRequest(`/listings/${listingId}/contact`, {
      method: 'POST',
      body: JSON.stringify(contactInfo),
    })
  }

  // Schedule viewing
  async scheduleViewing(listingId: string, viewingInfo: {
    name: string
    email: string
    phone: string
    preferredDate: string
    preferredTime: string
    message?: string
  }): Promise<void> {
    return this.makeRequest(`/listings/${listingId}/schedule`, {
      method: 'POST',
      body: JSON.stringify(viewingInfo),
    })
  }

  // Get listing analytics
  async getListingAnalytics(listingId: string): Promise<any> {
    return this.makeRequest(`/listings/${listingId}/analytics`)
  }

  // Clear cache
  clearCache(): void {
    this.cache.clear()
  }

  // Get cache statistics
  getCacheStats(): { size: number; entries: number } {
    return {
      size: this.cache.size,
      entries: Array.from(this.cache.keys()).length,
    }
  }
}

// Create singleton instance
export const mlsApi = new MLSAPIService()

// Mock data for development/demo purposes
export const mockMLSData: MLSListing[] = [
  {
    id: '1',
    mlsNumber: 'MLS-2024-001',
    address: '1234 Market Street',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94102',
    price: 1250000,
    beds: 3,
    baths: 2.5,
    sqft: 2200,
    lotSize: 0.15,
    propertyType: 'Single Family',
    listingType: 'sale',
    status: 'active',
    daysOnMarket: 15,
    yearBuilt: 1925,
    description: 'Beautiful Victorian home in the heart of San Francisco. Recently renovated with modern amenities while preserving historic charm.',
    features: ['Hardwood Floors', 'Gourmet Kitchen', 'Garden', 'Garage', 'Fireplace'],
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop'
    ],
    agent: {
      name: 'Sarah Johnson',
      phone: '(415) 555-0123',
      email: 'sarah.johnson@goldengate.com',
      company: 'Golden Gate Properties',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
    },
    schoolDistrict: 'San Francisco Unified',
    taxInfo: {
      annualTax: 12500,
      taxYear: 2024
    },
    utilities: ['Gas', 'Electric', 'Water', 'Sewer'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
    coordinates: { lat: 37.7749, lng: -122.4194 }
  },
  {
    id: '2',
    mlsNumber: 'MLS-2024-002',
    address: '5678 Pacific Heights Blvd',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94115',
    price: 850000,
    beds: 2,
    baths: 2,
    sqft: 1500,
    lotSize: 0.08,
    propertyType: 'Condo',
    listingType: 'sale',
    status: 'active',
    daysOnMarket: 8,
    yearBuilt: 2010,
    description: 'Luxury condo with stunning city views. Modern amenities and prime location.',
    features: ['City Views', 'Doorman', 'Gym', 'Pool', 'Parking'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop'
    ],
    agent: {
      name: 'Michael Chen',
      phone: '(415) 555-0456',
      email: 'michael.chen@bayarea.com',
      company: 'Bay Area Realty Group',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    schoolDistrict: 'San Francisco Unified',
    taxInfo: {
      annualTax: 8500,
      taxYear: 2024
    },
    utilities: ['Electric', 'Water', 'Sewer'],
    createdAt: '2024-01-18T09:00:00Z',
    updatedAt: '2024-01-22T11:15:00Z',
    coordinates: { lat: 37.7895, lng: -122.4091 }
  },
  {
    id: '3',
    mlsNumber: 'MLS-2024-003',
    address: '9012 Marina District Dr',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94123',
    price: 4500,
    beds: 1,
    baths: 1,
    sqft: 800,
    lotSize: 0.05,
    propertyType: 'Apartment',
    listingType: 'rental',
    status: 'active',
    daysOnMarket: 3,
    yearBuilt: 2015,
    description: 'Charming apartment in the Marina District. Walk to restaurants and shops.',
    features: ['Walk-in Closet', 'Balcony', 'In-unit Laundry', 'Pet Friendly'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop'
    ],
    agent: {
      name: 'Emily Rodriguez',
      phone: '(415) 555-0789',
      email: 'emily.rodriguez@marina.com',
      company: 'Marina District Real Estate',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    },
    schoolDistrict: 'San Francisco Unified',
    taxInfo: {
      annualTax: 0,
      taxYear: 2024
    },
    utilities: ['Water', 'Sewer'],
    createdAt: '2024-01-20T13:00:00Z',
    updatedAt: '2024-01-23T16:45:00Z',
    coordinates: { lat: 37.8024, lng: -122.4358 }
  }
]

// Mock API functions for development
export const mockMLSApi = {
  searchListings: async (filters: MLSSearchFilters): Promise<MLSSearchResponse> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    let filtered = [...mockMLSData]
    
    if (filters.query) {
      const query = filters.query.toLowerCase()
      filtered = filtered.filter(listing => 
        listing.address.toLowerCase().includes(query) ||
        listing.city.toLowerCase().includes(query) ||
        listing.mlsNumber.toLowerCase().includes(query)
      )
    }
    
    if (filters.minPrice) {
      filtered = filtered.filter(listing => listing.price >= filters.minPrice!)
    }
    
    if (filters.maxPrice) {
      filtered = filtered.filter(listing => listing.price <= filters.maxPrice!)
    }
    
    if (filters.beds) {
      filtered = filtered.filter(listing => listing.beds >= filters.beds!)
    }
    
    if (filters.baths) {
      filtered = filtered.filter(listing => listing.baths >= filters.baths!)
    }
    
    if (filters.propertyType) {
      filtered = filtered.filter(listing => listing.propertyType === filters.propertyType)
    }
    
    if (filters.listingType && filters.listingType !== 'all') {
      filtered = filtered.filter(listing => listing.listingType === filters.listingType)
    }
    
    if (filters.status) {
      filtered = filtered.filter(listing => listing.status === filters.status)
    }
    
    const page = filters.page || 1
    const limit = filters.limit || 10
    const start = (page - 1) * limit
    const end = start + limit
    
    return {
      listings: filtered.slice(start, end),
      total: filtered.length,
      page,
      limit,
      hasMore: end < filtered.length
    }
  },
  
  getListing: async (id: string): Promise<MLSListing> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const listing = mockMLSData.find(l => l.id === id)
    if (!listing) throw new Error('Listing not found')
    return listing
  },
  
  getFeaturedListings: async (limit: number = 10): Promise<MLSListing[]> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockMLSData.slice(0, limit)
  },
  
  getRecentListings: async (limit: number = 20): Promise<MLSListing[]> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockMLSData.slice(0, limit)
  },

  getMarketStats: async (city?: string, state?: string): Promise<any> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return {
      totalListings: 1247,
      activeListings: 892,
      avgDaysOnMarket: 23,
      avgPrice: 850000,
      priceChange: 5.2,
      inventoryChange: 12,
      marketTrend: 'up',
      topNeighborhoods: [
        { name: 'Pacific Heights', avgPrice: 1200000, listings: 45 },
        { name: 'Marina District', avgPrice: 950000, listings: 38 },
        { name: 'North Beach', avgPrice: 780000, listings: 52 }
      ]
    }
  }
}

