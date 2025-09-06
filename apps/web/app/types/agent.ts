export interface Agent {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  licenseNumber: string
  specializations: string[]
  experienceYears: number
  rating: number
  totalSales: number
  totalListings: number
  profileImage?: string
  bio?: string
  company?: string
  office?: string
  languages?: string[]
  certifications?: string[]
  awards?: string[]
  socialMedia?: {
    linkedin?: string
    twitter?: string
    instagram?: string
    facebook?: string
  }
  contactInfo?: {
    website?: string
    officePhone?: string
    officeAddress?: string
  }
  availability?: {
    monday: string[]
    tuesday: string[]
    wednesday: string[]
    thursday: string[]
    friday: string[]
    saturday: string[]
    sunday: string[]
  }
  featured?: boolean
  verified?: boolean
  activeListings?: Property[]
  recentSales?: Property[]
  clientTestimonials?: Testimonial[]
  responseTime?: string
  serviceAreas?: string[]
  specialties?: {
    residential?: boolean
    commercial?: boolean
    luxury?: boolean
    firstTimeBuyers?: boolean
    investors?: boolean
    international?: boolean
    newConstruction?: boolean
    waterfront?: boolean
    historic?: boolean
  }
  stats?: {
    averageDaysOnMarket: number
    listToSaleRatio: number
    clientSatisfactionScore: number
    repeatClientRate: number
    referralRate: number
  }
}

export interface Property {
  id: string
  title: string
  price: number
  address: string
  city: string
  state: string
  zipCode: string
  image: string
  status: 'active' | 'pending' | 'sold' | 'rented'
  listingType: 'sale' | 'rental'
}

export interface Testimonial {
  id: string
  clientName: string
  clientImage?: string
  rating: number
  comment: string
  date: string
  propertyType: string
  transactionType: 'buy' | 'sell' | 'rent'
}

export interface AgentSearchFilters {
  location?: string
  specializations?: string[]
  experienceYears?: number
  minRating?: number
  minSales?: number
  languages?: string[]
  serviceAreas?: string[]
  specialties?: string[]
  availability?: string[]
  verified?: boolean
  featured?: boolean
}

export interface AgentSearchResponse {
  agents: Agent[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export interface AgentContactRequest {
  agentId: string
  clientName: string
  clientEmail: string
  clientPhone?: string
  message: string
  propertyInterest?: string
  preferredContactMethod: 'email' | 'phone' | 'text'
  urgency: 'low' | 'medium' | 'high'
}

export interface AgentAvailability {
  agentId: string
  date: string
  timeSlots: {
    start: string
    end: string
    available: boolean
    bookedBy?: string
  }[]
}

export interface AgentReview {
  id: string
  agentId: string
  reviewerName: string
  reviewerImage?: string
  rating: number
  review: string
  date: string
  helpful: number
  verified: boolean
  transactionType?: 'buy' | 'sell' | 'rent'
  propertyType?: string
}

export interface AgentStats {
  totalListings: number
  activeListings: number
  soldThisMonth: number
  soldThisYear: number
  averageDaysOnMarket: number
  listToSaleRatio: number
  clientSatisfactionScore: number
  responseTime: string
  totalReviews: number
  averageRating: number
}
