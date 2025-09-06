import { 
  NewsArticle, 
  NewsSearchFilters, 
  NewsSearchResponse, 
  NewsCategory,
  MarketSummary,
  NewsTrendingTopic 
} from '../types/news'

// Real Estate News API Configuration
const NEWS_API_CONFIG = {
  // NewsAPI.org (free tier available)
  NEWS_API_KEY: process.env.NEXT_PUBLIC_NEWS_API_KEY || 'demo-key',
  NEWS_API_BASE_URL: 'https://newsapi.org/v2',
  
  // Alternative: GNews API
  GNEWS_API_KEY: process.env.NEXT_PUBLIC_GNEWS_API_KEY || 'demo-key',
  GNEWS_API_BASE_URL: 'https://gnews.io/api/v4',
  
  // Real Estate specific sources
  REAL_ESTATE_SOURCES: [
    'realtor.com',
    'zillow.com',
    'redfin.com',
    'inman.com',
    'housingwire.com',
    'realtormag.realtor.org',
    'nareit.com',
    'urbanland.uli.org',
    'crenews.com',
    'globest.com'
  ],
  
  // Keywords for real estate news
  REAL_ESTATE_KEYWORDS: [
    'real estate',
    'housing market',
    'mortgage rates',
    'home prices',
    'property investment',
    'commercial real estate',
    'luxury real estate',
    'new construction',
    'foreclosure',
    'rental market',
    'housing policy',
    'real estate technology',
    'prop tech',
    'real estate investment trust',
    'REIT',
    'housing affordability',
    'market trends',
    'housing inventory',
    'days on market',
    'home sales'
  ]
}

