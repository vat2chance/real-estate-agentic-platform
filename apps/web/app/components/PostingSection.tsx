'use client'

import { useState } from 'react'
import {
  UserCircleIcon, PhotoIcon, VideoCameraIcon, MapPinIcon, HomeIcon,
  BuildingOffice2Icon, CurrencyDollarIcon, HeartIcon, ChatBubbleLeftRightIcon,
  ShareIcon, BookmarkIcon, EllipsisHorizontalIcon, PaperAirplaneIcon,
  SparklesIcon, CalendarDaysIcon, PhoneIcon, EnvelopeIcon, CheckCircleIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'
import PhotoUpload from './PhotoUpload'
import PhotoGallery from './PhotoGallery'

interface Post {
  id: string
  type: 'client-request' | 'realtor-listing'
  user: {
    name: string
    avatar: string
    verified: boolean
    title: string
    company: string
    isRealtor: boolean
  }
  content: string
  images?: string[]
  video?: string
  location?: string
  budget?: {
    min: number
    max: number
  }
  requirements?: {
    beds: number
    baths: number
    sqft: number
    propertyType: string
  }
  propertyDetails?: {
    price: number
    beds: number
    baths: number
    sqft: number
    address: string
    mlsNumber: string
  }
  likes: number
  comments: Comment[]
  shares: number
  timestamp: string
  tags: string[]
}

interface Comment {
  id: string
  user: {
    name: string
    avatar: string
    verified: boolean
    isRealtor: boolean
  }
  content: string
  timestamp: string
  likes: number
  replies: Comment[]
}

interface PostingSectionProps {
  onPostCreated?: (post: Post) => void
}

export default function PostingSection({ onPostCreated }: PostingSectionProps) {
  const [showCreatePost, setShowCreatePost] = useState(false)
  const [postType, setPostType] = useState<'client-request' | 'realtor-listing'>('client-request')
  const [postContent, setPostContent] = useState('')
  const [selectedImages, setSelectedImages] = useState<string[]>([])
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)
  const [location, setLocation] = useState('')
  const [budget, setBudget] = useState({ min: '', max: '' })
  const [requirements, setRequirements] = useState({ beds: '', baths: '', sqft: '', propertyType: '' })
  const [propertyDetails, setPropertyDetails] = useState({ price: '', beds: '', baths: '', sqft: '', address: '', mlsNumber: '' })
  const [tags, setTags] = useState<string[]>([])
  const [newTag, setNewTag] = useState('')
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      type: 'realtor-listing',
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        verified: true,
        title: 'Senior Real Estate Agent',
        company: 'Golden Gate Properties',
        isRealtor: true
      },
      content: 'Just listed this stunning 3-bedroom home in the heart of San Francisco! Perfect for families looking for modern amenities and great location.',
      images: [
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop'
      ],
      location: 'San Francisco, CA',
      propertyDetails: {
        price: 1250000,
        beds: 3,
        baths: 2.5,
        sqft: 2200,
        address: '123 Market Street',
        mlsNumber: 'SF123456'
      },
      likes: 24,
      comments: [],
      shares: 8,
      timestamp: '2 hours ago',
      tags: ['san-francisco', 'family-home', 'modern']
    },
    {
      id: '2',
      type: 'client-request',
      user: {
        name: 'Mike Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        verified: true,
        title: 'Home Buyer',
        company: 'Tech Professional',
        isRealtor: false
      },
      content: 'Looking for a 2-bedroom condo in downtown area. Budget up to $800k. Must have parking and be pet-friendly.',
      images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop'
      ],
      location: 'Downtown San Francisco',
      budget: { min: 600000, max: 800000 },
      requirements: {
        beds: 2,
        baths: 2,
        sqft: 1200,
        propertyType: 'Condo'
      },
      likes: 12,
      comments: [],
      shares: 3,
      timestamp: '5 hours ago',
      tags: ['condo', 'downtown', 'pet-friendly']
    }
  ])
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set())
  const [showComments, setShowComments] = useState<Set<string>>(new Set())
  const [newComments, setNewComments] = useState<Record<string, string>>({})

  // Mock user data
  const currentUser = {
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    verified: true,
    title: 'Senior Real Estate Agent',
    company: 'Golden Gate Properties',
    isRealtor: true
  }

  const handleCreatePost = () => {
    const newPost: Post = {
      id: Date.now().toString(),
      type: postType,
      user: currentUser,
      content: postContent,
      images: selectedImages,
      video: selectedVideo || undefined,
      location: location || undefined,
      budget: budget.min && budget.max ? { min: parseInt(budget.min), max: parseInt(budget.max) } : undefined,
      requirements: requirements.beds && requirements.baths ? {
        beds: parseInt(requirements.beds),
        baths: parseFloat(requirements.baths),
        sqft: parseInt(requirements.sqft),
        propertyType: requirements.propertyType
      } : undefined,
      propertyDetails: propertyDetails.price ? {
        price: parseInt(propertyDetails.price),
        beds: parseInt(propertyDetails.beds),
        baths: parseFloat(propertyDetails.baths),
        sqft: parseInt(propertyDetails.sqft),
        address: propertyDetails.address,
        mlsNumber: propertyDetails.mlsNumber
      } : undefined,
      likes: 0,
      comments: [],
      shares: 0,
      timestamp: 'Just now',
      tags
    }

    setPosts([newPost, ...posts])
    setShowCreatePost(false)
    resetForm()
    onPostCreated?.(newPost)
  }

  const resetForm = () => {
    setPostContent('')
    setSelectedImages([])
    setSelectedVideo(null)
    setLocation('')
    setBudget({ min: '', max: '' })
    setRequirements({ beds: '', baths: '', sqft: '', propertyType: '' })
    setPropertyDetails({ price: '', beds: '', baths: '', sqft: '', address: '', mlsNumber: '' })
    setTags([])
    setNewTag('')
  }

  const handleLike = (postId: string) => {
    const newLikedPosts = new Set(likedPosts)
    if (newLikedPosts.has(postId)) {
      newLikedPosts.delete(postId)
    } else {
      newLikedPosts.add(postId)
    }
    setLikedPosts(newLikedPosts)
  }

  const handleComment = (postId: string) => {
    const comment = newComments[postId]
    if (!comment?.trim()) return

    const newComment: Comment = {
      id: Date.now().toString(),
      user: currentUser,
      content: comment,
      timestamp: 'Just now',
      likes: 0,
      replies: []
    }

    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, comments: [...post.comments, newComment] }
        : post
    ))

    setNewComments({ ...newComments, [postId]: '' })
  }

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()])
      setNewTag('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove))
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
    <div className="space-y-6">
      {/* Create Post Button */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-12 h-12 rounded-full" />
          <button
            onClick={() => setShowCreatePost(true)}
            className="flex-1 text-left bg-gray-50 hover:bg-gray-100 rounded-xl p-4 transition-colors"
          >
            <span className="text-gray-500">What are you looking for? Share your dream home requirements...</span>
          </button>
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex space-x-4">
            <button 
              onClick={() => setShowCreatePost(true)}
              className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 transition-colors group"
              title="Share photos with your post"
            >
              <PhotoIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="text-sm">Photo</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 transition-colors">
              <VideoCameraIcon className="w-5 h-5" />
              <span className="text-sm">Video</span>
            </button>
            <button className="flex items-center space-x-2 text-gray-600 hover:text-pink-600 transition-colors">
              <MapPinIcon className="w-5 h-5" />
              <span className="text-sm">Location</span>
            </button>
          </div>
          <button
            onClick={() => setShowCreatePost(true)}
            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-200"
          >
            Create Post
          </button>
        </div>
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">Create New Post</h3>
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <EllipsisHorizontalIcon className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Post Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Post Type</label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setPostType('client-request')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                      postType === 'client-request'
                        ? 'border-pink-500 bg-pink-50 text-pink-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <UserCircleIcon className="w-6 h-6" />
                      <div className="text-left">
                        <div className="font-semibold">Looking for Home</div>
                        <div className="text-sm opacity-75">Share what you're looking for</div>
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => setPostType('realtor-listing')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                      postType === 'realtor-listing'
                        ? 'border-pink-500 bg-pink-50 text-pink-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <HomeIcon className="w-6 h-6" />
                      <div className="text-left">
                        <div className="font-semibold">Property Listing</div>
                        <div className="text-sm opacity-75">Share a property listing</div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Post Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Post Content</label>
                <textarea
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder={postType === 'client-request' 
                    ? "Describe what you're looking for in your dream home..." 
                    : "Describe this amazing property..."
                  }
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                  rows={4}
                />
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Photos</label>
                <PhotoUpload
                  selectedImages={selectedImages}
                  onImagesChange={setSelectedImages}
                  maxImages={10}
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, State or Neighborhood"
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>

              {/* Conditional Fields */}
              {postType === 'client-request' && (
                <>
                  {/* Budget */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
                    <div className="flex space-x-4">
                      <input
                        type="number"
                        value={budget.min}
                        onChange={(e) => setBudget({ ...budget, min: e.target.value })}
                        placeholder="Min Price"
                        className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        value={budget.max}
                        onChange={(e) => setBudget({ ...budget, max: e.target.value })}
                        placeholder="Max Price"
                        className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Requirements */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Requirements</label>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="number"
                        value={requirements.beds}
                        onChange={(e) => setRequirements({ ...requirements, beds: e.target.value })}
                        placeholder="Bedrooms"
                        className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        value={requirements.baths}
                        onChange={(e) => setRequirements({ ...requirements, baths: e.target.value })}
                        placeholder="Bathrooms"
                        className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        value={requirements.sqft}
                        onChange={(e) => setRequirements({ ...requirements, sqft: e.target.value })}
                        placeholder="Min Sq Ft"
                        className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                      <select
                        value={requirements.propertyType}
                        onChange={(e) => setRequirements({ ...requirements, propertyType: e.target.value })}
                        className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      >
                        <option value="">Property Type</option>
                        <option value="Single Family">Single Family</option>
                        <option value="Condo">Condo</option>
                        <option value="Townhouse">Townhouse</option>
                        <option value="Apartment">Apartment</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {postType === 'realtor-listing' && (
                <>
                  {/* Property Details */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Details</label>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="number"
                        value={propertyDetails.price}
                        onChange={(e) => setPropertyDetails({ ...propertyDetails, price: e.target.value })}
                        placeholder="Price"
                        className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        value={propertyDetails.mlsNumber}
                        onChange={(e) => setPropertyDetails({ ...propertyDetails, mlsNumber: e.target.value })}
                        placeholder="MLS Number"
                        className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                      <input
                        type="text"
                        value={propertyDetails.address}
                        onChange={(e) => setPropertyDetails({ ...propertyDetails, address: e.target.value })}
                        placeholder="Address"
                        className="col-span-2 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        value={propertyDetails.beds}
                        onChange={(e) => setPropertyDetails({ ...propertyDetails, beds: e.target.value })}
                        placeholder="Bedrooms"
                        className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        value={propertyDetails.baths}
                        onChange={(e) => setPropertyDetails({ ...propertyDetails, baths: e.target.value })}
                        placeholder="Bathrooms"
                        className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                      <input
                        type="number"
                        value={propertyDetails.sqft}
                        onChange={(e) => setPropertyDetails({ ...propertyDetails, sqft: e.target.value })}
                        placeholder="Square Feet"
                        className="col-span-2 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                <div className="flex space-x-2 mb-2">
                  {tags.map(tag => (
                    <span
                      key={tag}
                      className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm flex items-center space-x-1"
                    >
                      <span>#{tag}</span>
                      <button
                        onClick={() => removeTag(tag)}
                        className="hover:text-pink-900"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                    placeholder="Add a tag..."
                    className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                  <button
                    onClick={addTag}
                    className="bg-gray-100 text-gray-700 px-4 py-3 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePost}
                  disabled={!postContent.trim()}
                  className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Posts Feed */}
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            {/* Post Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-start space-x-4">
                <img src={post.user.avatar} alt={post.user.name} className="w-12 h-12 rounded-full" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-semibold text-gray-900">{post.user.name}</span>
                    {post.user.verified && (
                      <CheckCircleIcon className="w-4 h-4 text-blue-500" />
                    )}
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      post.user.isRealtor 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {post.user.isRealtor ? 'Realtor' : 'Client'}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{post.user.title}</p>
                  <p className="text-gray-500 text-xs">{post.user.company}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-gray-400 text-xs">{post.timestamp}</span>
                    {post.type === 'client-request' && (
                      <span className="bg-pink-100 text-pink-700 px-2 py-1 rounded-full text-xs">
                        Looking for Home
                      </span>
                    )}
                    {post.type === 'realtor-listing' && (
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                        Property Listing
                      </span>
                    )}
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                  <EllipsisHorizontalIcon className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Post Content */}
            <div className="p-6">
              <p className="text-gray-900 mb-4">{post.content}</p>

              {/* Photo Gallery */}
              {post.images && post.images.length > 0 && (
                <div className="mb-4">
                  <PhotoGallery images={post.images} alt={`${post.user.name}'s post images`} />
                </div>
              )}

              {/* Property Details */}
              {post.type === 'client-request' && post.requirements && (
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Requirements</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Budget:</span>
                      <div className="font-medium">
                        {post.budget ? `${formatPrice(post.budget.min)} - ${formatPrice(post.budget.max)}` : 'Not specified'}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">Beds:</span>
                      <div className="font-medium">{post.requirements.beds}+</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Baths:</span>
                      <div className="font-medium">{post.requirements.baths}+</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Type:</span>
                      <div className="font-medium">{post.requirements.propertyType}</div>
                    </div>
                  </div>
                </div>
              )}

              {post.type === 'realtor-listing' && post.propertyDetails && (
                <div className="bg-blue-50 rounded-xl p-4 mb-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Property Details</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Price:</span>
                      <div className="font-medium text-green-600">{formatPrice(post.propertyDetails.price)}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Beds:</span>
                      <div className="font-medium">{post.propertyDetails.beds}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Baths:</span>
                      <div className="font-medium">{post.propertyDetails.baths}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">MLS:</span>
                      <div className="font-medium">{post.propertyDetails.mlsNumber}</div>
                    </div>
                  </div>
                  <div className="mt-3 text-sm text-gray-600">
                    <MapPinIcon className="w-4 h-4 inline mr-1" />
                    {post.propertyDetails.address}
                  </div>
                </div>
              )}

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map(tag => (
                    <span key={tag} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-6">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center space-x-2 transition-all duration-200 ${
                      likedPosts.has(post.id) 
                        ? 'text-red-500' 
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {likedPosts.has(post.id) ? (
                      <HeartIconSolid className="w-6 h-6" />
                    ) : (
                      <HeartIcon className="w-6 h-6" />
                    )}
                    <span className="text-sm">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                  </button>
                  <button
                    onClick={() => setShowComments(new Set(Array.from(showComments).concat([post.id])))}
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <ChatBubbleLeftRightIcon className="w-6 h-6" />
                    <span className="text-sm">{post.comments.length}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                    <ShareIcon className="w-6 h-6" />
                    <span className="text-sm">{post.shares}</span>
                  </button>
                </div>
                <button className="text-gray-600 hover:text-gray-900 transition-colors">
                  <BookmarkIcon className="w-6 h-6" />
                </button>
              </div>

              {/* Comments Section */}
              {showComments.has(post.id) && (
                <div className="border-t border-gray-100 pt-4">
                  <h4 className="font-semibold text-gray-900 mb-4">Comments</h4>
                  
                  {/* Comments List */}
                  <div className="space-y-4 mb-4">
                    {post.comments.map((comment) => (
                      <div key={comment.id} className="flex space-x-3">
                        <img src={comment.user.avatar} alt={comment.user.name} className="w-8 h-8 rounded-full" />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-gray-900">{comment.user.name}</span>
                            {comment.user.verified && (
                              <CheckCircleIcon className="w-3 h-3 text-blue-500" />
                            )}
                            <span className={`px-2 py-0.5 rounded-full text-xs ${
                              comment.user.isRealtor 
                                ? 'bg-blue-100 text-blue-700' 
                                : 'bg-green-100 text-green-700'
                            }`}>
                              {comment.user.isRealtor ? 'Realtor' : 'Client'}
                            </span>
                          </div>
                          <p className="text-gray-700 text-sm">{comment.content}</p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                            <span>{comment.timestamp}</span>
                            <button className="hover:text-gray-700">Like</button>
                            <button className="hover:text-gray-700">Reply</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add Comment */}
                  <div className="flex space-x-3">
                    <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full" />
                    <div className="flex-1 flex space-x-2">
                      <input
                        type="text"
                        value={newComments[post.id] || ''}
                        onChange={(e) => setNewComments({ ...newComments, [post.id]: e.target.value })}
                        placeholder="Write a comment..."
                        className="flex-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
                      />
                      <button
                        onClick={() => handleComment(post.id)}
                        className="bg-pink-500 text-white p-3 rounded-xl hover:bg-pink-600 transition-colors"
                      >
                        <PaperAirplaneIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
