'use client'

import { useState } from 'react'
import { Navigation } from './layout/Navigation'
import { 
  HeartIcon,
  ChatBubbleLeftRightIcon,
  ShareIcon,
  BookmarkIcon,
  EllipsisHorizontalIcon,
  MapPinIcon,
  StarIcon,
  CalendarDaysIcon,
  UserGroupIcon,
  BuildingOffice2Icon,
  PhoneIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  CameraIcon,
  SparklesIcon,
  TrophyIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'

interface UserProfileProps {
  username: string
}

export default function UserProfile({ username }: UserProfileProps) {
  const [activeTab, setActiveTab] = useState<'posts' | 'properties' | 'about' | 'reviews'>('posts')
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set(['2']))

  // Mock user data
  const user = {
    username: username,
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    verified: true,
    title: 'Senior Real Estate Agent',
    company: 'Golden Gate Properties',
    location: 'San Francisco, CA',
    connections: 1247,
    properties: 89,
    reviews: 156,
    rating: 4.8,
    bio: 'Dedicated real estate professional with 8+ years of experience helping clients find their dream homes in the Bay Area. Specializing in luxury properties and first-time homebuyers.',
    phone: '+1 (415) 555-0123',
    email: 'sarah.johnson@goldengateproperties.com',
    website: 'www.sarahjohnsonrealty.com',
    specialties: ['Luxury Properties', 'First-Time Buyers', 'Investment Properties', 'Relocation Services'],
    languages: ['English', 'Spanish'],
    certifications: ['Certified Luxury Home Specialist', 'Certified Residential Specialist'],
    awards: ['Top Producer 2023', 'Best of the Bay 2022', 'Million Dollar Club 2021']
  }

  const userPosts = [
    {
      id: '1',
      type: 'property',
      listingType: 'sale' as const,
      content: 'Just listed this gorgeous downtown loft! ✨ Perfect for young professionals looking for modern living in the heart of the city. What do you think? 🏙️',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=600&fit=crop',
      property: {
        price: 850000,
        beds: 2,
        baths: 2,
        sqft: 1200,
        location: 'Downtown, San Francisco',
        rating: 4.8,
        views: 1247
      },
      likes: 234,
      comments: 18,
      shares: 12,
      timestamp: '2h',
      liked: false
    },
    {
      id: '2',
      type: 'property',
      listingType: 'sale' as const,
      content: 'SOLD in 3 days! 🎉 This beautiful family home in Marina District found its perfect match. Thank you to the amazing Johnson family! 🏡💕',
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=600&fit=crop',
      property: {
        price: 1200000,
        beds: 4,
        baths: 3,
        sqft: 2800,
        location: 'Marina District',
        rating: 4.9,
        views: 654
      },
      likes: 421,
      comments: 67,
      shares: 28,
      timestamp: '6h',
      liked: true
    }
  ]

  const userProperties = [
    {
      id: '1',
      title: 'Luxury Downtown Loft',
      price: 850000,
      beds: 2,
      baths: 2,
      sqft: 1200,
      location: 'Downtown, San Francisco',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      status: 'For Sale',
      views: 1247,
      rating: 4.8
    },
    {
      id: '2',
      title: 'Marina District Family Home',
      price: 1200000,
      beds: 4,
      baths: 3,
      sqft: 2800,
      location: 'Marina District',
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop',
      status: 'Sold',
      views: 654,
      rating: 4.9
    }
  ]

  const userReviews = [
    {
      id: '1',
      reviewer: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      rating: 5,
      comment: 'Sarah was incredible throughout our entire home buying process. Her knowledge of the market and attention to detail made everything so smooth.',
      timestamp: '2 weeks ago',
      property: 'Marina District Home'
    },
    {
      id: '2',
      reviewer: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      rating: 5,
      comment: 'Professional, responsive, and truly cares about her clients. Found us the perfect home within our budget and timeline.',
      timestamp: '1 month ago',
      property: 'Downtown Loft'
    }
  ]

  const handleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newLiked = new Set(prev)
      if (newLiked.has(postId)) {
        newLiked.delete(postId)
      } else {
        newLiked.add(postId)
      }
      return newLiked
    })
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20">
        {/* Profile Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6 py-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
              {/* Profile Image */}
              <div className="relative">
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-32 h-32 rounded-full border-4 border-white shadow-lg"
                />
                <button className="absolute -bottom-2 -right-2 bg-pink-500 text-white p-3 rounded-full hover:bg-pink-600 transition-colors">
                  <CameraIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Profile Info */}
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                  {user.verified && (
                    <div className="bg-blue-500 text-white p-2 rounded-full">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                <p className="text-xl text-gray-600 mb-1">{user.title}</p>
                <p className="text-gray-500 mb-3">{user.company}</p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-2">
                    <MapPinIcon className="w-4 h-4" />
                    <span>{user.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <StarIcon className="w-4 h-4 text-yellow-500" />
                    <span>{user.rating} ({user.reviews} reviews)</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center space-x-8 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{user.connections}</div>
                    <div className="text-sm text-gray-600">Connections</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{user.properties}</div>
                    <div className="text-sm text-gray-600">Properties</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{user.reviews}</div>
                    <div className="text-sm text-gray-600">Reviews</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center space-x-4">
                  <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
                    <ChatBubbleLeftRightIcon className="w-5 h-5" />
                    <span>Message</span>
                  </button>
                  <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 flex items-center space-x-2">
                    <CalendarDaysIcon className="w-5 h-5" />
                    <span>Schedule Meeting</span>
                  </button>
                  <button className="bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 flex items-center space-x-2">
                    <UserGroupIcon className="w-5 h-5" />
                    <span>Connect</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Tabs */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex space-x-8">
              {[
                { key: 'posts', label: 'Posts', count: userPosts.length },
                { key: 'properties', label: 'Properties', count: userProperties.length },
                { key: 'about', label: 'About', count: null },
                { key: 'reviews', label: 'Reviews', count: userReviews.length }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`py-4 px-2 border-b-2 font-semibold text-sm transition-colors ${
                    activeTab === tab.key
                      ? 'border-pink-500 text-pink-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                  {tab.count !== null && (
                    <span className="ml-2 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="max-w-6xl mx-auto px-6 py-8">
          {activeTab === 'posts' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {userPosts.map((post) => (
                <div key={post.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                  {/* Post Header */}
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center space-x-4">
                      <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full" />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-bold text-gray-900">{user.name}</span>
                          {user.verified && (
                            <div className="bg-blue-500 text-white p-1 rounded-full">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <p className="text-gray-500 text-sm">{post.timestamp}</p>
                      </div>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="p-6">
                    <p className="text-gray-900 mb-4">{post.content}</p>
                    
                    {/* Property Image */}
                    <div className="relative mb-4">
                      <img src={post.image} alt="Property" className="w-full aspect-square object-cover rounded-xl" />
                      <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {post.property.rating} ⭐
                      </div>
                    </div>

                    {/* Property Details */}
                    <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-4 mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-bold text-2xl text-green-600">
                          {formatPrice(post.property.price)}
                        </span>
                        <div className="flex items-center space-x-1 text-yellow-500">
                          <StarIcon className="w-5 h-5 fill-current" />
                          <span className="text-gray-700 font-semibold">{post.property.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                        <span>{post.property.beds} beds</span>
                        <span>•</span>
                        <span>{post.property.baths} baths</span>
                        <span>•</span>
                        <span>{post.property.sqft.toLocaleString()} sqft</span>
                      </div>
                      <p className="text-gray-700 font-medium">{post.property.location}</p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <button 
                          onClick={() => handleLike(post.id)}
                          className={`transition-all duration-200 ${
                            likedPosts.has(post.id) 
                              ? 'text-red-500 scale-110' 
                              : 'text-gray-600 hover:text-gray-900 hover:scale-105'
                          }`}
                        >
                          {likedPosts.has(post.id) ? (
                            <HeartIconSolid className="w-7 h-7" />
                          ) : (
                            <HeartIcon className="w-7 h-7" />
                          )}
                        </button>
                        <button className="text-gray-600 hover:text-gray-900 hover:scale-105 transition-all duration-200">
                          <ChatBubbleLeftRightIcon className="w-7 h-7" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900 hover:scale-105 transition-all duration-200">
                          <ShareIcon className="w-7 h-7" />
                        </button>
                      </div>
                      <button className="text-gray-600 hover:text-gray-900 hover:scale-105 transition-all duration-200">
                        <BookmarkIcon className="w-7 h-7" />
                      </button>
                    </div>

                    {/* Engagement */}
                    <div className="mt-4 text-sm text-gray-500">
                      <span className="font-semibold">{post.likes} likes</span>
                      <span className="mx-2">•</span>
                      <span>{post.comments} comments</span>
                      <span className="mx-2">•</span>
                      <span>{post.shares} shares</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'properties' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userProperties.map((property) => (
                <div key={property.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative">
                    <img src={property.image} alt={property.title} className="w-full h-48 object-cover" />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        property.status === 'Sold' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-blue-500 text-white'
                      }`}>
                        {property.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{property.title}</h3>
                    <p className="text-2xl font-bold text-green-600 mb-3">{formatPrice(property.price)}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                      <span>{property.beds} beds</span>
                      <span>•</span>
                      <span>{property.baths} baths</span>
                      <span>•</span>
                      <span>{property.sqft.toLocaleString()} sqft</span>
                    </div>
                    <p className="text-gray-700 mb-4">{property.location}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>👁️ {property.views} views</span>
                      <div className="flex items-center space-x-1">
                        <StarIcon className="w-4 h-4 text-yellow-500" />
                        <span>{property.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'about' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Bio */}
              <div className="lg:col-span-2">
                <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">About</h3>
                  <p className="text-gray-700 leading-relaxed">{user.bio}</p>
                </div>

                {/* Specialties */}
                <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {user.specialties.map((specialty) => (
                      <span key={specialty} className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm font-medium">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certifications & Awards */}
                <div className="bg-white border border-gray-200 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Certifications & Awards</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Certifications</h4>
                      <ul className="space-y-2">
                        {user.certifications.map((cert) => (
                          <li key={cert} className="flex items-center space-x-2 text-gray-700">
                            <TrophyIcon className="w-4 h-4 text-yellow-500" />
                            <span>{cert}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Awards</h4>
                      <ul className="space-y-2">
                        {user.awards.map((award) => (
                          <li key={award} className="flex items-center space-x-2 text-gray-700">
                            <ArrowTrendingUpIcon className="w-4 h-4 text-green-500" />
                            <span>{award}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                <div className="bg-white border border-gray-200 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <PhoneIcon className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-700">{user.phone}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <EnvelopeIcon className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-700">{user.email}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <GlobeAltIcon className="w-5 h-5 text-gray-500" />
                      <span className="text-gray-700">{user.website}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {user.languages.map((language) => (
                      <span key={language} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        {language}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {userReviews.map((review) => (
                <div key={review.id} className="bg-white border border-gray-200 rounded-2xl p-6">
                  <div className="flex items-start space-x-4">
                    <img src={review.avatar} alt={review.reviewer} className="w-12 h-12 rounded-full" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-semibold text-gray-900">{review.reviewer}</span>
                        <div className="flex items-center space-x-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <StarIcon key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700 mb-2">{review.comment}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{review.property}</span>
                        <span>{review.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

