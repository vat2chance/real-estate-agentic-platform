'use client'

import { useState } from 'react'
import { 
  HeartIcon,
  ChatBubbleLeftRightIcon,
  ShareIcon,
  BookmarkIcon,
  PaperAirplaneIcon,
  UserPlusIcon,
  UserMinusIcon,
  EllipsisHorizontalIcon,
  PhotoIcon,
  VideoCameraIcon,
  MapPinIcon,
  CalendarDaysIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'

interface Comment {
  id: string
  user: {
    name: string
    avatar: string
    verified: boolean
  }
  content: string
  timestamp: string
  likes: number
  replies: Comment[]
}

interface Post {
  id: string
  user: {
    name: string
    avatar: string
    verified: boolean
    title: string
    company: string
  }
  content: string
  image?: string
  likes: number
  comments: Comment[]
  shares: number
  timestamp: string
  property?: {
    price: number
    beds: number
    baths: number
    sqft: number
    location: string
    rating: number
  }
}

interface InteractionsProps {
  post: Post
  onLike: (postId: string) => void
  onComment: (postId: string, comment: string) => void
  onShare: (postId: string) => void
  onFollow: (userId: string) => void
  isLiked: boolean
  isFollowing: boolean
}

export default function Interactions({ 
  post, 
  onLike, 
  onComment, 
  onShare, 
  onFollow, 
  isLiked, 
  isFollowing 
}: InteractionsProps) {
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [showShareModal, setShowShareModal] = useState(false)
  const [showFollowModal, setShowFollowModal] = useState(false)

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      onComment(post.id, newComment)
      setNewComment('')
    }
  }

  const handleShare = () => {
    setShowShareModal(true)
    onShare(post.id)
  }

  const handleFollow = () => {
    setShowFollowModal(true)
    onFollow(post.user.name)
  }

  return (
    <div className="space-y-4">
      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => onLike(post.id)}
            className={`transition-all duration-200 ${
              isLiked 
                ? 'text-red-500 scale-110' 
                : 'text-gray-600 hover:text-gray-900 hover:scale-105'
            }`}
          >
            {isLiked ? (
              <HeartIconSolid className="w-7 h-7" />
            ) : (
              <HeartIcon className="w-7 h-7" />
            )}
          </button>
          <button 
            onClick={() => setShowComments(!showComments)}
            className="text-gray-600 hover:text-gray-900 hover:scale-105 transition-all duration-200"
          >
            <ChatBubbleLeftRightIcon className="w-7 h-7" />
          </button>
          <button 
            onClick={handleShare}
            className="text-gray-600 hover:text-gray-900 hover:scale-105 transition-all duration-200"
          >
            <ShareIcon className="w-7 h-7" />
          </button>
          <button 
            onClick={handleFollow}
            className={`transition-all duration-200 ${
              isFollowing 
                ? 'text-blue-500 scale-110' 
                : 'text-gray-600 hover:text-gray-900 hover:scale-105'
            }`}
          >
            {isFollowing ? (
              <UserMinusIcon className="w-7 h-7" />
            ) : (
              <UserPlusIcon className="w-7 h-7" />
            )}
          </button>
        </div>
        <button className="text-gray-600 hover:text-gray-900 hover:scale-105 transition-all duration-200">
          <BookmarkIcon className="w-7 h-7" />
        </button>
      </div>

      {/* Engagement Stats */}
      <div className="text-sm text-gray-500">
        <span className="font-semibold">{post.likes} likes</span>
        <span className="mx-2">•</span>
        <span>{post.comments.length} comments</span>
        <span className="mx-2">•</span>
        <span>{post.shares} shares</span>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="space-y-4">
          {/* Comments List */}
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {post.comments.map((comment) => (
              <div key={comment.id} className="flex items-start space-x-3">
                <img 
                  src={comment.user.avatar} 
                  alt={comment.user.name} 
                  className="w-8 h-8 rounded-full flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-semibold text-gray-900 text-sm">{comment.user.name}</span>
                    {comment.user.verified && (
                      <div className="bg-blue-500 text-white p-1 rounded-full">
                        <svg className="w-2 h-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-900 text-sm">{comment.content}</p>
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
          <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" 
              alt="Your avatar" 
              className="w-8 h-8 rounded-full"
            />
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..." 
                className="w-full text-sm text-gray-900 placeholder-gray-500 border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleSubmitComment()}
              />
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                  <span className="text-lg">😊</span>
                </button>
                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                  <PhotoIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
            <button 
              onClick={handleSubmitComment}
              disabled={!newComment.trim()}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                newComment.trim() 
                  ? 'bg-pink-500 text-white hover:bg-pink-600' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Post
            </button>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Share Post</h3>
              <button 
                onClick={() => setShowShareModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <EllipsisHorizontalIcon className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">f</span>
                </div>
                <span className="font-medium text-gray-900">Share on Facebook</span>
              </button>
              
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">in</span>
                </div>
                <span className="font-medium text-gray-900">Share on LinkedIn</span>
              </button>
              
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">W</span>
                </div>
                <span className="font-medium text-gray-900">Share on WhatsApp</span>
              </button>
              
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="w-10 h-10 bg-gray-500 rounded-full flex items-center justify-center">
                  <PaperAirplaneIcon className="w-5 h-5 text-white" />
                </div>
                <span className="font-medium text-gray-900">Copy Link</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Follow Modal */}
      {showFollowModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserPlusIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {isFollowing ? 'Unfollow' : 'Follow'} {post.user.name}
              </h3>
              <p className="text-gray-600 mb-6">
                {isFollowing 
                  ? 'You will no longer see their posts in your feed'
                  : 'You will see their posts in your feed and they can message you'
                }
              </p>
              
              <div className="flex space-x-3">
                <button 
                  onClick={() => setShowFollowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    onFollow(post.user.name)
                    setShowFollowModal(false)
                  }}
                  className={`flex-1 px-4 py-2 rounded-xl font-semibold transition-colors ${
                    isFollowing 
                      ? 'bg-red-500 text-white hover:bg-red-600' 
                      : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:shadow-lg'
                  }`}
                >
                  {isFollowing ? 'Unfollow' : 'Follow'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Enhanced Interaction Hooks
export const useInteractions = () => {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set())
  const [followingUsers, setFollowingUsers] = useState<Set<string>>(new Set())
  const [sharedPosts, setSharedPosts] = useState<Set<string>>(new Set())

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

  const handleFollow = (userId: string) => {
    setFollowingUsers(prev => {
      const newFollowing = new Set(prev)
      if (newFollowing.has(userId)) {
        newFollowing.delete(userId)
      } else {
        newFollowing.add(userId)
      }
      return newFollowing
    })
  }

  const handleShare = (postId: string) => {
    setSharedPosts(prev => {
      const newShared = new Set(prev)
      newShared.add(postId)
      return newShared
    })
  }

  const handleComment = (postId: string, comment: string) => {
    // In a real app, this would send the comment to the backend
    console.log(`Comment on post ${postId}: ${comment}`)
  }

  return {
    likedPosts,
    followingUsers,
    sharedPosts,
    handleLike,
    handleFollow,
    handleShare,
    handleComment
  }
}
