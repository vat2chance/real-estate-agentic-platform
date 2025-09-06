'use client'

import { useState } from 'react'
import { 
  XMarkIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon,
  HeartIcon,
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
  BookmarkIcon,
  EyeIcon,
  MapPinIcon,
  StarIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'

interface Story {
  id: string
  user: {
    name: string
    avatar: string
    verified: boolean
    title: string
    company: string
  }
  image: string
  type: 'property' | 'rental' | 'sold' | 'luxury'
  gradient: string
  property?: {
    price: number
    beds: number
    baths: number
    sqft: number
    location: string
    rating: number
    views: number
  }
  content?: string
  timestamp: string
  duration: number
}

interface StoriesFeatureProps {
  stories: Story[]
  isOpen: boolean
  onClose: () => void
  currentStoryIndex: number
  onStoryChange: (index: number) => void
}

export default function StoriesFeature({ 
  stories, 
  isOpen, 
  onClose, 
  currentStoryIndex, 
  onStoryChange 
}: StoriesFeatureProps) {
  const [likedStories, setLikedStories] = useState<Set<string>>(new Set())
  const [currentStory, setCurrentStory] = useState<Story>(stories[currentStoryIndex])

  const handleLike = (storyId: string) => {
    setLikedStories(prev => {
      const newLiked = new Set(prev)
      if (newLiked.has(storyId)) {
        newLiked.delete(storyId)
      } else {
        newLiked.add(storyId)
      }
      return newLiked
    })
  }

  const formatPrice = (price: number, type: 'property' | 'rental' | 'sold' | 'luxury') => {
    if (type === 'rental') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price) + '/month'
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const goToNextStory = () => {
    if (currentStoryIndex < stories.length - 1) {
      onStoryChange(currentStoryIndex + 1)
    } else {
      onClose()
    }
  }

  const goToPreviousStory = () => {
    if (currentStoryIndex > 0) {
      onStoryChange(currentStoryIndex - 1)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Story Header */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src={currentStory.user.avatar} 
              alt={currentStory.user.name} 
              className="w-10 h-10 rounded-full border-2 border-white"
            />
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-white text-lg">{currentStory.user.name}</span>
                {currentStory.user.verified && (
                  <div className="bg-blue-500 text-white p-1 rounded-full">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              <p className="text-gray-300 text-sm">{currentStory.user.title}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <XMarkIcon className="w-8 h-8" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute top-20 left-4 right-4 z-10">
        <div className="flex space-x-2">
          {stories.map((_, index) => (
            <div key={index} className="flex-1 bg-gray-600 rounded-full h-1">
              <div 
                className={`h-full rounded-full transition-all duration-300 ${
                  index <= currentStoryIndex 
                    ? 'bg-white' 
                    : 'bg-gray-600'
                }`}
                style={{
                  width: index === currentStoryIndex ? '100%' : index < currentStoryIndex ? '100%' : '0%'
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Story Content */}
      <div className="relative w-full h-full">
        <img 
          src={currentStory.image} 
          alt="Story content" 
          className="w-full h-full object-cover"
        />
        
        {/* Story Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Property Details Overlay */}
        {currentStory.property && (
          <div className="absolute bottom-20 left-4 right-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className={`font-bold text-2xl ${
                  currentStory.type === 'property' ? 'text-green-600' : 'text-purple-600'
                }`}>
                  {formatPrice(currentStory.property.price, currentStory.type)}
                </span>
                <div className="flex items-center space-x-1 text-yellow-500">
                  <StarIcon className="w-5 h-5 fill-current" />
                  <span className="text-gray-700 font-semibold">{currentStory.property.rating}</span>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                <span>{currentStory.property.beds} beds</span>
                <span>•</span>
                <span>{currentStory.property.baths} baths</span>
                <span>•</span>
                <span>{currentStory.property.sqft.toLocaleString()} sqft</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPinIcon className="w-4 h-4" />
                <span>{currentStory.property.location}</span>
              </div>
            </div>
          </div>
        )}

        {/* Story Content Text */}
        {currentStory.content && (
          <div className="absolute bottom-32 left-4 right-4">
            <p className="text-white text-lg font-medium leading-relaxed">
              {currentStory.content}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => handleLike(currentStory.id)}
                className={`transition-all duration-200 ${
                  likedStories.has(currentStory.id) 
                    ? 'text-red-500 scale-110' 
                    : 'text-white hover:text-gray-300 hover:scale-105'
                }`}
              >
                {likedStories.has(currentStory.id) ? (
                  <HeartIconSolid className="w-8 h-8" />
                ) : (
                  <HeartIcon className="w-8 h-8" />
                )}
              </button>
              <button className="text-white hover:text-gray-300 hover:scale-105 transition-all duration-200">
                <ChatBubbleLeftRightIcon className="w-8 h-8" />
              </button>
              <button className="text-white hover:text-gray-300 hover:scale-105 transition-all duration-200">
                <PaperAirplaneIcon className="w-8 h-8" />
              </button>
            </div>
            <button className="text-white hover:text-gray-300 hover:scale-105 transition-all duration-200">
              <BookmarkIcon className="w-8 h-8" />
            </button>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={goToPreviousStory}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
        >
          <ChevronLeftIcon className="w-12 h-12" />
        </button>
        <button 
          onClick={goToNextStory}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
        >
          <ChevronRightIcon className="w-12 h-12" />
        </button>
      </div>

      {/* Story Thumbnails */}
      <div className="absolute top-32 left-4 z-10">
        <div className="flex space-x-2">
          {stories.map((story, index) => (
            <button
              key={story.id}
              onClick={() => onStoryChange(index)}
              className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-200 ${
                index === currentStoryIndex 
                  ? 'border-white scale-110' 
                  : 'border-gray-400 hover:border-white'
              }`}
            >
              <img 
                src={story.image} 
                alt={story.user.name}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
