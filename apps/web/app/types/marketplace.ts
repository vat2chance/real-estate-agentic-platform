export interface MarketplaceListing {
  id: string
  title: string
  description: string
  price: number
  category: 'furniture' | 'home-decor' | 'appliances' | 'electronics' | 'clothing' | 'books' | 'sports' | 'toys' | 'automotive' | 'other'
  condition: 'new' | 'like-new' | 'good' | 'fair' | 'poor'
  location: string
  images: string[]
  seller: {
    id: string
    name: string
    avatar: string
    verified: boolean
    rating: number
    reviewCount: number
    joinedDate: string
  }
  status: 'available' | 'pending' | 'sold'
  createdAt: string
  updatedAt: string
  views: number
  likes: number
  isLiked: boolean
  isSaved: boolean
  tags: string[]
  negotiable: boolean
  deliveryAvailable: boolean
  pickupOnly: boolean
}

export interface CreateListingData {
  title: string
  description: string
  price: number
  category: string
  condition: string
  location: string
  images: string[]
  negotiable: boolean
  deliveryAvailable: boolean
  pickupOnly: boolean
  tags: string[]
}

export interface MarketplaceFilter {
  category: string
  condition: string
  priceMin: number
  priceMax: number
  location: string
  negotiable: boolean
  deliveryAvailable: boolean
  sortBy: 'newest' | 'oldest' | 'price-low' | 'price-high' | 'distance'
}

export interface MarketplaceMessage {
  id: string
  listingId: string
  senderId: string
  receiverId: string
  content: string
  timestamp: string
  isRead: boolean
}

export interface MarketplaceReview {
  id: string
  listingId: string
  reviewerId: string
  revieweeId: string
  rating: number
  comment: string
  timestamp: string
}
