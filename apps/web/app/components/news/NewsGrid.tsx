'use client'

import { NewsCard } from './NewsCard'
import { NewsArticle } from '../../types/news'

interface NewsGridProps {
  articles?: NewsArticle[]
  loading?: boolean
  onFavorite?: (articleId: string) => void
  onBookmark?: (articleId: string) => void
  onShare?: (articleId: string) => void
  onComment?: (articleId: string) => void
  favorites?: Set<string>
  bookmarks?: Set<string>
  viewMode?: 'grid' | 'list' | 'compact'
}

export function NewsGrid({ 
  articles = [], 
  loading = false, 
  onFavorite, 
  onBookmark, 
  onShare, 
  onComment,
  favorites = new Set(),
  bookmarks = new Set(),
  viewMode = 'grid'
}: NewsGridProps) {
  if (loading) {
    return (
      <div className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading news articles...</p>
          </div>
        </div>
      </div>
    )
  }

  if (articles.length === 0) {
    return (
      <div className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 text-gray-400 mb-4">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No news articles found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search criteria or browse our featured articles
            </p>
          </div>
        </div>
      </div>
    )
  }

  const renderGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {articles.map((article) => (
        <NewsCard 
          key={article.id} 
          article={article}
          onFavorite={onFavorite}
          onBookmark={onBookmark}
          onShare={onShare}
          onComment={onComment}
          isFavorite={favorites.has(article.id)}
          isBookmarked={bookmarks.has(article.id)}
        />
      ))}
    </div>
  )

  const renderList = () => (
    <div className="space-y-6">
      {articles.map((article) => (
        <NewsCard 
          key={article.id} 
          article={article}
          onFavorite={onFavorite}
          onBookmark={onBookmark}
          onShare={onShare}
          onComment={onComment}
          isFavorite={favorites.has(article.id)}
          isBookmarked={bookmarks.has(article.id)}
        />
      ))}
    </div>
  )

  const renderCompact = () => (
    <div className="space-y-4">
      {articles.map((article) => (
        <NewsCard 
          key={article.id} 
          article={article}
          onFavorite={onFavorite}
          onBookmark={onBookmark}
          onShare={onShare}
          onComment={onComment}
          isFavorite={favorites.has(article.id)}
          isBookmarked={bookmarks.has(article.id)}
          compact={true}
        />
      ))}
    </div>
  )

  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* News Grid */}
        {viewMode === 'grid' && renderGrid()}
        {viewMode === 'list' && renderList()}
        {viewMode === 'compact' && renderCompact()}
      </div>
    </section>
  )
}
