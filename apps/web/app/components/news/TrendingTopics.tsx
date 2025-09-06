'use client'

import { 
  FireIcon, 
  ArrowTrendingUpIcon, 
  HashtagIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  MinusIcon
} from '@heroicons/react/24/outline'
import { NewsTrendingTopic } from '../../types/news'

interface TrendingTopicsProps {
  topics: NewsTrendingTopic[]
  className?: string
  onTopicClick?: (topic: string) => void
}

export function TrendingTopics({ topics, className = '', onTopicClick }: TrendingTopicsProps) {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'rising':
        return <ArrowUpIcon className="w-4 h-4 text-green-600" />
      case 'falling':
        return <ArrowDownIcon className="w-4 h-4 text-red-600" />
      case 'stable':
        return <MinusIcon className="w-4 h-4 text-gray-600" />
      default:
        return <MinusIcon className="w-4 h-4 text-gray-600" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'rising':
        return 'text-green-600'
      case 'falling':
        return 'text-red-600'
      case 'stable':
        return 'text-gray-600'
      default:
        return 'text-gray-600'
    }
  }

  const getTrendText = (trend: string) => {
    switch (trend) {
      case 'rising':
        return 'Rising'
      case 'falling':
        return 'Falling'
      case 'stable':
        return 'Stable'
      default:
        return 'Stable'
    }
  }

  const getVolumeColor = (volume: number) => {
    if (volume >= 80) return 'bg-red-100 text-red-800'
    if (volume >= 60) return 'bg-orange-100 text-orange-800'
    if (volume >= 40) return 'bg-yellow-100 text-yellow-800'
    if (volume >= 20) return 'bg-blue-100 text-blue-800'
    return 'bg-gray-100 text-gray-800'
  }

  const getVolumeText = (volume: number) => {
    if (volume >= 80) return 'Very High'
    if (volume >= 60) return 'High'
    if (volume >= 40) return 'Medium'
    if (volume >= 20) return 'Low'
    return 'Very Low'
  }

  const handleTopicClick = (topic: string) => {
    if (onTopicClick) {
      onTopicClick(topic)
    }
  }

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <div className="flex items-center space-x-2 mb-6">
        <FireIcon className="w-6 h-6 text-orange-500" />
        <h2 className="text-2xl font-bold text-gray-900">Trending Topics</h2>
      </div>

      <div className="space-y-4">
        {topics.map((topic, index) => (
          <div 
            key={index}
            className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer hover:shadow-md ${
              topic.change > 0 
                ? 'border-green-200 bg-green-50 hover:bg-green-100' 
                : topic.change < 0
                ? 'border-red-200 bg-red-50 hover:bg-red-100'
                : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
            }`}
            onClick={() => handleTopicClick(topic.topic)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                  <HashtagIcon className="w-4 h-4 text-blue-500" />
                  <span className="font-semibold text-gray-900">{topic.topic}</span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  Trending topic with {topic.count} mentions
                </p>

                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>{topic.articles.length} articles</span>
                  <span>•</span>
                  <span>{topic.count} mentions</span>
                  <span>•</span>
                  <span>{topic.sentiment} sentiment</span>
                </div>
              </div>

              <div className="flex flex-col items-end space-y-2">
                {/* Trend Indicator */}
                <div className="flex items-center space-x-1">
                  {topic.change > 0 ? (
                    <ArrowUpIcon className="w-4 h-4 text-green-500" />
                  ) : topic.change < 0 ? (
                    <ArrowDownIcon className="w-4 h-4 text-red-500" />
                  ) : (
                    <MinusIcon className="w-4 h-4 text-gray-500" />
                  )}
                  <span className={`text-xs font-medium ${
                    topic.change > 0 ? 'text-green-600' : 
                    topic.change < 0 ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {topic.change > 0 ? 'Rising' : topic.change < 0 ? 'Falling' : 'Stable'}
                  </span>
                </div>

                {/* Volume Badge */}
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  topic.count > 100 ? 'bg-blue-100 text-blue-800' :
                  topic.count > 50 ? 'bg-green-100 text-green-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {topic.count > 100 ? 'High' : topic.count > 50 ? 'Medium' : 'Low'} Volume
                </span>

                {/* Growth Percentage */}
                <div className={`text-sm font-semibold ${
                  topic.change > 0 ? 'text-green-600' : 
                  topic.change < 0 ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {topic.change > 0 ? '+' : ''}{topic.change.toFixed(1)}%
                </div>
              </div>
            </div>



            {/* Market Impact */}
            {topic.marketImpact && (
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <ArrowTrendingUpIcon className="w-4 h-4 text-blue-500" />
                  <span className="text-xs text-gray-600">
                    Market Impact: <span className="font-medium text-gray-900">{topic.marketImpact}</span>
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* View All Topics Link */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <button className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 flex items-center justify-center space-x-2">
          <ArrowTrendingUpIcon className="w-5 h-5" />
          <span>View All Trending Topics</span>
        </button>
      </div>
    </div>
  )
}
