'use client'

import { useState } from 'react'
import { Button } from '../ui/Button'
import { 
  StarIcon, 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon, 
  HeartIcon,
  ChatBubbleLeftRightIcon,
  CalendarIcon,
  CheckBadgeIcon,
  SparklesIcon,
  BuildingOfficeIcon,
  UserIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'
import { Agent } from '../../types/agent'

interface AgentCardProps {
  agent: Agent
  onFavorite?: (agentId: string) => void
  onContact?: (agentId: string) => void
  onViewProfile?: (agentId: string) => void
  isFavorite?: boolean
}

export function AgentCard({ 
  agent, 
  onFavorite, 
  onContact, 
  onViewProfile,
  isFavorite = false 
}: AgentCardProps) {
  const [showContactModal, setShowContactModal] = useState(false)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    propertyInterest: '',
    preferredContact: 'email' as 'email' | 'phone' | 'text',
    urgency: 'medium' as 'low' | 'medium' | 'high'
  })

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onFavorite) {
      onFavorite(agent.id)
    }
  }

  const handleContact = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowContactModal(true)
  }

  const handleViewProfile = () => {
    if (onViewProfile) {
      onViewProfile(agent.id)
    }
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (onContact) {
      onContact(agent.id)
    }
    setShowContactModal(false)
    // Reset form
    setContactForm({
      name: '',
      email: '',
      phone: '',
      message: '',
      propertyInterest: '',
      preferredContact: 'email',
      urgency: 'medium'
    })
  }

  const formatExperience = (years: number) => {
    if (years === 1) return '1 year'
    if (years < 5) return `${years} years`
    if (years < 10) return `${years}+ years`
    return `${years}+ years`
  }

  const getSpecializationBadges = () => {
    const badges = agent.specializations?.slice(0, 3) || []
    return badges.map((spec, index) => (
      <span
        key={index}
        className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mr-1 mb-1"
      >
        {spec}
      </span>
    ))
  }

  const getRatingStars = (rating: number) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <StarIcon
          key={i}
          className={`w-4 h-4 ${
            i <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
          }`}
        />
      )
    }
    return stars
  }

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2 cursor-pointer">
        {/* Header with Image and Badges */}
        <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
          {/* Profile Image or Placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            {agent.profileImage ? (
              <img
                src={agent.profileImage}
                alt={`${agent.firstName} ${agent.lastName}`}
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
              />
            ) : (
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                <UserIcon className="w-12 h-12 text-white" />
              </div>
            )}
          </div>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex space-x-2">
            {agent.verified && (
              <div className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                <CheckBadgeIcon className="w-3 h-3 mr-1" />
                Verified
              </div>
            )}
            {agent.featured && (
              <div className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                <SparklesIcon className="w-3 h-3 mr-1" />
                Featured
              </div>
            )}
          </div>

          {/* Favorite Button */}
          <button
            onClick={handleFavorite}
            className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-200 hover:scale-110"
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? (
              <HeartIconSolid className="w-5 h-5 text-red-500" />
            ) : (
              <HeartIcon className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Name and Company */}
          <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {agent.firstName} {agent.lastName}
            </h3>
            {agent.company && (
              <div className="flex items-center text-gray-600 text-sm">
                <BuildingOfficeIcon className="w-4 h-4 mr-1" />
                {agent.company}
              </div>
            )}
          </div>

          {/* Rating and Experience */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {getRatingStars(agent.rating)}
              </div>
              <span className="text-sm text-gray-600">({agent.rating})</span>
            </div>
            <div className="text-sm text-gray-600">
              {formatExperience(agent.experienceYears)} exp
            </div>
          </div>

          {/* Specializations */}
          <div className="mb-4">
            <div className="flex flex-wrap">
              {getSpecializationBadges()}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold text-gray-900">{agent.totalSales}</div>
              <div className="text-xs text-gray-600">Total Sales</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold text-gray-900">{agent.totalListings}</div>
              <div className="text-xs text-gray-600">Active Listings</div>
            </div>
          </div>

          {/* Bio Preview */}
          {agent.bio && (
            <div className="mb-6">
              <p className="text-gray-600 text-sm line-clamp-3">
                {agent.bio}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col space-y-3">
            <Button 
              onClick={handleViewProfile}
              variant="outline" 
              className="w-full justify-center"
            >
              <UserIcon className="w-4 h-4 mr-2" />
              View Profile
            </Button>
            <Button 
              onClick={handleContact}
              className="w-full justify-center"
            >
              <ChatBubbleLeftRightIcon className="w-4 h-4 mr-2" />
              Contact Agent
            </Button>
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Contact {agent.firstName}</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                <textarea
                  required
                  rows={3}
                  value={contactForm.message}
                  onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Tell the agent about your needs..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Contact</label>
                <select
                  value={contactForm.preferredContact}
                  onChange={(e) => setContactForm(prev => ({ ...prev, preferredContact: e.target.value as any }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                  <option value="text">Text</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Urgency</label>
                <select
                  value={contactForm.urgency}
                  onChange={(e) => setContactForm(prev => ({ ...prev, urgency: e.target.value as any }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="low">Low - Just exploring</option>
                  <option value="medium">Medium - Interested</option>
                  <option value="high">High - Ready to move</option>
                </select>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowContactModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Send Message
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
