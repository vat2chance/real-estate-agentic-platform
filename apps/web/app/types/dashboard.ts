export interface DashboardStats {
  totalViews: number
  totalLikes: number
  totalShares: number
  totalComments: number
  totalListings: number
  totalGroups: number
  totalFollowers: number
  totalRevenue: number
  monthlyGrowth: {
    views: number
    likes: number
    shares: number
    comments: number
    listings: number
    revenue: number
  }
}

export interface AdCampaign {
  id: string
  name: string
  type: 'property' | 'service' | 'general'
  status: 'active' | 'paused' | 'completed' | 'draft'
  budget: number
  spent: number
  impressions: number
  clicks: number
  conversions: number
  ctr: number
  cpc: number
  cpm: number
  startDate: string
  endDate: string
  targetAudience: string
  creative: {
    title: string
    description: string
    image: string
    cta: string
  }
  performance: {
    views: number
    likes: number
    shares: number
    comments: number
    leads: number
  }
}

export interface AdCreative {
  id: string
  title: string
  description: string
  image: string
  cta: string
  status: 'active' | 'paused' | 'archived'
  performance: {
    impressions: number
    clicks: number
    conversions: number
    ctr: number
  }
  createdAt: string
  updatedAt: string
}

export interface AnalyticsData {
  date: string
  views: number
  likes: number
  shares: number
  comments: number
  revenue: number
}

export interface UserActivity {
  id: string
  type: 'listing_created' | 'listing_viewed' | 'group_joined' | 'ad_created' | 'message_sent'
  description: string
  timestamp: string
  metadata?: any
}

export interface DashboardWidget {
  id: string
  title: string
  type: 'chart' | 'stat' | 'list' | 'table'
  data: any
  size: 'small' | 'medium' | 'large'
  position: { x: number; y: number; w: number; h: number }
}
