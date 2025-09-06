// MLS API Configuration
export const MLS_CONFIG = {
  // API endpoints
  BASE_URL: process.env.NEXT_PUBLIC_MLS_API_URL || 'https://api.mls.example.com',
  API_KEY: process.env.NEXT_PUBLIC_MLS_API_KEY || 'demo-key',
  
  // Cache settings
  CACHE_TIMEOUT: 5 * 60 * 1000, // 5 minutes
  
  // Rate limiting
  RATE_LIMIT: {
    REQUESTS_PER_MINUTE: 60,
    REQUESTS_PER_HOUR: 1000
  },
  
  // Search defaults
  SEARCH_DEFAULTS: {
    PAGE_SIZE: 20,
    MAX_RESULTS: 1000
  },
  
  // Supported MLS providers
  PROVIDERS: [
    'MLSListings',
    'CRMLS',
    'BrightMLS',
    'MLSGrid',
    'RealTracs',
    'MetroList',
    'CRS Data',
    'CoreLogic'
  ],
  
  // Property types
  PROPERTY_TYPES: [
    'Single Family',
    'Condo',
    'Townhouse',
    'Apartment',
    'Multi-Family',
    'Land',
    'Commercial',
    'Industrial'
  ],
  
  // Listing types
  LISTING_TYPES: [
    'sale',
    'rental',
    'auction',
    'foreclosure'
  ],
  
  // Status types
  STATUS_TYPES: [
    'active',
    'pending',
    'sold',
    'rented',
    'expired',
    'cancelled',
    'withdrawn'
  ]
}

// MLS API endpoints
export const MLS_ENDPOINTS = {
  SEARCH: '/listings/search',
  LISTING: '/listings',
  FEATURED: '/listings/featured',
  RECENT: '/listings/recent',
  SIMILAR: '/listings/similar',
  MARKET_STATS: '/market/stats',
  PROPERTY_HISTORY: '/property/history',
  SCHOOL_INFO: '/schools',
  TAX_INFO: '/tax/info',
  FAVORITES: '/favorites',
  CONTACT: '/contact',
  SCHEDULE: '/schedule',
  ANALYTICS: '/analytics'
}

// Error messages
export const MLS_ERRORS = {
  API_UNAVAILABLE: 'MLS API is currently unavailable. Please try again later.',
  INVALID_CREDENTIALS: 'Invalid MLS API credentials.',
  RATE_LIMIT_EXCEEDED: 'Rate limit exceeded. Please wait before making more requests.',
  INVALID_REQUEST: 'Invalid request parameters.',
  LISTING_NOT_FOUND: 'Listing not found.',
  SEARCH_FAILED: 'Search failed. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.'
}

// Mock data configuration
export const MOCK_CONFIG = {
  ENABLED: process.env.NODE_ENV !== 'production',
  DELAY: {
    SEARCH: 1000,
    LISTING: 500,
    FEATURED: 300,
    RECENT: 300
  }
}