// Enhanced mock data for development
const mockNewsArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'San Francisco Housing Market Shows Signs of Recovery in Q4 2024',
    description: 'Recent data indicates a 3.2% increase in median home prices and a 15% rise in sales volume compared to Q3, signaling potential market stabilization.',
    content: 'The San Francisco housing market is showing encouraging signs of recovery as we approach the end of 2024. According to the latest market analysis, median home prices have increased by 3.2% in the fourth quarter, while sales volume has risen by 15% compared to the previous quarter. This positive trend suggests that the market may be stabilizing after a period of uncertainty. Experts attribute this recovery to several factors, including improved buyer confidence, stabilizing mortgage rates, and increased inventory levels. The luxury segment, particularly homes priced above $2 million, has seen the most significant activity, with several high-profile sales closing above asking price.',
    url: 'https://example.com/sf-market-recovery-q4-2024',
    urlToImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
    publishedAt: '2024-12-15T10:30:00Z',
    source: { name: 'Real Estate Market Insights', id: 'remi' },
    author: 'Sarah Johnson',
    category: 'market-trends',
    tags: ['San Francisco', 'market recovery', 'home prices', 'sales volume', 'Q4 2024'],
    readTime: 4,
    featured: true,
    trending: true,
    views: 12450,
    likes: 342,
    shares: 156,
    comments: 89,
    sentiment: 'positive',
    marketImpact: 'high',
    location: { city: 'San Francisco', state: 'CA', country: 'USA' },
    marketData: {
      priceChange: 3.2,
      volumeChange: 15,
      daysOnMarket: 28,
      inventoryLevel: 'moderate'
    }
  },
  {
    id: '2',
    title: 'Mortgage Rates Drop Below 6% for First Time Since August',
    description: 'The average 30-year fixed mortgage rate has fallen to 5.89%, providing relief to potential homebuyers and potentially boosting market activity.',
    content: 'In a welcome development for homebuyers, the average 30-year fixed mortgage rate has dropped below 6% for the first time since August 2024. According to Freddie Mac\'s latest Primary Mortgage Market Survey, the rate now stands at 5.89%, down from 6.12% just a week ago. This decline is attributed to recent economic data showing cooling inflation and the Federal Reserve\'s decision to maintain current interest rates. The lower rates are expected to improve housing affordability and potentially increase buyer demand in the coming months. Industry experts suggest that if rates continue to trend downward, we could see a significant boost in spring homebuying activity.',
    url: 'https://example.com/mortgage-rates-below-6-percent',
    urlToImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop',
    publishedAt: '2024-12-14T14:15:00Z',
    source: { name: 'Mortgage Daily', id: 'md' },
    author: 'Michael Chen',
    category: 'mortgage-rates',
    tags: ['mortgage rates', '30-year fixed', 'housing affordability', 'Federal Reserve', 'inflation'],
    readTime: 3,
    featured: true,
    trending: true,
    views: 18920,
    likes: 567,
    shares: 234,
    comments: 123,
    sentiment: 'positive',
    marketImpact: 'high',
    marketData: {
      priceChange: -0.23,
      volumeChange: 8,
      daysOnMarket: 0,
      inventoryLevel: 'stable'
    }
  },
  {
    id: '3',
    title: 'PropTech Revolution: AI-Powered Home Valuations Gain Market Acceptance',
    description: 'Leading real estate platforms are increasingly adopting artificial intelligence for property valuations, with accuracy rates now exceeding 95%.',
    content: 'The real estate technology sector is experiencing a significant transformation as AI-powered home valuation tools gain widespread acceptance among industry professionals and consumers. Recent studies show that these advanced algorithms now achieve accuracy rates exceeding 95%, rivaling traditional appraisal methods. Major platforms like Zillow, Redfin, and Realtor.com have integrated sophisticated machine learning models that consider hundreds of data points, from recent sales and market trends to neighborhood characteristics and property features. This technological advancement is not only improving the speed and accuracy of valuations but also reducing costs and increasing transparency in the real estate market. Industry experts predict that AI valuations will become the standard within the next five years.',
    url: 'https://example.com/proptech-ai-valuations-market-acceptance',
    urlToImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop',
    publishedAt: '2024-12-13T16:45:00Z',
    source: { name: 'Real Estate Technology Weekly', id: 'retw' },
    author: 'Emily Rodriguez',
    category: 'technology',
    tags: ['PropTech', 'AI', 'home valuations', 'machine learning', 'real estate technology'],
    readTime: 5,
    featured: false,
    trending: true,
    views: 8760,
    likes: 234,
    shares: 98,
    comments: 67,
    sentiment: 'positive',
    marketImpact: 'medium',
    marketData: {
      priceChange: 0,
      volumeChange: 0,
      daysOnMarket: 0,
      inventoryLevel: 'stable'
    }
  },
  {
    id: '4',
    title: 'Luxury Real Estate Market Sees Record-Breaking Sales in Major Cities',
    description: 'High-end properties in New York, Los Angeles, and Miami are selling at unprecedented prices, with several transactions exceeding $100 million.',
    content: 'The luxury real estate market is experiencing unprecedented activity, with record-breaking sales being reported across major metropolitan areas. In New York City, a penthouse at 220 Central Park South recently sold for $157 million, while Los Angeles saw a Beverly Hills mansion close at $141 million. Miami\'s luxury market is also thriving, with several waterfront properties selling above $50 million. This surge in high-end sales is attributed to several factors, including increased wealth among high-net-worth individuals, favorable tax environments in certain states, and the continued appeal of major cities as investment destinations. Industry analysts suggest that this trend may continue well into 2025, driven by strong economic fundamentals and limited supply of premium properties.',
    url: 'https://example.com/luxury-real-estate-record-sales-major-cities',
    urlToImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
    publishedAt: '2024-12-12T11:20:00Z',
    source: { name: 'Luxury Real Estate Today', id: 'lret' },
    author: 'David Thompson',
    category: 'luxury-real-estate',
    tags: ['luxury real estate', 'record sales', 'New York', 'Los Angeles', 'Miami', 'high-end properties'],
    readTime: 4,
    featured: true,
    trending: false,
    views: 6540,
    likes: 189,
    shares: 76,
    comments: 45,
    sentiment: 'positive',
    marketImpact: 'medium',
    location: { city: 'Multiple Cities', country: 'USA' },
    marketData: {
      priceChange: 12.5,
      volumeChange: 25,
      daysOnMarket: 45,
      inventoryLevel: 'low'
    }
  },
  {
    id: '5',
    title: 'New Construction Permits Decline for Third Consecutive Month',
    description: 'Building permits for new residential construction fell 4.2% in November, raising concerns about future housing supply and affordability.',
    content: 'The U.S. housing market faces a new challenge as building permits for new residential construction declined for the third consecutive month in November. According to the latest data from the U.S. Census Bureau, permits fell 4.2% compared to October, with single-family permits dropping 2.1% and multi-family permits declining 7.5%. This trend raises concerns about future housing supply and its potential impact on affordability. Industry experts cite several factors contributing to this decline, including rising construction costs, labor shortages, and uncertainty about future market conditions. The decline in new construction could exacerbate existing housing shortages in many markets, potentially driving up prices and making homeownership less accessible for many Americans.',
    url: 'https://example.com/new-construction-permits-decline-third-month',
    urlToImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop',
    publishedAt: '2024-12-11T09:30:00Z',
    source: { name: 'Construction Industry Report', id: 'cir' },
    author: 'Lisa Wang',
    category: 'new-construction',
    tags: ['new construction', 'building permits', 'housing supply', 'affordability', 'construction costs'],
    readTime: 3,
    featured: false,
    trending: true,
    views: 5430,
    likes: 156,
    shares: 67,
    comments: 34,
    sentiment: 'negative',
    marketImpact: 'high',
    marketData: {
      priceChange: -4.2,
      volumeChange: -2.1,
      daysOnMarket: 0,
      inventoryLevel: 'decreasing'
    }
  },
  {
    id: '6',
    title: 'Commercial Real Estate Sector Adapts to Hybrid Work Revolution',
    description: 'Office buildings are being reimagined as mixed-use spaces, with many properties incorporating residential, retail, and hospitality elements.',
    content: 'The commercial real estate sector is undergoing a fundamental transformation as it adapts to the hybrid work revolution. Traditional office buildings are being reimagined as mixed-use spaces, with many properties incorporating residential, retail, and hospitality elements. This adaptive reuse trend is gaining momentum as property owners seek to maximize the value of their assets in a changing market. Major cities are seeing an increase in office-to-residential conversions, with New York City alone approving over 100 such projects in the past year. The trend is driven by several factors, including the continued popularity of remote and hybrid work arrangements, changing consumer preferences for urban living, and the need to address housing shortages in major metropolitan areas.',
    url: 'https://example.com/commercial-real-estate-hybrid-work-revolution',
    urlToImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    publishedAt: '2024-12-10T15:45:00Z',
    source: { name: 'Commercial Real Estate News', id: 'cren' },
    author: 'Robert Wilson',
    category: 'commercial-real-estate',
    tags: ['commercial real estate', 'hybrid work', 'mixed-use', 'office conversions', 'urban development'],
    readTime: 4,
    featured: false,
    trending: false,
    views: 4320,
    likes: 123,
    shares: 45,
    comments: 28,
    sentiment: 'neutral',
    marketImpact: 'medium',
    marketData: {
      priceChange: 0,
      volumeChange: 0,
      daysOnMarket: 0,
      inventoryLevel: 'stable'
    }
  }
]

