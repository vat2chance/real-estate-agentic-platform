'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../components/layout/Navigation'
import { NewsSearch } from '../components/news/NewsSearch'
import { NewsGrid } from '../components/news/NewsGrid'
import { MarketSummary } from '../components/news/MarketSummary'
import { TrendingTopics } from '../components/news/TrendingTopics'
import { NewsArticle, NewsSearchFilters, MarketSummary as MarketSummaryType, NewsTrendingTopic } from '../types/news'
import { newsAPIService } from '../api/news/newsAPIService'
import { 
  NewspaperIcon, 
  ChartBarIcon, 
  FireIcon,
  ViewColumnsIcon,
  ListBulletIcon,
  Bars3Icon
} from '@heroicons/react/24/outline'

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'compact'>('grid')
  const [sortBy, setSortBy] = useState('publishedAt')
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set())
  const [showContactModal, setShowContactModal] = useState<string | null>(null)
  const [marketSummary, setMarketSummary] = useState<MarketSummaryType | null>(null)
  const [trendingTopics, setTrendingTopics] = useState<NewsTrendingTopic[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalResults, setTotalResults] = useState(0)

  // Load initial data
  useEffect(() => {
    loadInitialData()
  }, [])

  const loadInitialData = async () => {
    setLoading(true)
    try {
      // Load trending news
      const trendingNews = await newsAPIService.getRealEstateNews(1, 12)
      // Convert API response to expected type
      const convertedArticles: NewsArticle[] = trendingNews.articles.map(article => ({
        ...article,
        content: article.content || article.description,
        category: 'market-trends' as const,
        tags: ['real-estate', 'market-update'],
        readTime: Math.ceil((article.content || article.description).length / 200),
        featured: false,
        trending: true,
        views: Math.floor(Math.random() * 1000),
        likes: Math.floor(Math.random() * 100),
        shares: Math.floor(Math.random() * 50),
        comments: Math.floor(Math.random() * 25),
        sentiment: 'positive' as const,
        marketImpact: 'medium' as const
      }))
      setArticles(convertedArticles)
      setFilteredArticles(convertedArticles)

      // Load market summary (mock data)
      setMarketSummary({
        overallTrend: 'up',
        priceChange: 5.2,
        volumeChange: 12.8,
        daysOnMarket: 28,
        inventoryLevel: 'Low',
        hotMarkets: ['San Francisco', 'Austin', 'Denver'],
        slowMarkets: ['Detroit', 'Cleveland'],
        mortgageRate: 6.8,
        mortgageRateChange: -0.2
      })

      // Load trending topics (mock data)
      setTrendingTopics([
        {
          topic: 'Interest Rates',
          count: 1250,
          change: 15.2,
          articles: ['1', '2', '3'],
          sentiment: 'negative',
          marketImpact: 'high'
        },
        {
          topic: 'First Time Buyers',
          count: 890,
          change: 8.7,
          articles: ['4', '5'],
          sentiment: 'positive',
          marketImpact: 'medium'
        }
      ])

      setTotalResults(trendingNews.totalResults)
    } catch (error) {
      console.error('Error loading initial news data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (filters: NewsSearchFilters) => {
    setLoading(true)
    setCurrentPage(1)
    
    try {
      const response = await newsAPIService.searchNews(filters.query || 'real estate', 1, 20)
      // Convert API response to expected type
      const convertedArticles: NewsArticle[] = response.articles.map(article => ({
        ...article,
        content: article.content || article.description,
        category: 'market-trends' as const,
        tags: ['real-estate', 'search'],
        readTime: Math.ceil((article.content || article.description).length / 200),
        featured: false,
        trending: false,
        views: Math.floor(Math.random() * 1000),
        likes: Math.floor(Math.random() * 100),
        shares: Math.floor(Math.random() * 50),
        comments: Math.floor(Math.random() * 25),
        sentiment: 'positive' as const,
        marketImpact: 'medium' as const
      }))
      setFilteredArticles(convertedArticles)
      setTotalResults(response.totalResults)
      setTotalPages(Math.ceil(response.totalResults / 20))
    } catch (error) {
      console.error('Error searching news:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleClearFilters = () => {
    setFilteredArticles(articles)
    setTotalResults(articles.length)
    setTotalPages(1)
    setCurrentPage(1)
  }

  const handleLoadMore = async () => {
    if (currentPage >= totalPages) return
    
    setLoading(true)
    try {
      const nextPage = currentPage + 1
      const response = await newsAPIService.searchNews('real estate', nextPage, 20)
      // Convert API response to expected type
      const convertedArticles: NewsArticle[] = response.articles.map(article => ({
        ...article,
        content: article.content || article.description,
        category: 'market-trends' as const,
        tags: ['real-estate', 'search'],
        readTime: Math.ceil((article.content || article.description).length / 200),
        featured: false,
        trending: false,
        views: Math.floor(Math.random() * 1000),
        likes: Math.floor(Math.random() * 100),
        shares: Math.floor(Math.random() * 50),
        comments: Math.floor(Math.random() * 25),
        sentiment: 'positive' as const,
        marketImpact: 'medium' as const
      }))
      setFilteredArticles(prev => [...prev, ...convertedArticles])
      setCurrentPage(nextPage)
    } catch (error) {
      console.error('Error loading more articles:', error)
    } finally {
      setLoading(false)
    }
  }

  const sortArticles = (articles: NewsArticle[], sortBy: string) => {
    const sorted = [...articles]
    switch (sortBy) {
      case 'publishedAt':
        return sorted.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      case 'title':
        return sorted.sort((a, b) => a.title.localeCompare(b.title))
      case 'views':
        return sorted.sort((a, b) => (b.views || 0) - (a.views || 0))
      case 'likes':
        return sorted.sort((a, b) => (b.likes || 0) - (a.likes || 0))
      case 'sentiment':
        return sorted.sort((a, b) => {
          const aScore = a.sentiment === 'positive' ? 1 : a.sentiment === 'neutral' ? 0 : -1
          const bScore = b.sentiment === 'positive' ? 1 : b.sentiment === 'neutral' ? 0 : -1
          return bScore - aScore
        })
      default:
        return sorted
    }
  }

  const handleSort = (newSortBy: string) => {
    setSortBy(newSortBy)
    const sorted = sortArticles(filteredArticles, newSortBy)
    setFilteredArticles(sorted)
  }

  const handleFavorite = (articleId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(articleId)) {
        newFavorites.delete(articleId)
      } else {
        newFavorites.add(articleId)
      }
      return newFavorites
    })
  }

  const handleBookmark = (articleId: string) => {
    setBookmarks(prev => {
      const newBookmarks = new Set(prev)
      if (newBookmarks.has(articleId)) {
        newBookmarks.delete(articleId)
      } else {
        newBookmarks.add(articleId)
      }
      return newBookmarks
    })
  }

  const handleShare = (articleId: string) => {
    const article = filteredArticles.find(a => a.id === articleId)
    if (article && navigator.share) {
      navigator.share({
        title: article.title,
        text: article.description,
        url: article.url
      })
    } else if (article) {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${article.title}\n\n${article.description}\n\n${article.url}`)
      alert('Article link copied to clipboard!')
    }
  }

  const handleComment = (articleId: string) => {
    // TODO: Implement comment functionality
    console.log('Comment on article:', articleId)
  }

  const handleTopicClick = (topic: string) => {
    // Search for articles related to the clicked topic
    handleSearch({ query: topic })
  }

  const sortedArticles = sortArticles(filteredArticles, sortBy)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <NewspaperIcon className="w-8 h-8 text-blue-600" />
              <h1 className="text-4xl font-bold text-gray-900">Real Estate News</h1>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed with the latest real estate market trends, mortgage rates, and industry insights
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8">
            <NewsSearch 
              onSearch={handleSearch} 
              onClearFilters={handleClearFilters}
              totalResults={totalResults}
              loading={loading}
            />
          </div>

          {/* Results Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between mb-6">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <span className="text-lg font-semibold text-gray-900">
                {totalResults} articles found
              </span>
              {loading && (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span className="text-sm text-gray-600">Loading...</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-4">
              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => handleSort(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="publishedAt">Latest</option>
                <option value="title">Title A-Z</option>
                <option value="views">Most Viewed</option>
                <option value="likes">Most Liked</option>
                <option value="sentiment">Sentiment</option>
              </select>

              {/* View Mode Toggle */}
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <ViewColumnsIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'list' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <ListBulletIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('compact')}
                  className={`p-2 rounded-md transition-colors ${
                    viewMode === 'compact' 
                      ? 'bg-white text-blue-600 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Bars3Icon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Sidebar - Market Summary & Trending Topics */}
            <div className="lg:col-span-1 space-y-6">
              {marketSummary && (
                <MarketSummary data={marketSummary} />
              )}
              
              {trendingTopics.length > 0 && (
                <TrendingTopics 
                  topics={trendingTopics} 
                  onTopicClick={handleTopicClick}
                />
              )}
            </div>

            {/* Main Content - News Articles */}
            <div className="lg:col-span-3">
              <NewsGrid
                articles={sortedArticles}
                loading={loading}
                onFavorite={handleFavorite}
                onBookmark={handleBookmark}
                onShare={handleShare}
                onComment={handleComment}
                favorites={favorites}
                bookmarks={bookmarks}
                viewMode={viewMode}
              />

              {/* Load More Button */}
              {currentPage < totalPages && (
                <div className="text-center mt-8">
                  <button
                    onClick={handleLoadMore}
                    disabled={loading}
                    className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {loading ? 'Loading...' : 'Load More Articles'}
                  </button>
                </div>
              )}

              {/* No Results */}
              {!loading && sortedArticles.length === 0 && (
                <div className="text-center py-12">
                  <NewspaperIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your search criteria or browse our trending topics
                  </p>
                  <button
                    onClick={handleClearFilters}
                    className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
