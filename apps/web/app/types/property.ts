export interface Property {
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
  featured?: boolean
  agentRating?: number
  daysOnMarket?: number
  // Enhanced properties
  address?: string
  city?: string
  state?: string
  zipCode?: string
  yearBuilt?: number
  lotSize?: number
  parking?: string
  heating?: string
  cooling?: string
  amenities?: string[]
  description?: string
  images?: string[]
  virtualTour?: string
  openHouse?: {
    date: string
    time: string
  }
  status: 'active' | 'pending' | 'sold' | 'rented'
  listingType: 'sale' | 'rental'
  mlsNumber?: string
  hoaFee?: number
  propertyTax?: number
  estimatedPayment?: number
  coordinates?: {
    lat: number
    lng: number
  }
}