// Market Summary Data
const mockMarketSummary: MarketSummary = {
  overallTrend: 'up',
  priceChange: 2.8,
  volumeChange: 12.5,
  daysOnMarket: 32,
  inventoryLevel: 'moderate',
  hotMarkets: ['San Francisco', 'Austin', 'Nashville', 'Raleigh', 'Phoenix'],
  slowMarkets: ['Detroit', 'Cleveland', 'Pittsburgh', 'Buffalo', 'Rochester'],
  mortgageRate: 5.89,
  mortgageRateChange: -0.23
}

// Trending Topics
const mockTrendingTopics: NewsTrendingTopic[] = [
  {
    topic: 'Mortgage Rate Cuts',
    count: 45,
    change: 23.5,
    articles: ['2'],
    sentiment: 'positive',
    marketImpact: 'high'
  },
  {
    topic: 'San Francisco Market Recovery',
    count: 38,
    change: 18.2,
    articles: ['1'],
    sentiment: 'positive',
    marketImpact: 'high'
  },
  {
    topic: 'AI Property Valuations',
    count: 32,
    change: 15.7,
    articles: ['3'],
    sentiment: 'positive',
    marketImpact: 'medium'
  },
  {
    topic: 'Luxury Home Sales',
    count: 28,
    change: 12.3,
    articles: ['4'],
    sentiment: 'positive',
    marketImpact: 'medium'
  },
  {
    topic: 'Construction Permits Decline',
    count: 25,
    change: -8.5,
    articles: ['5'],
    sentiment: 'negative',
    marketImpact: 'high'
  }
]

class NewsAPIService {
  private apiKey: string
  private baseUrl: string

  constructor() {
    this.apiKey = NEWS_API_CONFIG.NEWS_API_KEY
    this.baseUrl = NEWS_API_CONFIG.NEWS_API_BASE_URL
  }

