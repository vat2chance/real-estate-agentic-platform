export interface NewsArticle {
  id: string
  title: string
  description: string
  content: string
  url: string
  urlToImage?: string
  publishedAt: string
  source: {
    id?: string
    name: string
  }
  author?: string
  category: NewsCategory
  tags: string[]
  readTime: number // in minutes
  featured: boolean
  trending: boolean
  views: number
  likes: number
  shares: number
  comments: number
  sentiment: 'positive' | 'negative' | 'neutral'
  marketImpact: 'high' | 'medium' | 'low'
  location?: {
    city?: string
    state?: string
    country?: string
    coordinates?: {
      lat: number
      lng: number
    }
  }
  relatedProperties?: string[] // Property IDs
  relatedAgents?: string[] // Agent IDs
  marketData?: {
    priceChange?: number
    volumeChange?: number
    daysOnMarket?: number
    inventoryLevel?: string
  }
}

export type NewsCategory = 
  | 'market-trends'
  | 'mortgage-rates'
  | 'investment'
  | 'luxury-real-estate'
  | 'commercial-real-estate'
  | 'new-construction'
  | 'foreclosures'
  | 'rental-market'
  | 'government-policy'
  | 'technology'
  | 'sustainability'
  | 'international'
  | 'local-market'
  | 'agent-news'
  | 'company-news'
  | 'legal-updates'

export interface NewsSearchFilters {
  query?: string
  category?: NewsCategory[]
  location?: string
  dateRange?: 'today' | 'week' | 'month' | 'quarter' | 'year'
  startDate?: string
  endDate?: string
  sentiment?: ('positive' | 'negative' | 'neutral')[]
  marketImpact?: ('high' | 'medium' | 'low')[]
  featured?: boolean
  trending?: boolean
  tags?: string[]
  source?: string[]
  author?: string
}

export interface NewsSearchResponse {
  articles: NewsArticle[]
  total: number
  page: number
  limit: number
  hasMore: boolean
  categories: NewsCategory[]
  trendingTopics: string[]
  marketSummary: MarketSummary
}

export interface MarketSummary {
  overallTrend: 'up' | 'down' | 'stable'
  priceChange: number
  volumeChange: number
  daysOnMarket: number
  inventoryLevel: string
  hotMarkets: string[]
  slowMarkets: string[]
  mortgageRate: number
  mortgageRateChange: number
}

export interface NewsSource {
  id: string
  name: string
  description: string
  url: string
  logo?: string
  category: NewsCategory[]
  reliability: number // 1-10 scale
  lastUpdated: string
  articleCount: number
  verified: boolean
}

export interface NewsTrendingTopic {
  topic: string
  count: number
  change: number // percentage change
  articles: string[] // Article IDs
  sentiment: 'positive' | 'negative' | 'neutral'
  marketImpact: 'high' | 'medium' | 'low'
}

export interface NewsComment {
  id: string
  articleId: string
  userId: string
  userName: string
  userAvatar?: string
  content: string
  timestamp: string
  likes: number
  replies: Comment[]
  isVerified: boolean
}

export interface NewsAnalytics {
  totalViews: number
  totalLikes: number
  totalShares: number
  totalComments: number
  averageReadTime: number
  topCategories: Array<{
    category: NewsCategory
    count: number
    percentage: number
  }>
  topSources: Array<{
    source: string
    count: number
    percentage: number
  }>
  engagementRate: number
  trendingKeywords: string[]
  marketSentiment: {
    positive: number
    negative: number
    neutral: number
  }
}

export interface NewsPreferences {
  userId: string
  categories: NewsCategory[]
  locations: string[]
  sources: string[]
  keywords: string[]
  emailAlerts: boolean
  pushNotifications: boolean
  digestFrequency: 'daily' | 'weekly' | 'monthly'
  marketUpdates: boolean
  breakingNews: boolean
}

export interface NewsAPIResponse {
  status: string
  totalResults: number
  articles: NewsArticle[]
  sources?: NewsSource[]
  error?: string
  code?: string
}

export interface NewsBookmark {
  id: string
  userId: string
  articleId: string
  timestamp: string
  notes?: string
  tags?: string[]
}

export interface NewsShare {
  id: string
  articleId: string
  userId: string
  platform: 'email' | 'twitter' | 'facebook' | 'linkedin' | 'whatsapp'
  timestamp: string
  recipientCount?: number
}
