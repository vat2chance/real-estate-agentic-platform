'use client'

import { useState } from 'react'
import { Button } from '../ui/Button'
import { 
  HeartIcon,
  ChatBubbleLeftRightIcon,
  ShareIcon,
  BookmarkIcon,
  EyeIcon,
  ClockIcon,
  MapPinIcon,
  UserIcon,
  BuildingOfficeIcon,
  ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid, BookmarkIcon as BookmarkIconSolid } from '@heroicons/react/24/solid'
import { NewsArticle } from '../../types/news'

interface NewsCardProps {
  article: NewsArticle
  onFavorite?: (articleId: string) => void
  onBookmark?: (articleId: string) => void
  onShare?: (articleId: string) => void
  onComment?: (articleId: string) => void
  isFavorite?: boolean
  isBookmarked?: boolean
  compact?: boolean
}

export function NewsCard({ 
  article, 
  onFavorite, 
  onBookmark, 
  onShare, 
  onComment,
  isFavorite = false,
  isBookmarked = false,
  compact = false
}: NewsCardProps) {
  const [showFullContent, setShowFullContent] = useState(false)

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onFavorite) {
      onFavorite(article.id)
    }
  }

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onBookmark) {
      onBookmark(article.id)
    }
  }

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onShare) {
      onShare(article.id)
    }
  }

  const handleComment = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onComment) {
      onComment(article.id)
    }
  }

  const handleExternalLink = (e: React.MouseEvent) => {
    e.stopPropagation()
    window.open(article.url, '_blank', 'noopener,noreferrer')
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`
    return date.toLocaleDateString()
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'negative':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'neutral':
        return 'bg-gray-100 text-gray-800 border-gray-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getMarketImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getCategoryDisplayName = (category: string) => {
    const displayNames: Record<string, string> = {
      'market-trends': 'Market Trends',
      'mortgage-rates': 'Mortgage Rates',
      'investment': 'Investment',
      'luxury-real-estate': 'Luxury Real Estate',
      'commercial-real-estate': 'Commercial Real Estate',
      'new-construction': 'New Construction',
      'foreclosures': 'Foreclosures',
      'rental-market': 'Rental Market',
      'government-policy': 'Government Policy',
      'technology': 'Technology',
      'sustainability': 'Sustainability',
      'international': 'International',
      'local-market': 'Local Market',
      'agent-news': 'Agent News',
      'company-news': 'Company News',
      'legal-updates': 'Legal Updates'
    }
    return displayNames[category] || category
  }

  if (compact) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-200">
        <div className="flex">
          {/* Image */}
          <div className="w-32 h-24 flex-shrink-0">
            {article.urlToImage ? (
              <img
                src={article.urlToImage}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <BuildingOfficeIcon className="w-8 h-8 text-white" />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-1">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-xs line-clamp-2">
                  {article.description}
                </p>
              </div>
            </div>

            {/* Meta */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-3">
                <span>{formatDate(article.publishedAt)}</span>
                <span>•</span>
                <span>{article.readTime} min read</span>
                {article.location?.city && (
                  <>
                    <span>•</span>
                    <span className="flex items-center">
                      <MapPinIcon className="w-3 h-3 mr-1" />
                      {article.location.city}
                    </span>
                  </>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleFavorite}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  {isFavorite ? (
                    <HeartIconSolid className="w-4 h-4 text-red-500" />
                  ) : (
                    <HeartIcon className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={handleBookmark}
                  className="text-gray-400 hover:text-blue-500 transition-colors"
                >
                  {isBookmarked ? (
                    <BookmarkIconSolid className="w-4 h-4 text-blue-500" />
                  ) : (
                    <BookmarkIcon className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300">
      {/* Image Header */}
      <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
        {article.urlToImage ? (
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BuildingOfficeIcon className="w-16 h-16 text-white/80" />
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-4 left-4 flex space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getSentimentColor(article.sentiment)}`}>
            {article.sentiment.charAt(0).toUpperCase() + article.sentiment.slice(1)}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getMarketImpactColor(article.marketImpact)}`}>
            {article.marketImpact.charAt(0).toUpperCase() + article.marketImpact.slice(1)} Impact
          </span>
          {article.featured && (
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 border border-yellow-200">
              Featured
            </span>
          )}
          {article.trending && (
            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-200">
              Trending
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex space-x-2">
          <button
            onClick={handleFavorite}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? (
              <HeartIconSolid className="w-4 h-4 text-red-500" />
            ) : (
              <HeartIcon className="w-4 h-4 text-gray-600" />
            )}
          </button>
          <button
            onClick={handleBookmark}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
            aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
          >
            {isBookmarked ? (
              <BookmarkIconSolid className="w-4 h-4 text-blue-500" />
            ) : (
              <BookmarkIcon className="w-4 h-4 text-gray-600" />
            )}
          </button>
        </div>

        {/* Category Badge */}
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
            {getCategoryDisplayName(article.category)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title and Description */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
            {article.title}
          </h3>
          <p className="text-gray-600 line-clamp-3">
            {article.description}
          </p>
        </div>

        {/* Meta Information */}
        <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              <ClockIcon className="w-4 h-4 mr-1" />
              {formatDate(article.publishedAt)}
            </span>
            <span className="flex items-center">
              <EyeIcon className="w-4 h-4 mr-1" />
              {article.views.toLocaleString()}
            </span>
            <span className="flex items-center">
              <ClockIcon className="w-4 h-4 mr-1" />
              {article.readTime} min read
            </span>
          </div>
        </div>

        {/* Source and Author */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <BuildingOfficeIcon className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{article.source.name}</p>
              {article.author && (
                <p className="text-xs text-gray-500 flex items-center">
                  <UserIcon className="w-3 h-3 mr-1" />
                  {article.author}
                </p>
              )}
            </div>
          </div>
          {article.location?.city && (
            <div className="flex items-center text-sm text-gray-500">
              <MapPinIcon className="w-4 h-4 mr-1" />
              {article.location.city}
              {article.location.state && `, ${article.location.state}`}
            </div>
          )}
        </div>

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {article.tags.slice(0, 5).map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">{article.likes}</div>
            <div className="text-xs text-gray-600">Likes</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">{article.shares}</div>
            <div className="text-xs text-gray-600">Shares</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">{article.comments}</div>
            <div className="text-xs text-gray-600">Comments</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">{article.views}</div>
            <div className="text-xs text-gray-600">Views</div>
          </div>
        </div>

        {/* Full Content Toggle */}
        {article.content && article.content.length > 200 && (
          <div className="mb-4">
            <button
              onClick={() => setShowFullContent(!showFullContent)}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              {showFullContent ? 'Show Less' : 'Read More'}
            </button>
            {showFullContent && (
              <div className="mt-3 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-700 text-sm leading-relaxed">
                  {article.content}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              onClick={handleComment}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2"
            >
              <ChatBubbleLeftRightIcon className="w-4 h-4" />
              <span>Comment</span>
            </Button>
            <Button
              onClick={handleShare}
              variant="outline"
              size="sm"
              className="flex items-center space-x-2"
            >
              <ShareIcon className="w-4 h-4" />
              <span>Share</span>
            </Button>
          </div>
          <Button
            onClick={handleExternalLink}
            size="sm"
            className="flex items-center space-x-2"
          >
            <ArrowTopRightOnSquareIcon className="w-4 h-4" />
            <span>Read Full Article</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