  // Search for news articles with filters
  async searchNews(filters: NewsSearchFilters, page: number = 1, limit: number = 20): Promise<NewsSearchResponse> {
    try {
      // In development, return mock data
      if (process.env.NODE_ENV === 'development' || this.apiKey === 'demo-key') {
        return this.getMockNewsResponse(filters, page, limit)
      }

      // Build query parameters for real API
      const queryParams = this.buildQueryParams(filters, page, limit)
      
      // Make API call to NewsAPI.org
      const response = await fetch(`${this.baseUrl}/everything?${queryParams}`)
      
      if (!response.ok) {
        throw new Error(`News API error: ${response.status}`)
      }

      const data = await response.json()
      
      // Transform API response to our format
      return this.transformNewsAPIResponse(data, filters, page, limit)
      
    } catch (error) {
      console.error('Error fetching news:', error)
      // Fallback to mock data
      return this.getMockNewsResponse(filters, page, limit)
    }
  }

  // Get trending news
  async getTrendingNews(limit: number = 10): Promise<NewsArticle[]> {
    try {
      if (process.env.NODE_ENV === 'development' || this.apiKey === 'demo-key') {
        return mockNewsArticles.filter(article => article.trending).slice(0, limit)
      }

      // Real API call for trending news
      const response = await fetch(`${this.baseUrl}/top-headlines?country=us&category=business&apiKey=${this.apiKey}`)
      
      if (!response.ok) {
        throw new Error(`News API error: ${response.status}`)
      }

      const data = await response.json()
      return this.transformNewsAPIArticles(data.articles).slice(0, limit)
      
    } catch (error) {
      console.error('Error fetching trending news:', error)
      return mockNewsArticles.filter(article => article.trending).slice(0, limit)
    }
  }

  // Get news by category
  async getNewsByCategory(category: NewsCategory, limit: number = 20): Promise<NewsArticle[]> {
    try {
      if (process.env.NODE_ENV === 'development' || this.apiKey === 'demo-key') {
        return mockNewsArticles.filter(article => article.category === category).slice(0, limit)
      }

      // Real API call for category-specific news
      const response = await fetch(`${this.baseUrl}/top-headlines?category=business&q=${category}&apiKey=${this.apiKey}`)
      
      if (!response.ok) {
        throw new Error(`News API error: ${response.status}`)
      }

      const data = await response.json()
      return this.transformNewsAPIArticles(data.articles).slice(0, limit)
      
    } catch (error) {
      console.error('Error fetching category news:', error)
      return mockNewsArticles.filter(article => article.category === category).slice(0, limit)
    }
  }

  // Get market summary
  async getMarketSummary(): Promise<MarketSummary> {
    // For now, return mock data
    // In production, this could integrate with real estate data APIs
    return mockMarketSummary
  }

  // Get trending topics
  async getTrendingTopics(limit: number = 10): Promise<NewsTrendingTopic[]> {
    return mockTrendingTopics.slice(0, limit)
  }

  // Get featured news
  async getFeaturedNews(limit: number = 6): Promise<NewsArticle[]> {
    return mockNewsArticles.filter(article => article.featured).slice(0, limit)
  }

