'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../components/layout/Navigation'
import { Button } from '../components/ui/Button'
import { 
  UserGroupIcon, 
  PlusIcon, 
  MagnifyingGlassIcon,
  MapPinIcon,
  UsersIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  StarIcon,
  LockClosedIcon,
  GlobeAltIcon,
  XMarkIcon,
  CheckIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'

interface Group {
  id: string
  name: string
  description: string
  category: 'buyers' | 'sellers' | 'investors' | 'agents' | 'general'
  location: string
  memberCount: number
  maxMembers: number
  isPrivate: boolean
  isJoined: boolean
  isOwner: boolean
  owner: {
    name: string
    avatar: string
    verified: boolean
  }
  tags: string[]
  createdAt: string
  lastActivity: string
  featured: boolean
}

interface CreateGroupData {
  name: string
  description: string
  category: string
  location: string
  maxMembers: number
  isPrivate: boolean
  tags: string[]
}

export default function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>([])
  const [filteredGroups, setFilteredGroups] = useState<Group[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [createGroupData, setCreateGroupData] = useState<CreateGroupData>({
    name: '',
    description: '',
    category: 'general',
    location: '',
    maxMembers: 100,
    isPrivate: false,
    tags: []
  })
  const [newTag, setNewTag] = useState('')
  const [loading, setLoading] = useState(false)

  // Mock data for demonstration
  useEffect(() => {
    const mockGroups: Group[] = [
      {
        id: '1',
        name: 'First Time Home Buyers',
        description: 'A supportive community for first-time home buyers to share experiences, ask questions, and get advice from experienced buyers and agents.',
        category: 'buyers',
        location: 'San Francisco Bay Area',
        memberCount: 245,
        maxMembers: 500,
        isPrivate: false,
        isJoined: true,
        isOwner: false,
        owner: {
          name: 'Sarah Johnson',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
          verified: true
        },
        tags: ['first-time-buyers', 'support', 'advice'],
        createdAt: '2024-01-15',
        lastActivity: '2 hours ago',
        featured: true
      },
      {
        id: '2',
        name: 'Real Estate Investors Network',
        description: 'Connect with fellow real estate investors, share deals, discuss market trends, and collaborate on investment opportunities.',
        category: 'investors',
        location: 'Los Angeles',
        memberCount: 189,
        maxMembers: 200,
        isPrivate: true,
        isJoined: false,
        isOwner: false,
        owner: {
          name: 'Michael Chen',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
          verified: true
        },
        tags: ['investment', 'deals', 'networking'],
        createdAt: '2024-02-01',
        lastActivity: '1 day ago',
        featured: true
      },
      {
        id: '3',
        name: 'Luxury Property Sellers',
        description: 'Exclusive group for sellers of luxury properties. Share marketing strategies, staging tips, and connect with high-end buyers.',
        category: 'sellers',
        location: 'Beverly Hills',
        memberCount: 67,
        maxMembers: 100,
        isPrivate: true,
        isJoined: false,
        isOwner: true,
        owner: {
          name: 'You',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
          verified: true
        },
        tags: ['luxury', 'marketing', 'staging'],
        createdAt: '2024-02-10',
        lastActivity: '3 hours ago',
        featured: false
      },
      {
        id: '4',
        name: 'Real Estate Agents Hub',
        description: 'Professional network for real estate agents to share best practices, market insights, and collaborate on referrals.',
        category: 'agents',
        location: 'New York City',
        memberCount: 156,
        maxMembers: 300,
        isPrivate: false,
        isJoined: true,
        isOwner: false,
        owner: {
          name: 'David Rodriguez',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
          verified: true
        },
        tags: ['agents', 'networking', 'referrals'],
        createdAt: '2024-01-20',
        lastActivity: '5 hours ago',
        featured: false
      },
      {
        id: '5',
        name: 'Austin Real Estate Community',
        description: 'Local community for anyone interested in Austin real estate. Share local market updates, neighborhood insights, and connect with locals.',
        category: 'general',
        location: 'Austin, TX',
        memberCount: 423,
        maxMembers: 1000,
        isPrivate: false,
        isJoined: false,
        isOwner: false,
        owner: {
          name: 'Emily Davis',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
          verified: true
        },
        tags: ['austin', 'local', 'community'],
        createdAt: '2024-01-05',
        lastActivity: '1 hour ago',
        featured: true
      }
    ]
    
    setGroups(mockGroups)
    setFilteredGroups(mockGroups)
  }, [])

  // Filter groups based on search and category
  useEffect(() => {
    let filtered = groups

    if (searchTerm) {
      filtered = filtered.filter(group => 
        group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        group.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        group.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        group.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(group => group.category === selectedCategory)
    }

    setFilteredGroups(filtered)
  }, [searchTerm, selectedCategory, groups])

  const handleJoinGroup = (groupId: string) => {
    setGroups(prev => prev.map(group => 
      group.id === groupId 
        ? { ...group, isJoined: true, memberCount: group.memberCount + 1 }
        : group
    ))
  }

  const handleLeaveGroup = (groupId: string) => {
    setGroups(prev => prev.map(group => 
      group.id === groupId 
        ? { ...group, isJoined: false, memberCount: group.memberCount - 1 }
        : group
    ))
  }

  const handleCreateGroup = async () => {
    setLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const newGroup: Group = {
      id: Date.now().toString(),
      name: createGroupData.name,
      description: createGroupData.description,
      category: createGroupData.category as any,
      location: createGroupData.location,
      memberCount: 1,
      maxMembers: createGroupData.maxMembers,
      isPrivate: createGroupData.isPrivate,
      isJoined: true,
      isOwner: true,
      owner: {
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        verified: true
      },
      tags: createGroupData.tags,
      createdAt: new Date().toISOString().split('T')[0],
      lastActivity: 'Just now',
      featured: false
    }

    setGroups(prev => [newGroup, ...prev])
    setShowCreateModal(false)
    setCreateGroupData({
      name: '',
      description: '',
      category: 'general',
      location: '',
      maxMembers: 100,
      isPrivate: false,
      tags: []
    })
    setLoading(false)
  }

  const addTag = () => {
    if (newTag.trim() && !createGroupData.tags.includes(newTag.trim())) {
      setCreateGroupData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }))
      setNewTag('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setCreateGroupData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const categories = [
    { value: 'all', label: 'All Groups', icon: UserGroupIcon },
    { value: 'buyers', label: 'Buyers', icon: UsersIcon },
    { value: 'sellers', label: 'Sellers', icon: UsersIcon },
    { value: 'investors', label: 'Investors', icon: UsersIcon },
    { value: 'agents', label: 'Agents', icon: UsersIcon },
    { value: 'general', label: 'General', icon: UsersIcon }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <div className="pt-20 pb-12 bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
                <UserGroupIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Real Estate Groups
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Connect with like-minded people, share experiences, and grow your real estate network.
            </p>
            <Button 
              onClick={() => setShowCreateModal(true)}
              size="lg"
              className="bg-white text-purple-600 hover:bg-gray-100"
            >
              <PlusIcon className="w-5 h-5 mr-2" />
              Create Group
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search groups..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === category.value
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <category.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{category.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group) => (
            <div key={group.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {/* Group Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{group.name}</h3>
                      {group.featured && (
                        <StarIconSolid className="w-5 h-5 text-yellow-500" />
                      )}
                      {group.isPrivate && (
                        <LockClosedIcon className="w-4 h-4 text-gray-500" />
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{group.description}</p>
                  </div>
                </div>

                {/* Group Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPinIcon className="w-4 h-4 mr-2" />
                    {group.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <UsersIcon className="w-4 h-4 mr-2" />
                    {group.memberCount} / {group.maxMembers} members
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <CalendarDaysIcon className="w-4 h-4 mr-2" />
                    Last activity: {group.lastActivity}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {group.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                  {group.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{group.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* Owner */}
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={group.owner.avatar}
                    alt={group.owner.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{group.owner.name}</p>
                    <p className="text-xs text-gray-500">Group Owner</p>
                  </div>
                  {group.owner.verified && (
                    <CheckIcon className="w-4 h-4 text-blue-500" />
                  )}
                </div>
              </div>

              {/* Group Actions */}
              <div className="px-6 py-4 bg-gray-50 border-t">
                {group.isOwner ? (
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <ChatBubbleLeftRightIcon className="w-4 h-4 mr-2" />
                      Manage
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <UsersIcon className="w-4 h-4 mr-2" />
                      Members
                    </Button>
                  </div>
                ) : group.isJoined ? (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleLeaveGroup(group.id)}
                  >
                    Leave Group
                  </Button>
                ) : (
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={() => handleJoinGroup(group.id)}
                  >
                    Join Group
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-12">
            <UserGroupIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No groups found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or create a new group.</p>
            <Button onClick={() => setShowCreateModal(true)}>
              <PlusIcon className="w-5 h-5 mr-2" />
              Create Group
            </Button>
          </div>
        )}
      </div>

      {/* Create Group Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Create New Group</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <XMarkIcon className="w-6 h-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Group Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Group Name *
                </label>
                <input
                  type="text"
                  value={createGroupData.name}
                  onChange={(e) => setCreateGroupData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Enter group name"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={createGroupData.description}
                  onChange={(e) => setCreateGroupData(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Describe your group's purpose and what members can expect"
                />
              </div>

              {/* Category and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={createGroupData.category}
                    onChange={(e) => setCreateGroupData(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="general">General</option>
                    <option value="buyers">Buyers</option>
                    <option value="sellers">Sellers</option>
                    <option value="investors">Investors</option>
                    <option value="agents">Agents</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={createGroupData.location}
                    onChange={(e) => setCreateGroupData(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="City, State or Region"
                  />
                </div>
              </div>

              {/* Max Members and Privacy */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Members
                  </label>
                  <input
                    type="number"
                    value={createGroupData.maxMembers}
                    onChange={(e) => setCreateGroupData(prev => ({ ...prev, maxMembers: parseInt(e.target.value) }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="10"
                    max="1000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Privacy
                  </label>
                  <div className="flex items-center space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="privacy"
                        checked={!createGroupData.isPrivate}
                        onChange={() => setCreateGroupData(prev => ({ ...prev, isPrivate: false }))}
                        className="mr-2"
                      />
                      <GlobeAltIcon className="w-4 h-4 mr-1" />
                      Public
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="privacy"
                        checked={createGroupData.isPrivate}
                        onChange={() => setCreateGroupData(prev => ({ ...prev, isPrivate: true }))}
                        className="mr-2"
                      />
                      <LockClosedIcon className="w-4 h-4 mr-1" />
                      Private
                    </label>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {createGroupData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center space-x-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                    >
                      <span>#{tag}</span>
                      <button
                        onClick={() => removeTag(tag)}
                        className="ml-1 hover:text-purple-900"
                      >
                        <XMarkIcon className="w-3 h-3" />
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
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Add a tag"
                  />
                  <Button onClick={addTag} variant="outline">
                    Add
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setShowCreateModal(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateGroup}
                disabled={loading || !createGroupData.name || !createGroupData.description || !createGroupData.location}
              >
                {loading ? 'Creating...' : 'Create Group'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