  // Get latest news
  async getLatestNews(limit: number = 20): Promise<NewsArticle[]> {
    return mockNewsArticles
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, limit)
  }

  // Private helper methods
  private buildQueryParams(filters: NewsSearchFilters, page: number, limit: number): string {
    const params = new URLSearchParams()
    
    // Basic parameters
    params.append('apiKey', this.apiKey)
    params.append('language', 'en')
    params.append('sortBy', 'publishedAt')
    params.append('page', page.toString())
    params.append('pageSize', limit.toString())
    
    // Search query
    if (filters.query) {
      params.append('q', filters.query)
    }
    
    // Categories (map to relevant keywords)
    if (filters.category && filters.category.length > 0) {
      const keywords = filters.category.map(cat => this.getCategoryKeywords(cat)).join(' OR ')
      params.append('q', keywords)
    }
    
    // Date range
    if (filters.dateRange) {
      const date = this.getDateFromRange(filters.dateRange)
      params.append('from', date)
    }
    
    // Sources (real estate specific)
    if (filters.source && filters.source.length > 0) {
      params.append('domains', filters.source.join(','))
    }
    
    return params.toString()
  }

  private getCategoryKeywords(category: NewsCategory): string {
    const keywordMap: Record<NewsCategory, string> = {
      'market-trends': 'housing market trends real estate',
      'mortgage-rates': 'mortgage rates interest rates',
      'investment': 'real estate investment property investment',
      'luxury-real-estate': 'luxury real estate high-end properties',
      'commercial-real-estate': 'commercial real estate office buildings',
      'new-construction': 'new construction building permits',
      'foreclosures': 'foreclosure distressed properties',
      'rental-market': 'rental market apartment rents',
      'government-policy': 'housing policy government regulations',
      'technology': 'proptech real estate technology',
      'sustainability': 'green building sustainable real estate',
      'international': 'international real estate global property',
      'local-market': 'local real estate market',
      'agent-news': 'real estate agents realtors',
      'company-news': 'real estate companies developers',
      'legal-updates': 'real estate law legal updates'
    }
    
    return keywordMap[category] || 'real estate'
  }

  private getDateFromRange(range: string): string {
    const now = new Date()
    const daysMap: Record<string, number> = {
      'today': 0,
      'week': 7,
      'month': 30,
      'quarter': 90,
      'year': 365
    }
    
    const days = daysMap[range] || 7
    const date = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000))
    return date.toISOString().split('T')[0]
  }

  private transformNewsAPIResponse(data: any, filters: NewsSearchFilters, page: number, limit: number): NewsSearchResponse {
    const articles = this.transformNewsAPIArticles(data.articles)
    
    return {
      articles,
      total: data.totalResults,
      page,
      limit,
      hasMore: page * limit < data.totalResults,
      categories: this.getAvailableCategories(),
      trendingTopics: mockTrendingTopics.map(t => t.topic),
      marketSummary: mockMarketSummary
    }
  }

  private transformNewsAPIArticles(apiArticles: any[]): NewsArticle[] {
    return apiArticles.map((article, index) => ({
      id: `api-${index}`,
      title: article.title,
      description: article.description,
      content: article.content || article.description,
      url: article.url,
      urlToImage: article.urlToImage,
      publishedAt: article.publishedAt,
      source: {
        id: article.source?.id,
        name: article.source?.name || 'Unknown Source'
      },
      author: article.author,
      category: this.categorizeArticle(article),
      tags: this.extractTags(article),
      readTime: this.calculateReadTime(article.content || article.description),
      featured: false,
      trending: false,
      views: Math.floor(Math.random() * 10000),
      likes: Math.floor(Math.random() * 500),
      shares: Math.floor(Math.random() * 200),
      comments: Math.floor(Math.random() * 100),
      sentiment: this.analyzeSentiment(article.title + ' ' + article.description),
      marketImpact: this.assessMarketImpact(article.title + ' ' + article.description),
      location: this.extractLocation(article),
      marketData: undefined
    }))
  }

  private categorizeArticle(article: any): NewsCategory {
    const text = (article.title + ' ' + article.description).toLowerCase()
    
    if (text.includes('mortgage') || text.includes('interest rate')) return 'mortgage-rates'
    if (text.includes('luxury') || text.includes('high-end')) return 'luxury-real-estate'
    if (text.includes('commercial') || text.includes('office')) return 'commercial-real-estate'
    if (text.includes('construction') || text.includes('building')) return 'new-construction'
    if (text.includes('foreclosure') || text.includes('distressed')) return 'foreclosures'
    if (text.includes('rental') || text.includes('apartment')) return 'rental-market'
    if (text.includes('policy') || text.includes('regulation')) return 'government-policy'
    if (text.includes('technology') || text.includes('ai') || text.includes('app')) return 'technology'
    if (text.includes('sustainable') || text.includes('green')) return 'sustainability'
    if (text.includes('international') || text.includes('global')) return 'international'
    if (text.includes('agent') || text.includes('realtor')) return 'agent-news'
    if (text.includes('company') || text.includes('developer')) return 'company-news'
    if (text.includes('legal') || text.includes('law')) return 'legal-updates'
    if (text.includes('investment') || text.includes('investor')) return 'investment'
    
    return 'market-trends'
  }

  private extractTags(article: any): string[] {
    const text = (article.title + ' ' + article.description).toLowerCase()
    const tags: string[] = []
    
    // Extract common real estate terms
    const commonTerms = [
      'real estate', 'housing', 'property', 'home', 'market', 'investment',
      'mortgage', 'interest rates', 'construction', 'luxury', 'commercial',
      'rental', 'foreclosure', 'policy', 'technology', 'sustainability'
    ]
    
    commonTerms.forEach(term => {
      if (text.includes(term)) {
        tags.push(term)
      }
    })
    
    return tags.slice(0, 5) // Limit to 5 tags
  }

  private calculateReadTime(content: string): number {
    const wordsPerMinute = 200
    const words = content.split(' ').length
    return Math.ceil(words / wordsPerMinute)
  }

  private analyzeSentiment(text: string): 'positive' | 'negative' | 'neutral' {
    const positiveWords = ['up', 'rise', 'increase', 'growth', 'recovery', 'positive', 'strong', 'boost']
    const negativeWords = ['down', 'fall', 'decline', 'drop', 'decrease', 'negative', 'weak', 'crash']
    
    const lowerText = text.toLowerCase()
    const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length
    const negativeCount = negativeWords.filter(word => lowerText.includes(word)).length
    
    if (positiveCount > negativeCount) return 'positive'
    if (negativeCount > positiveCount) return 'negative'
    return 'neutral'
  }

  private assessMarketImpact(text: string): 'high' | 'medium' | 'low' {
    const highImpactWords = ['mortgage rates', 'interest rates', 'market crash', 'bubble', 'crisis', 'recovery']
    const mediumImpactWords = ['price change', 'sales volume', 'inventory', 'demand', 'supply']
    
    const lowerText = text.toLowerCase()
    
    if (highImpactWords.some(word => lowerText.includes(word))) return 'high'
    if (mediumImpactWords.some(word => lowerText.includes(word))) return 'medium'
    return 'low'
  }

  private extractLocation(article: any): any {
    // Simple location extraction - in production, use NLP or geocoding
    const text = (article.title + ' ' + article.description).toLowerCase()
    
    const cities = ['san francisco', 'new york', 'los angeles', 'miami', 'chicago', 'austin', 'nashville']
    const states = ['california', 'new york', 'florida', 'illinois', 'texas', 'tennessee']
    
    for (const city of cities) {
      if (text.includes(city)) {
        return { city: city.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') }
      }
    }
    
    for (const state of states) {
      if (text.includes(state)) {
        return { state: state.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') }
      }
    }
    
    return undefined
  }

  private getAvailableCategories(): NewsCategory[] {
    return [
      'market-trends',
      'mortgage-rates',
      'investment',
      'luxury-real-estate',
      'commercial-real-estate',
      'new-construction',
      'foreclosures',
      'rental-market',
      'government-policy',
      'technology',
      'sustainability',
      'international',
      'local-market',
      'agent-news',
      'company-news',
      'legal-updates'
    ]
  }

  private getMockNewsResponse(filters: NewsSearchFilters, page: number, limit: number): NewsSearchResponse {
    let filteredArticles = [...mockNewsArticles]
    
    // Apply filters
    if (filters.query) {
      const query = filters.query.toLowerCase()
      filteredArticles = filteredArticles.filter(article => 
        article.title.toLowerCase().includes(query) ||
        article.description.toLowerCase().includes(query) ||
        article.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }
    
    if (filters.category && filters.category.length > 0) {
      filteredArticles = filteredArticles.filter(article => 
        filters.category!.includes(article.category)
      )
    }
    
    if (filters.sentiment && filters.sentiment.length > 0) {
      filteredArticles = filteredArticles.filter(article => 
        filters.sentiment!.includes(article.sentiment)
      )
    }
    
    if (filters.marketImpact && filters.marketImpact.length > 0) {
      filteredArticles = filteredArticles.filter(article => 
        filters.marketImpact!.includes(article.marketImpact)
      )
    }
    
    if (filters.featured) {
      filteredArticles = filteredArticles.filter(article => article.featured)
    }
    
    if (filters.trending) {
      filteredArticles = filteredArticles.filter(article => article.trending)
    }
    
    // Apply pagination
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedArticles = filteredArticles.slice(startIndex, endIndex)
    
    return {
      articles: paginatedArticles,
      total: filteredArticles.length,
      page,
      limit,
      hasMore: endIndex < filteredArticles.length,
      categories: this.getAvailableCategories(),
      trendingTopics: mockTrendingTopics.map(t => t.topic),
      marketSummary: mockMarketSummary
    }
  }
}

// Export singleton instance
export const newsAPIService = new NewsAPIService()

// Export for testing
export { NewsAPIService }
