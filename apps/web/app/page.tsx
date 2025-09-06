'use client'

import { useState, useEffect, useRef } from 'react'
import { useAuth } from './components/auth/AuthProvider'
import { useRouter } from 'next/navigation'
import { Navigation } from './components/layout/Navigation'
import PostingSection from './components/PostingSection'
import PhotoSharingModal from './components/PhotoSharingModal'
import { NewsGrid } from './components/news/NewsGrid'
import { MarketSummary } from './components/news/MarketSummary'
import { TrendingTopics } from './components/news/TrendingTopics'
import { newsAPIService } from './services/newsApi'
import { NewsArticle, MarketSummary as MarketSummaryType, NewsTrendingTopic } from './types/news'
import AdPlacement from './components/advertising/AdPlacement'
import { AdPlacement as AdPlacementType } from './types/advertising'
import {
  HomeIcon, BuildingOffice2Icon, UserGroupIcon, BookmarkIcon, FireIcon,
  EllipsisHorizontalIcon, HeartIcon, ChatBubbleLeftRightIcon, PaperAirplaneIcon,
  Bars3Icon, CameraIcon, VideoCameraIcon, MapPinIcon, StarIcon, GlobeAltIcon,
  Cog6ToothIcon, UserCircleIcon, ArrowRightIcon, SparklesIcon, TrophyIcon,
  ArrowTrendingUpIcon, CalendarDaysIcon, XMarkIcon, ChevronLeftIcon, ChevronRightIcon,
  EyeIcon, ShareIcon, UserPlusIcon, UserMinusIcon, PhotoIcon, PlayIcon, PauseIcon,
  StopIcon, MagnifyingGlassIcon, CurrencyDollarIcon, AdjustmentsHorizontalIcon,
  PhoneIcon, EnvelopeIcon, PlusIcon, CheckIcon, HashtagIcon, ClockIcon, PaperClipIcon, WrenchScrewdriverIcon, QuestionMarkCircleIcon, ChartBarIcon, PencilIcon, TrashIcon, UserIcon, CalculatorIcon, ShoppingBagIcon, BookOpenIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'

interface Property {
  id: string
  title: string
  price: number
  location: string
  beds: number
  baths: number
  sqft: number
  image: string
  agent: {
    name: string
    avatar: string
    verified: boolean
  }
  likes: number
  comments: number
  shares: number
  isLiked: boolean
  isSaved: boolean
}

interface Story {
  id: string
  user: {
    name: string
    avatar: string
    verified: boolean
  }
  image: string
  viewed: boolean
  title?: string
  description?: string
  timestamp: string
  likes: number
  comments: number
  shares: number
  isLiked: boolean
  isSaved: boolean
  category?: 'property' | 'market' | 'lifestyle' | 'tips'
  location?: string
  tags?: string[]
}

interface TrendingTopic {
  id: string
  title: string
  posts: number
  trending: boolean
  description?: string
  category?: 'market' | 'property' | 'lifestyle' | 'investment' | 'tips'
  growth?: number
  relatedTopics?: string[]
  isFollowing?: boolean
  lastActivity?: string
  engagement?: {
    views: number
    likes: number
    shares: number
    comments: number
  }
}

interface SuggestedAgent {
  id: string
  name: string
  avatar: string
  title: string
  company: string
  verified: boolean
  rating: number
  reviews: number
  experience: string
  specializations: string[]
  languages: string[]
  serviceAreas: string[]
  recentSales: number
  avgDaysOnMarket: number
  isFollowing: boolean
  isContacted: boolean
  lastActive: string
  responseTime: string
  achievements: string[]
  contactInfo: {
    phone: string
    email: string
    website?: string
  }
}

interface UserSettings {
  profile: {
    firstName: string
    lastName: string
    email: string
    phone: string
    avatar: string
    bio: string
    location: string
    timezone: string
    language: string
  }
  preferences: {
    notifications: {
      email: boolean
      push: boolean
      sms: boolean
      marketing: boolean
      propertyAlerts: boolean
      agentUpdates: boolean
      marketNews: boolean
    }
    privacy: {
      profileVisibility: 'public' | 'private' | 'friends'
      showEmail: boolean
      showPhone: boolean
      showLocation: boolean
      allowContact: boolean
    }
    display: {
      theme: 'light' | 'dark' | 'auto'
      fontSize: 'small' | 'medium' | 'large'
      compactMode: boolean
      showAvatars: boolean
    }
    search: {
      defaultRadius: number
      saveSearchHistory: boolean
      autoSuggest: boolean
      showRecentSearches: boolean
    }
  }
  security: {
    twoFactorEnabled: boolean
    loginNotifications: boolean
    sessionTimeout: number
    passwordLastChanged: string
  }
  integrations: {
    connectedAccounts: {
      google: boolean
      facebook: boolean
      apple: boolean
      linkedin: boolean
    }
    dataSharing: {
      analytics: boolean
      marketing: boolean
      thirdParty: boolean
    }
  }
}

interface ContactForm {
  id: string
  type: 'general' | 'property' | 'agent' | 'support' | 'feedback'
  subject: string
  message: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'pending' | 'in-progress' | 'resolved' | 'closed'
  createdAt: string
  updatedAt: string
  attachments: string[]
  assignedTo?: string
  responseTime?: string
  tags: string[]
}

interface ContactChannel {
  id: string
  name: string
  type: 'phone' | 'email' | 'chat' | 'whatsapp' | 'social'
  value: string
  available: boolean
  responseTime: string
  hours: string
  icon: string
  color: string
}

interface ContactCategory {
  id: string
  name: string
  description: string
  icon: string
  color: string
  responseTime: string
  available: boolean
}

interface SavedItem {
  id: string
  type: 'property' | 'agent' | 'story' | 'topic' | 'news'
  title: string
  description: string
  image?: string
  savedAt: string
  category: string
  tags: string[]
  metadata: {
    price?: number
    location?: string
    beds?: number
    baths?: number
    sqft?: number
    agentName?: string
    company?: string
    rating?: number
    experience?: string
    author?: string
    publishDate?: string
    views?: number
    likes?: number
  }
  notes?: string
  priority: 'low' | 'medium' | 'high'
  reminder?: string
  shared: boolean
  sharedWith?: string[]
}

interface SavedCollection {
  id: string
  name: string
  description: string
  type: 'personal' | 'shared' | 'public'
  items: SavedItem[]
  createdAt: string
  updatedAt: string
  color: string
  icon: string
  tags: string[]
}

export default function HomePage() {
  const { user, loading, signOut } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('all')
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [showPhotoModal, setShowPhotoModal] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [recordedVideo, setRecordedVideo] = useState<string | null>(null)
  const [videoPosts, setVideoPosts] = useState<any[]>([])
  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  // Mock data
  const stories: Story[] = [
    {
      id: '1',
      user: { name: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face', verified: true },
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=600&fit=crop',
      viewed: false,
      title: 'New Listing Alert!',
      description: 'Just listed this beautiful downtown condo',
      timestamp: '2 hours ago',
      likes: 24,
      comments: 8,
      shares: 3,
      isLiked: false,
      isSaved: false,
      category: 'property',
      location: 'Downtown, San Francisco',
      tags: ['condo', 'downtown', 'new-listing']
    },
    {
      id: '2',
      user: { name: 'Mike Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face', verified: true },
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=600&fit=crop',
      viewed: true,
      title: 'Market Update',
      description: 'Home prices trending upward this month',
      timestamp: '5 hours ago',
      likes: 42,
      comments: 12,
      shares: 7,
      isLiked: true,
      isSaved: true,
      category: 'market',
      location: 'San Francisco Bay Area',
      tags: ['market-trends', 'prices', 'analysis']
    },
    {
      id: '3',
      user: { name: 'Emily Davis', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face', verified: false },
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=600&fit=crop',
      viewed: false,
      title: 'Home Staging Tips',
      description: 'Transform your space with these simple tricks',
      timestamp: '1 day ago',
      likes: 18,
      comments: 5,
      shares: 2,
      isLiked: false,
      isSaved: false,
      category: 'tips',
      location: 'San Francisco',
      tags: ['staging', 'tips', 'home-improvement']
    },
    {
      id: '4',
      user: { name: 'David Wilson', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face', verified: true },
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=600&fit=crop',
      viewed: true,
      title: 'Luxury Home Tour',
      description: 'Exclusive peek at this stunning penthouse',
      timestamp: '2 days ago',
      likes: 67,
      comments: 15,
      shares: 9,
      isLiked: true,
      isSaved: true,
      category: 'property',
      location: 'Pacific Heights, San Francisco',
      tags: ['luxury', 'penthouse', 'tour']
    },
    {
      id: '5',
      user: { name: 'Lisa Brown', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face', verified: false },
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=600&fit=crop',
      viewed: false,
      title: 'Investment Opportunities',
      description: 'Emerging neighborhoods to watch in 2024',
      timestamp: '3 days ago',
      likes: 31,
      comments: 9,
      shares: 4,
      isLiked: false,
      isSaved: false,
      category: 'market',
      location: 'Bay Area',
      tags: ['investment', 'neighborhoods', '2024']
    }
  ]

  // News state
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>([])
  const [marketSummary, setMarketSummary] = useState<MarketSummaryType | null>(null)
  const [newsTrendingTopics, setNewsTrendingTopics] = useState<NewsTrendingTopic[]>([])

  // Stories state
  const [storiesData, setStoriesData] = useState<Story[]>(stories)
  const [selectedStory, setSelectedStory] = useState<Story | null>(null)
  const [showStoryModal, setShowStoryModal] = useState(false)
  const [showCreateStoryModal, setShowCreateStoryModal] = useState(false)

  // Properties state
  const [properties, setProperties] = useState<Property[]>([
    {
      id: '1',
      title: 'Modern Downtown Condo',
      price: 450000,
      location: 'Downtown, San Francisco',
      beds: 2,
      baths: 2,
      sqft: 1200,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop',
      agent: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        verified: true
      },
      likes: 24,
      comments: 8,
      shares: 3,
      isLiked: false,
      isSaved: false
    },
    {
      id: '2',
      title: 'Family Home with Garden',
      price: 850000,
      location: 'Marina District, San Francisco',
      beds: 4,
      baths: 3,
      sqft: 2800,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop',
      agent: {
        name: 'Mike Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        verified: true
      },
      likes: 42,
      comments: 12,
      shares: 7,
      isLiked: true,
      isSaved: true
    },
    {
      id: '3',
      title: 'Luxury Penthouse',
      price: 1200000,
      location: 'Pacific Heights, San Francisco',
      beds: 3,
      baths: 3.5,
      sqft: 3200,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop',
      agent: {
        name: 'Emily Davis',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        verified: false
      },
      likes: 67,
      comments: 15,
      shares: 12,
      isLiked: false,
      isSaved: false
    },
    {
      id: '4',
      title: 'Cozy Studio Apartment',
      price: 320000,
      location: 'North Beach, San Francisco',
      beds: 1,
      baths: 1,
      sqft: 650,
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop',
      agent: {
        name: 'David Wilson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        verified: true
      },
      likes: 18,
      comments: 5,
      shares: 2,
      isLiked: false,
      isSaved: true
    },
    {
      id: '5',
      title: 'Victorian Townhouse',
      price: 950000,
      location: 'Alamo Square, San Francisco',
      beds: 3,
      baths: 2.5,
      sqft: 2200,
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
      agent: {
        name: 'Lisa Brown',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
        verified: false
      },
      likes: 35,
      comments: 9,
      shares: 6,
      isLiked: true,
      isSaved: false
    },
    {
      id: '6',
      title: 'Waterfront Loft',
      price: 780000,
      location: 'Embarcadero, San Francisco',
      beds: 2,
      baths: 2,
      sqft: 1800,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop',
      agent: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        verified: true
      },
      likes: 29,
      comments: 7,
      shares: 4,
      isLiked: false,
      isSaved: false
    }
         ])
   const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)

  // Trending topics state
  const [trendingTopics, setTrendingTopics] = useState<TrendingTopic[]>([
    { 
      id: '1', 
      title: '#SanFranciscoHomes', 
      posts: 1247, 
      trending: true,
      description: 'Latest updates on San Francisco real estate market',
      category: 'market',
      growth: 15.2,
      relatedTopics: ['#BayArea', '#SFRealEstate', '#CaliforniaHomes'],
      isFollowing: false,
      lastActivity: '2 hours ago',
      engagement: { views: 15420, likes: 2340, shares: 890, comments: 456 }
    },
    { 
      id: '2', 
      title: '#FirstTimeBuyer', 
      posts: 892, 
      trending: true,
      description: 'Tips and advice for first-time homebuyers',
      category: 'tips',
      growth: 8.7,
      relatedTopics: ['#HomeBuying', '#Mortgage', '#RealEstateTips'],
      isFollowing: true,
      lastActivity: '4 hours ago',
      engagement: { views: 9870, likes: 1234, shares: 567, comments: 234 }
    },
    { 
      id: '3', 
      title: '#LuxuryRealEstate', 
      posts: 567, 
      trending: false,
      description: 'High-end properties and luxury market insights',
      category: 'property',
      growth: 3.2,
      relatedTopics: ['#LuxuryHomes', '#HighEnd', '#PremiumProperties'],
      isFollowing: false,
      lastActivity: '1 day ago',
      engagement: { views: 6540, likes: 890, shares: 234, comments: 123 }
    },
    { 
      id: '4', 
      title: '#InvestmentProperties', 
      posts: 445, 
      trending: false,
      description: 'Investment opportunities and market analysis',
      category: 'investment',
      growth: 12.8,
      relatedTopics: ['#RealEstateInvestment', '#ROI', '#MarketAnalysis'],
      isFollowing: false,
      lastActivity: '6 hours ago',
      engagement: { views: 5430, likes: 678, shares: 345, comments: 189 }
    },
    { 
      id: '5', 
      title: '#HomeRenovation', 
      posts: 1234, 
      trending: true,
      description: 'Home improvement and renovation projects',
      category: 'lifestyle',
      growth: 22.1,
      relatedTopics: ['#DIY', '#HomeImprovement', '#Renovation'],
      isFollowing: false,
      lastActivity: '3 hours ago',
      engagement: { views: 18760, likes: 2987, shares: 1234, comments: 678 }
    }
  ])
  const [selectedTopic, setSelectedTopic] = useState<TrendingTopic | null>(null)
  const [showTopicModal, setShowTopicModal] = useState(false)
  const [showCreateTopicModal, setShowCreateTopicModal] = useState(false)

  // Suggested agents state
  const [suggestedAgents, setSuggestedAgents] = useState<SuggestedAgent[]>([
    {
      id: '1',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      title: 'Senior Real Estate Agent',
      company: 'Golden Gate Properties',
      verified: true,
      rating: 4.9,
      reviews: 127,
      experience: '8+ years',
      specializations: ['Luxury Homes', 'First-Time Buyers', 'Investment Properties'],
      languages: ['English', 'Spanish'],
      serviceAreas: ['San Francisco', 'Marina District', 'Pacific Heights'],
      recentSales: 23,
      avgDaysOnMarket: 18,
      isFollowing: false,
      isContacted: false,
      lastActive: '2 hours ago',
      responseTime: '< 1 hour',
      achievements: ['Top Producer 2023', 'Million Dollar Club', '5-Star Rating'],
      contactInfo: {
        phone: '+1 (415) 555-0123',
        email: 'sarah.johnson@goldengate.com',
        website: 'https://sarahjohnson.com'
      }
    },
    {
      id: '2',
      name: 'Mike Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      title: 'Real Estate Specialist',
      company: 'Bay Area Realty',
      verified: true,
      rating: 4.8,
      reviews: 89,
      experience: '6+ years',
      specializations: ['Condos', 'Townhouses', 'New Construction'],
      languages: ['English', 'Mandarin', 'Cantonese'],
      serviceAreas: ['San Francisco', 'North Beach', 'Chinatown'],
      recentSales: 18,
      avgDaysOnMarket: 22,
      isFollowing: true,
      isContacted: false,
      lastActive: '1 hour ago',
      responseTime: '< 2 hours',
      achievements: ['Rising Star 2023', 'Fastest Closer', 'Client Satisfaction Award'],
      contactInfo: {
        phone: '+1 (415) 555-0456',
        email: 'mike.chen@bayarea.com'
      }
    },
    {
      id: '3',
      name: 'Emily Davis',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      title: 'Luxury Property Expert',
      company: 'Elite Real Estate Group',
      verified: false,
      rating: 4.7,
      reviews: 156,
      experience: '12+ years',
      specializations: ['Luxury Estates', 'Waterfront Properties', 'International Buyers'],
      languages: ['English', 'French'],
      serviceAreas: ['San Francisco', 'Sausalito', 'Tiburon'],
      recentSales: 31,
      avgDaysOnMarket: 35,
      isFollowing: false,
      isContacted: true,
      lastActive: '30 minutes ago',
      responseTime: '< 30 minutes',
      achievements: ['Luxury Specialist', 'International Sales Award', 'Million Dollar Club'],
      contactInfo: {
        phone: '+1 (415) 555-0789',
        email: 'emily.davis@elite.com',
        website: 'https://emilydavisluxury.com'
      }
    }
  ])
  const [selectedAgent, setSelectedAgent] = useState<SuggestedAgent | null>(null)
  const [showAgentModal, setShowAgentModal] = useState(false)
  const [showContactModal, setShowContactModal] = useState(false)

  // Settings state
  const [userSettings, setUserSettings] = useState<UserSettings>({
    profile: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      bio: 'Real estate enthusiast looking for the perfect home in the Bay Area.',
      location: 'San Francisco, CA',
      timezone: 'America/Los_Angeles',
      language: 'English'
    },
    preferences: {
      notifications: {
        email: true,
        push: true,
        sms: false,
        marketing: false,
        propertyAlerts: true,
        agentUpdates: true,
        marketNews: true
      },
      privacy: {
        profileVisibility: 'public',
        showEmail: false,
        showPhone: false,
        showLocation: true,
        allowContact: true
      },
      display: {
        theme: 'light',
        fontSize: 'medium',
        compactMode: false,
        showAvatars: true
      },
      search: {
        defaultRadius: 25,
        saveSearchHistory: true,
        autoSuggest: true,
        showRecentSearches: true
      }
    },
    security: {
      twoFactorEnabled: false,
      loginNotifications: true,
      sessionTimeout: 30,
      passwordLastChanged: '2024-01-15'
    },
    integrations: {
      connectedAccounts: {
        google: true,
        facebook: false,
        apple: false,
        linkedin: true
      },
      dataSharing: {
        analytics: true,
        marketing: false,
        thirdParty: false
      }
    }
  })
  const [activeSettingsTab, setActiveSettingsTab] = useState<'profile' | 'preferences' | 'security' | 'integrations'>('profile')
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)

  // Contact state
  const [contactForms, setContactForms] = useState<ContactForm[]>([
    {
      id: '1',
      type: 'property',
      subject: 'Property Inquiry - 123 Main St',
      message: 'I\'m interested in viewing this property. Can you provide more details about the neighborhood and school district?',
      priority: 'medium',
      status: 'pending',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
      attachments: [],
      tags: ['property', 'inquiry', 'viewing']
    },
    {
      id: '2',
      type: 'agent',
      subject: 'Agent Partnership Request',
      message: 'I\'m a local agent looking to partner on some listings. Would love to discuss collaboration opportunities.',
      priority: 'low',
      status: 'in-progress',
      createdAt: '2024-01-14T14:20:00Z',
      updatedAt: '2024-01-15T09:15:00Z',
      assignedTo: 'Sarah Johnson',
      responseTime: '2 hours',
      attachments: [],
      tags: ['partnership', 'agent', 'collaboration']
    },
    {
      id: '3',
      type: 'support',
      subject: 'App Login Issue',
      message: 'Having trouble logging into the mobile app. Getting an error message when entering credentials.',
      priority: 'high',
      status: 'resolved',
      createdAt: '2024-01-13T16:45:00Z',
      updatedAt: '2024-01-14T11:30:00Z',
      assignedTo: 'Tech Support',
      responseTime: '4 hours',
      attachments: ['screenshot.png'],
      tags: ['technical', 'login', 'mobile']
    }
  ])
  const [contactChannels, setContactChannels] = useState<ContactChannel[]>([
    {
      id: '1',
      name: 'Customer Service',
      type: 'phone',
      value: '+1 (555) 123-4567',
      available: true,
      responseTime: '< 2 hours',
      hours: 'Mon-Fri 9AM-6PM',
      icon: 'PhoneIcon',
      color: 'bg-green-500'
    },
    {
      id: '2',
      name: 'Support Email',
      type: 'email',
      value: 'support@reelestate.com',
      available: true,
      responseTime: '< 4 hours',
      hours: '24/7',
      icon: 'EnvelopeIcon',
      color: 'bg-blue-500'
    },
    {
      id: '3',
      name: 'Live Chat',
      type: 'chat',
      value: 'Start Chat',
      available: true,
      responseTime: '< 5 minutes',
      hours: 'Mon-Sun 8AM-10PM',
      icon: 'ChatBubbleLeftRightIcon',
      color: 'bg-purple-500'
    },
    {
      id: '4',
      name: 'WhatsApp',
      type: 'whatsapp',
      value: '+1 (555) 987-6543',
      available: true,
      responseTime: '< 1 hour',
      hours: 'Mon-Sun 7AM-9PM',
      icon: 'PhoneIcon',
      color: 'bg-green-600'
    },
    {
      id: '5',
      name: 'Social Media',
      type: 'social',
      value: '@ReelEstate',
      available: true,
      responseTime: '< 6 hours',
      hours: '24/7',
      icon: 'ShareIcon',
      color: 'bg-pink-500'
    }
  ])
  const [contactCategories, setContactCategories] = useState<ContactCategory[]>([
    {
      id: '1',
      name: 'Property Inquiries',
      description: 'Questions about properties, viewings, and market information',
      icon: 'HomeIcon',
      color: 'bg-blue-500',
      responseTime: '< 2 hours',
      available: true
    },
    {
      id: '2',
      name: 'Agent Services',
      description: 'Connect with agents, partnership opportunities, and referrals',
      icon: 'UserGroupIcon',
      color: 'bg-green-500',
      responseTime: '< 4 hours',
      available: true
    },
    {
      id: '3',
      name: 'Technical Support',
      description: 'App issues, login problems, and technical assistance',
      icon: 'WrenchScrewdriverIcon',
      color: 'bg-purple-500',
      responseTime: '< 6 hours',
      available: true
    },
    {
      id: '4',
      name: 'General Questions',
      description: 'General information, feedback, and general inquiries',
      icon: 'QuestionMarkCircleIcon',
      color: 'bg-orange-500',
      responseTime: '< 24 hours',
      available: true
    }
  ])
  const [showContactForm, setShowContactForm] = useState(false)
  const [selectedContactCategory, setSelectedContactCategory] = useState<ContactCategory | null>(null)
  const [newContactForm, setNewContactForm] = useState<Partial<ContactForm>>({
    type: 'general',
    subject: '',
    message: '',
    priority: 'medium',
    tags: []
  })
  const [activeContactTab, setActiveContactTab] = useState<'channels' | 'forms' | 'categories'>('channels')

  // Saved state
  const [savedItems, setSavedItems] = useState<SavedItem[]>([
    {
      id: '1',
      type: 'property',
      title: 'Luxury Villa in Pacific Heights',
      description: 'Beautiful 4-bedroom villa with stunning city views',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
      savedAt: '2024-01-15T10:30:00Z',
      category: 'Properties',
      tags: ['luxury', 'villa', 'pacific-heights', 'city-views'],
      metadata: {
        price: 2500000,
        location: 'Pacific Heights, San Francisco',
        beds: 4,
        baths: 3,
        sqft: 3200
      },
      notes: 'Perfect for family with great schools nearby',
      priority: 'high',
      reminder: '2024-01-20T09:00:00Z',
      shared: false
    },
    {
      id: '2',
      type: 'agent',
      title: 'Sarah Johnson - Senior Real Estate Agent',
      description: 'Top producer with 8+ years experience in luxury properties',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=800&h=600&fit=crop',
      savedAt: '2024-01-14T14:20:00Z',
      category: 'Agents',
      tags: ['luxury', 'top-producer', 'pacific-heights', 'experienced'],
      metadata: {
        agentName: 'Sarah Johnson',
        company: 'Golden Gate Properties',
        rating: 4.9,
        experience: '8+ years'
      },
      notes: 'Great for luxury property search in Pacific Heights',
      priority: 'medium',
      shared: true,
      sharedWith: ['john.doe@example.com']
    },
    {
      id: '3',
      type: 'story',
      title: 'Market Trends: Q4 2023 Analysis',
      description: 'Comprehensive analysis of real estate market trends',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      savedAt: '2024-01-13T16:45:00Z',
      category: 'Market Analysis',
      tags: ['market-trends', 'analysis', 'q4-2023', 'insights'],
      metadata: {
        author: 'Market Research Team',
        publishDate: '2024-01-10',
        views: 15420,
        likes: 892
      },
      notes: 'Important for investment decisions',
      priority: 'medium',
      shared: false
    },
    {
      id: '4',
      type: 'topic',
      title: 'Luxury Real Estate Investment',
      description: 'Discussion on luxury property investment strategies',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
      savedAt: '2024-01-12T11:15:00Z',
      category: 'Investment',
      tags: ['investment', 'luxury', 'strategy', 'high-end'],
      metadata: {
        views: 8750,
        likes: 456
      },
      notes: 'Research for investment portfolio',
      priority: 'high',
      shared: true,
      sharedWith: ['investment-team@company.com']
    },
    {
      id: '5',
      type: 'news',
      title: 'New Development Project Announced',
      description: 'Major real estate development project in downtown area',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
      savedAt: '2024-01-11T09:30:00Z',
      category: 'Development',
      tags: ['development', 'downtown', 'new-project', 'announcement'],
      metadata: {
        author: 'Real Estate News',
        publishDate: '2024-01-11',
        views: 12340,
        likes: 678
      },
      notes: 'Potential investment opportunity',
      priority: 'medium',
      shared: false
    }
  ])
  const [savedCollections, setSavedCollections] = useState<SavedCollection[]>([
    {
      id: '1',
      name: 'Dream Homes',
      description: 'Properties I want to view',
      type: 'personal',
      items: [],
      createdAt: '2024-01-10T10:00:00Z',
      updatedAt: '2024-01-15T10:30:00Z',
      color: 'bg-blue-500',
      icon: 'HomeIcon',
      tags: ['properties', 'viewing', 'dream-homes']
    },
    {
      id: '2',
      name: 'Top Agents',
      description: 'Best agents in the area',
      type: 'personal',
      items: [],
      updatedAt: '2024-01-14T14:20:00Z',
      createdAt: '2024-01-10T10:00:00Z',
      color: 'bg-green-500',
      icon: 'UserGroupIcon',
      tags: ['agents', 'recommendations', 'top-rated']
    },
    {
      id: '3',
      name: 'Market Research',
      description: 'Market analysis and trends',
      type: 'shared',
      items: [],
      createdAt: '2024-01-10T10:00:00Z',
      updatedAt: '2024-01-13T16:45:00Z',
      color: 'bg-purple-500',
      icon: 'ChartBarIcon',
      tags: ['research', 'trends', 'analysis', 'shared']
    },
    {
      id: '4',
      name: 'Investment Opportunities',
      description: 'Properties and topics for investment',
      type: 'shared',
      items: [],
      createdAt: '2024-01-10T10:00:00Z',
      updatedAt: '2024-01-12T11:15:00Z',
      color: 'bg-orange-500',
      icon: 'CurrencyDollarIcon',
      tags: ['investment', 'opportunities', 'portfolio']
    }
  ])
  const [activeSavedTab, setActiveSavedTab] = useState<'all' | 'collections' | 'favorites'>('all')
  const [selectedSavedItem, setSelectedSavedItem] = useState<SavedItem | null>(null)
  const [showSavedItemModal, setShowSavedItemModal] = useState(false)
  const [showCollectionModal, setShowCollectionModal] = useState(false)
  const [editingSavedItem, setEditingSavedItem] = useState<SavedItem | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<'all' | 'property' | 'agent' | 'story' | 'topic' | 'news'>('all')
  const [filterPriority, setFilterPriority] = useState<'all' | 'low' | 'medium' | 'high'>('all')
  const [sortBy, setSortBy] = useState<'savedAt' | 'priority' | 'title' | 'type'>('savedAt')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth')
    }
  }, [user, loading, router])

  // Load news data
  useEffect(() => {
    if (user) {
      loadNewsData()
    }
  }, [user])

  const loadNewsData = async () => {
    try {
      // Load trending news
      const trendingNews = await newsAPIService.getTrendingNews(6)
      setNewsArticles(trendingNews)

      // Load market summary
      const summary = await newsAPIService.getMarketSummary()
      setMarketSummary(summary)

      // Load trending topics
      const topics = await newsAPIService.getTrendingTopics()
      setNewsTrendingTopics(topics)
    } catch (error) {
      console.error('Error loading news data:', error)
    }
  }

  // Story handlers
  const handleStoryClick = (story: Story) => {
    setSelectedStory(story)
    setShowStoryModal(true)
    // Mark story as viewed
    setStoriesData(prev => 
      prev.map(s => 
        s.id === story.id ? { ...s, viewed: true } : s
      )
    )
  }

  const handleStoryLike = (storyId: string) => {
    setStoriesData(prev => 
      prev.map(story => 
        story.id === storyId 
          ? { 
              ...story, 
              isLiked: !story.isLiked,
              likes: story.isLiked ? story.likes - 1 : story.likes + 1
            }
          : story
      )
    )
  }

  const handleStorySave = (storyId: string) => {
    setStoriesData(prev => 
      prev.map(story => 
        story.id === storyId 
          ? { ...story, isSaved: !story.isSaved }
          : story
      )
    )
  }

  const handleCreateStory = () => {
    setShowCreateStoryModal(true)
  }

  // Property interaction handlers
  const handlePropertyLike = (propertyId: string) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === propertyId 
          ? { 
              ...property, 
              isLiked: !property.isLiked,
              likes: property.isLiked ? property.likes - 1 : property.likes + 1
            }
          : property
      )
    )
  }

  const handlePropertySave = (propertyId: string) => {
    setProperties(prev => 
      prev.map(property => 
        property.id === propertyId 
          ? { ...property, isSaved: !property.isSaved }
          : property
      )
    )
  }

  const handlePropertyShare = (propertyId: string) => {
    const property = properties.find(p => p.id === propertyId)
    if (property && navigator.share) {
      navigator.share({
        title: property.title,
        text: `Check out this ${property.title} in ${property.location}`,
        url: window.location.href
      })
    } else {
      // Fallback: copy to clipboard
      const text = `Check out this ${property.title} in ${property.location}`
      navigator.clipboard.writeText(text)
      // You could add a toast notification here
      alert('Property link copied to clipboard!')
    }
  }

  const handlePropertyComment = (propertyId: string) => {
    // Open comment modal or navigate to property detail page
    console.log('Open comments for property:', propertyId)
    // You could implement a comment modal here
  }

  const handlePropertyMenu = (propertyId: string) => {
    console.log('Open menu for property:', propertyId)
    // You could implement a dropdown menu here
  }

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property)
  }

  // Trending topics handlers
  const handleTopicClick = (topic: TrendingTopic) => {
    setSelectedTopic(topic)
    setShowTopicModal(true)
  }

  const handleTopicFollow = (topicId: string) => {
    setTrendingTopics(prev => 
      prev.map(topic => 
        topic.id === topicId 
          ? { ...topic, isFollowing: !topic.isFollowing }
          : topic
      )
    )
  }

  const handleTopicShare = (topic: TrendingTopic) => {
    if (navigator.share) {
      navigator.share({
        title: topic.title,
        text: `Check out this trending topic: ${topic.title}`,
        url: window.location.href
      })
    } else {
      // Fallback: copy to clipboard
      const text = `Check out this trending topic: ${topic.title}`
      navigator.clipboard.writeText(text)
      alert('Topic link copied to clipboard!')
    }
  }

  const handleCreateTopic = () => {
    setShowCreateTopicModal(true)
  }

  const handleTopicSearch = (topicTitle: string) => {
    // Search for content related to this topic
    console.log('Searching for topic:', topicTitle)
    // You could implement search functionality here
    // For now, let's just log it
  }

  // Suggested agents handlers
  const handleAgentClick = (agent: SuggestedAgent) => {
    setSelectedAgent(agent)
    setShowAgentModal(true)
  }

  const handleAgentFollow = (agentId: string) => {
    setSuggestedAgents(prev => 
      prev.map(agent => 
        agent.id === agentId 
          ? { ...agent, isFollowing: !agent.isFollowing }
          : agent
      )
    )
  }

  const handleAgentContact = (agent: SuggestedAgent) => {
    setSelectedAgent(agent)
    setShowContactModal(true)
  }

  const handleAgentMessage = (agent: SuggestedAgent) => {
    console.log('Open messaging for agent:', agent.name)
    // You could implement a messaging system here
    // For now, let's just log it
  }

  const handleAgentCall = (agent: SuggestedAgent) => {
    window.open(`tel:${agent.contactInfo.phone}`, '_self')
  }

  const handleAgentEmail = (agent: SuggestedAgent) => {
    window.open(`mailto:${agent.contactInfo.email}`, '_self')
  }

  const handleAgentWebsite = (agent: SuggestedAgent) => {
    if (agent.contactInfo.website) {
      window.open(agent.contactInfo.website, '_blank')
    }
  }

  // Settings handlers
  const handleSettingsSave = (newSettings: Partial<UserSettings>) => {
    setUserSettings(prev => ({ ...prev, ...newSettings }))
    // In a real app, you would save to backend here
    console.log('Settings saved:', newSettings)
  }

  const handleProfileUpdate = (profileData: Partial<UserSettings['profile']>) => {
    setUserSettings(prev => ({
      ...prev,
      profile: { ...prev.profile, ...profileData }
    }))
    setIsEditingProfile(false)
  }

  const handleNotificationToggle = (key: keyof UserSettings['preferences']['notifications']) => {
    setUserSettings(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        notifications: {
          ...prev.preferences.notifications,
          [key]: !prev.preferences.notifications[key]
        }
      }
    }))
  }

  const handlePrivacyUpdate = (key: keyof UserSettings['preferences']['privacy'], value: any) => {
    setUserSettings(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        privacy: {
          ...prev.preferences.privacy,
          [key]: value
        }
      }
    }))
  }

  const handleDisplayUpdate = (key: keyof UserSettings['preferences']['display'], value: any) => {
    setUserSettings(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        display: {
          ...prev.preferences.display,
          [key]: value
        }
      }
    }))
  }

  const handleSearchUpdate = (key: keyof UserSettings['preferences']['search'], value: any) => {
    setUserSettings(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        search: {
          ...prev.preferences.search,
          [key]: value
        }
      }
    }))
  }

  const handleSecurityUpdate = (key: keyof UserSettings['security'], value: any) => {
    setUserSettings(prev => ({
      ...prev,
      security: {
        ...prev.security,
        [key]: value
      }
    }))
  }

  const handleIntegrationToggle = (type: 'connectedAccounts' | 'dataSharing', key: string) => {
    setUserSettings(prev => ({
      ...prev,
      integrations: {
        ...prev.integrations,
        [type]: {
          ...prev.integrations[type],
          [key]: !prev.integrations[type][key as keyof typeof prev.integrations[typeof type]]
        }
      }
    }))
  }

  const handlePasswordChange = (currentPassword: string, newPassword: string, confirmPassword: string) => {
    if (newPassword !== confirmPassword) {
      alert('New passwords do not match!')
      return
    }
    if (newPassword.length < 8) {
      alert('Password must be at least 8 characters long!')
      return
    }
    // In a real app, you would validate current password and update
    console.log('Password changed successfully')
    setIsChangingPassword(false)
  }

  const handleAvatarChange = (newAvatar: string) => {
    setUserSettings(prev => ({
      ...prev,
      profile: { ...prev.profile, avatar: newAvatar }
    }))
  }

  // Contact handlers
  const handleContactChannelClick = (channel: ContactChannel) => {
    switch (channel.type) {
      case 'phone':
        window.open(`tel:${channel.value}`, '_self')
        break
      case 'email':
        window.open(`mailto:${channel.value}`, '_self')
        break
      case 'chat':
        // In a real app, this would open a chat widget
        console.log('Opening live chat...')
        break
      case 'whatsapp':
        window.open(`https://wa.me/${channel.value.replace(/\D/g, '')}`, '_blank')
        break
      case 'social':
        // In a real app, this would open social media
        console.log('Opening social media...')
        break
    }
  }

  const handleContactCategorySelect = (category: ContactCategory) => {
    setSelectedContactCategory(category)
    setNewContactForm(prev => ({ ...prev, type: category.name.toLowerCase().includes('property') ? 'property' : 'general' }))
    setShowContactForm(true)
  }

  const handleContactFormSubmit = (formData: Partial<ContactForm>) => {
    const newForm: ContactForm = {
      id: Date.now().toString(),
      type: formData.type || 'general',
      subject: formData.subject || '',
      message: formData.message || '',
      priority: formData.priority || 'medium',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      attachments: formData.attachments || [],
      tags: formData.tags || []
    }
    
    setContactForms(prev => [newForm, ...prev])
    setShowContactForm(false)
    setNewContactForm({
      type: 'general',
      subject: '',
      message: '',
      priority: 'medium',
      tags: []
    })
    
    // In a real app, you would submit to backend here
    console.log('Contact form submitted:', newForm)
  }

  const handleContactFormUpdate = (formId: string, updates: Partial<ContactForm>) => {
    setContactForms(prev => 
      prev.map(form => 
        form.id === formId 
          ? { ...form, ...updates, updatedAt: new Date().toISOString() }
          : form
      )
    )
  }

  const handleContactFormDelete = (formId: string) => {
    setContactForms(prev => prev.filter(form => form.id !== formId))
  }

  const handleContactFormPriorityChange = (formId: string, priority: ContactForm['priority']) => {
    handleContactFormUpdate(formId, { priority })
  }

  const handleContactFormStatusChange = (formId: string, status: ContactForm['status']) => {
    handleContactFormUpdate(formId, { status })
  }

  const handleContactFormTagAdd = (formId: string, tag: string) => {
    const form = contactForms.find(f => f.id === formId)
    if (form && !form.tags.includes(tag)) {
      handleContactFormUpdate(formId, { tags: [...form.tags, tag] })
    }
  }

  const handleContactFormTagRemove = (formId: string, tag: string) => {
    const form = contactForms.find(f => f.id === formId)
    if (form) {
      handleContactFormUpdate(formId, { tags: form.tags.filter(t => t !== tag) })
    }
  }

  const handleContactFormAttachment = (formId: string, attachment: string) => {
    const form = contactForms.find(f => f.id === formId)
    if (form) {
      handleContactFormUpdate(formId, { attachments: [...form.attachments, attachment] })
    }
  }

  const handleContactFormAttachmentRemove = (formId: string, attachment: string) => {
    const form = contactForms.find(f => f.id === formId)
    if (form) {
      handleContactFormUpdate(formId, { attachments: form.attachments.filter(a => a !== attachment) })
    }
  }

  // Saved handlers
  const handleSavedItemClick = (item: SavedItem) => {
    setSelectedSavedItem(item)
    setShowSavedItemModal(true)
  }

  const handleSavedItemEdit = (item: SavedItem) => {
    setEditingSavedItem(item)
  }

  const handleSavedItemUpdate = (itemId: string, updates: Partial<SavedItem>) => {
    setSavedItems(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, ...updates, updatedAt: new Date().toISOString() }
          : item
      )
    )
    setEditingSavedItem(null)
  }

  const handleSavedItemDelete = (itemId: string) => {
    setSavedItems(prev => prev.filter(item => item.id !== itemId))
    setSelectedSavedItem(null)
    setShowSavedItemModal(false)
  }

  const handleSavedItemShare = (itemId: string, shared: boolean, sharedWith?: string[]) => {
    handleSavedItemUpdate(itemId, { 
      shared, 
      sharedWith: sharedWith || [] 
    })
  }

  const handleSavedItemPriorityChange = (itemId: string, priority: SavedItem['priority']) => {
    handleSavedItemUpdate(itemId, { priority })
  }

  const handleSavedItemAddNote = (itemId: string, note: string) => {
    handleSavedItemUpdate(itemId, { notes: note })
  }

  const handleSavedItemAddReminder = (itemId: string, reminder: string) => {
    handleSavedItemUpdate(itemId, { reminder })
  }

  const handleSavedItemAddTag = (itemId: string, tag: string) => {
    const item = savedItems.find(i => i.id === itemId)
    if (item && !item.tags.includes(tag)) {
      handleSavedItemUpdate(itemId, { tags: [...item.tags, tag] })
    }
  }

  const handleSavedItemRemoveTag = (itemId: string, tag: string) => {
    const item = savedItems.find(i => i.id === itemId)
    if (item) {
      handleSavedItemUpdate(itemId, { tags: item.tags.filter(t => t !== tag) })
    }
  }

  const handleCollectionCreate = (collection: Omit<SavedCollection, 'id' | 'createdAt' | 'updatedAt' | 'items'>) => {
    const newCollection: SavedCollection = {
      ...collection,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      items: []
    }
    setSavedCollections(prev => [...prev, newCollection])
    setShowCollectionModal(false)
  }

  const handleCollectionUpdate = (collectionId: string, updates: Partial<SavedCollection>) => {
    setSavedCollections(prev => 
      prev.map(collection => 
        collection.id === collectionId 
          ? { ...collection, ...updates, updatedAt: new Date().toISOString() }
          : collection
      )
    )
  }

  const handleCollectionDelete = (collectionId: string) => {
    setSavedCollections(prev => prev.filter(collection => collection.id !== collectionId))
  }

  const handleAddToCollection = (itemId: string, collectionId: string) => {
    const item = savedItems.find(i => i.id === itemId)
    const collection = savedCollections.find(c => c.id === collectionId)
    
    if (item && collection) {
      handleCollectionUpdate(collectionId, { 
        items: [...collection.items, item],
        updatedAt: new Date().toISOString()
      })
    }
  }

  const handleRemoveFromCollection = (itemId: string, collectionId: string) => {
    const collection = savedCollections.find(c => c.id === collectionId)
    
    if (collection) {
      handleCollectionUpdate(collectionId, { 
        items: collection.items.filter(item => item.id !== itemId),
        updatedAt: new Date().toISOString()
      })
    }
  }

  const handleSavedItemMove = (itemId: string, fromCollectionId: string, toCollectionId: string) => {
    handleRemoveFromCollection(itemId, fromCollectionId)
    handleAddToCollection(itemId, toCollectionId)
  }

  const getFilteredAndSortedItems = () => {
    let filtered = savedItems.filter(item => {
      const matchesType = filterType === 'all' || item.type === filterType
      const matchesPriority = filterPriority === 'all' || item.priority === filterPriority
      const matchesSearch = searchQuery === '' || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      
      return matchesType && matchesPriority && matchesSearch
    })

    filtered.sort((a, b) => {
      let comparison = 0
      
      switch (sortBy) {
        case 'savedAt':
          comparison = new Date(a.savedAt).getTime() - new Date(b.savedAt).getTime()
          break
        case 'priority':
          const priorityOrder = { low: 1, medium: 2, high: 3 }
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority]
          break
        case 'title':
          comparison = a.title.localeCompare(b.title)
          break
        case 'type':
          comparison = a.type.localeCompare(b.type)
          break
      }
      
      return sortOrder === 'asc' ? comparison : -comparison
    })

    return filtered
  }





  const handleSignOut = async () => {
    try {
      await signOut()
      router.push('/auth')
    } catch (error) {
      console.error('Sign out failed:', error)
    }
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      const chunks: Blob[] = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' })
        const url = URL.createObjectURL(blob)
        setRecordedVideo(url)
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = chunks
      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error('Failed to start recording:', error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const postVideo = () => {
    if (recordedVideo) {
      const newVideoPost = {
        id: Date.now().toString(),
        video: recordedVideo,
        user: {
          name: user?.name || 'User',
          avatar: user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
        },
        timestamp: 'Just now',
        likes: 0,
        comments: 0,
        shares: 0
      }
      setVideoPosts([newVideoPost, ...videoPosts])
      setShowVideoModal(false)
      setRecordedVideo(null)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to auth
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-20">
        {/* Mobile Banner Ad */}
        <AdPlacement 
          placement={AdPlacementType.MOBILE_BANNER}
          className="w-full px-4 py-2"
        />
        
        <div className="flex">
          {/* Left Sidebar */}
          <div className="hidden lg:block w-80 fixed left-0 top-20 h-screen overflow-y-auto bg-white border-r border-gray-200 z-10">
            <div className="p-6">
              {/* User Profile */}
              <div className="flex items-center space-x-3 mb-6">
                <img 
                  src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'} 
                  alt={user.name} 
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{user.name}</h3>
                  <p className="text-sm text-gray-600">{user.userType === 'realtor' ? 'Real Estate Agent' : 'Home Buyer'}</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-3 mb-8">
                <button
                  onClick={() => setShowVideoModal(true)}
                  className="w-full bg-white/20 hover:bg-white/30 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <VideoCameraIcon className="w-5 h-5" />
                  <span>Record Video</span>
                </button>
                <button 
                  onClick={() => setShowPhotoModal(true)}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium py-3 px-4 rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <CameraIcon className="w-5 h-5" />
                  <span>Share Photos</span>
                </button>
                <button 
                  onClick={() => window.location.href = '/properties'}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium py-3 px-4 rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <MapPinIcon className="w-5 h-5" />
                  <span>Find Properties</span>
                </button>
                <button 
                  onClick={() => window.location.href = '/calculator'}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium py-3 px-4 rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <CalculatorIcon className="w-5 h-5" />
                  <span>Affordability Calculator</span>
                </button>
                <button 
                  onClick={() => window.location.href = '/groups'}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium py-3 px-4 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <UserGroupIcon className="w-5 h-5" />
                  <span>Join Groups</span>
                </button>
                <button 
                  onClick={() => window.location.href = '/marketplace'}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium py-3 px-4 rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <ShoppingBagIcon className="w-5 h-5" />
                  <span>Marketplace</span>
                </button>
                <button 
                  onClick={() => window.location.href = '/education'}
                  className="w-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-medium py-3 px-4 rounded-xl hover:from-indigo-600 hover:to-blue-600 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <BookOpenIcon className="w-5 h-5" />
                  <span>Learn to Buy</span>
                </button>
                <button 
                  onClick={() => window.location.href = '/dashboard'}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium py-3 px-4 rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <ChartBarIcon className="w-5 h-5" />
                  <span>Dashboard</span>
                </button>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                <a href="/" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-100 transition-colors">
                  <HomeIcon className="w-6 h-6 text-gray-600" />
                  <span className="text-gray-900">Home</span>
                </a>
                <a href="/buy" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-100 transition-colors">
                  <BuildingOffice2Icon className="w-6 h-6 text-gray-600" />
                  <span className="text-gray-900">Properties</span>
                </a>
                <a href="/agents" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-100 transition-colors">
                  <UserGroupIcon className="w-6 h-6 text-gray-600" />
                  <span className="text-gray-900">Agents</span>
                </a>
                <a href="/education" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-100 transition-colors">
                  <BookOpenIcon className="w-6 h-6 text-gray-600" />
                  <span className="text-gray-900">Education</span>
                </a>
                <a href="#" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-100 transition-colors">
                  <BookmarkIcon className="w-6 h-6 text-gray-600" />
                  <span className="text-gray-900">Saved</span>
                </a>
              </nav>

              {/* Sign Out */}
              <button
                onClick={handleSignOut}
                className="w-full mt-8 p-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors flex items-center justify-center space-x-2"
              >
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 lg:ml-80 lg:mr-80 flex justify-center">
            <div className="max-w-[1600px] w-full px-6 py-8">
              {/* Quick Photo Share Button */}
              <div className="mb-6">
                <button
                  onClick={() => setShowPhotoModal(true)}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-medium py-4 px-6 rounded-2xl hover:from-pink-600 hover:to-purple-600 transition-all duration-200 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl"
                >
                  <CameraIcon className="w-6 h-6" />
                  <span className="text-lg">Share Your Photos</span>
                  <span className="text-sm opacity-90">Show off your properties or find inspiration</span>
                </button>
              </div>

              {/* Posting Section */}
              <PostingSection />

              {/* Stories */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Today's Stories</h2>
                  <button
                    onClick={handleCreateStory}
                    className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-200"
                  >
                    + Add Story
                  </button>
                </div>
                <div className="flex space-x-4 overflow-x-auto pb-4">
                  {storiesData.map((story) => (
                    <div 
                      key={story.id} 
                      className="flex-shrink-0 cursor-pointer group"
                      onClick={() => handleStoryClick(story)}
                    >
                      <div className="relative">
                        <img
                          src={story.image}
                          alt={story.user.name}
                          className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 group-hover:border-blue-400 transition-colors"
                        />
                        {!story.viewed && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-pink-500 rounded-full border-2 border-white"></div>
                        )}
                        {story.category && (
                          <div className="absolute -bottom-1 -right-1 px-2 py-1 bg-white rounded-full border border-gray-200">
                            <span className="text-xs font-medium text-gray-700 capitalize">
                              {story.category}
                            </span>
                      </div>
                        )}
                      </div>
                      <div className="text-center mt-2">
                        <p className="text-xs text-gray-600 font-medium">{story.user.name}</p>
                        {story.title && (
                          <p className="text-xs text-gray-500 mt-1 line-clamp-2 max-w-20">
                            {story.title}
                          </p>
                        )}
                        <p className="text-xs text-gray-400 mt-1">{story.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="mb-8">
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
                  {['all', 'properties', 'agents', 'news', 'contact', 'saved', 'settings'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                        activeTab === tab
                          ? 'bg-white text-gray-900 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Video Posts */}
              {videoPosts.map((videoPost) => (
                <div key={videoPost.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-6">
                  <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <img src={videoPost.user.avatar} alt={videoPost.user.name} className="w-10 h-10 rounded-full" />
                      <div>
                        <h3 className="font-semibold text-gray-900">{videoPost.user.name}</h3>
                        <p className="text-sm text-gray-600">{videoPost.timestamp}</p>
                      </div>
                      <span className="ml-auto bg-pink-100 text-pink-700 px-2 py-1 rounded-full text-xs font-medium">
                        Video
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <video
                      src={videoPost.video}
                      controls
                      className="w-full rounded-xl"
                    />
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex space-x-6">
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors">
                          <HeartIcon className="w-5 h-5" />
                          <span className="text-sm">{videoPost.likes}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                          <ChatBubbleLeftRightIcon className="w-5 h-5" />
                          <span className="text-sm">{videoPost.comments}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                          <ShareIcon className="w-5 h-5" />
                          <span className="text-sm">{videoPost.shares}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Content based on active tab */}
              {activeTab === 'all' && (
                <>
              {/* Property Feed */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 gap-6">
                {properties.map((property, index) => (
                  <div key={property.id}>
                    {/* Add native ad after 3rd property */}
                    {index === 3 && (
                      <div className="mb-6">
                        <AdPlacement 
                          placement={AdPlacementType.HOMEPAGE_FEED}
                          className="w-full"
                        />
                      </div>
                    )}
                    
                    <div 
                      className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer transform hover:scale-[1.02]"
                      onClick={() => handlePropertyClick(property)}
                    >
                    <div className="relative">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-48 object-cover"
                      />
                      <button 
                        onClick={() => handlePropertyMenu(property.id)}
                        className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                      >
                        <EllipsisHorizontalIcon className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{property.title}</h3>
                      </div>
                      <p className="text-lg font-bold text-gray-900 mb-2">
                        ${property.price.toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600 mb-3">{property.location}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                        <span>{property.beds} beds</span>
                        <span>{property.baths} baths</span>
                        <span>{property.sqft.toLocaleString()} sqft</span>
                      </div>
                      <div className="flex items-center space-x-3 mb-4">
                        <img
                          src={property.agent.avatar}
                          alt={property.agent.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{property.agent.name}</p>
                          <p className="text-xs text-gray-600">Real Estate Agent</p>
                        </div>
                        {property.agent.verified && (
                          <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                            <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex space-x-3">
                          <button 
                            onClick={() => handlePropertyLike(property.id)}
                            className={`flex items-center space-x-1 transition-colors ${
                            property.isLiked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
                            }`}
                          >
                            {property.isLiked ? (
                              <HeartIconSolid className="w-4 h-4" />
                            ) : (
                              <HeartIcon className="w-4 h-4" />
                            )}
                            <span className="text-xs">{property.likes}</span>
                          </button>
                          <button 
                            onClick={() => handlePropertyComment(property.id)}
                            className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
                          >
                            <ChatBubbleLeftRightIcon className="w-4 h-4" />
                            <span className="text-xs">{property.comments}</span>
                          </button>
                          <button 
                            onClick={() => handlePropertyShare(property.id)}
                            className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
                          >
                            <ShareIcon className="w-4 h-4" />
                            <span className="text-xs">{property.shares}</span>
                          </button>
                        </div>
                        <button 
                          onClick={() => handlePropertySave(property.id)}
                          className={`p-2 rounded-full transition-colors ${
                          property.isSaved ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          <BookmarkIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  </div>
                ))}
              </div>
                </>
              )}

              {activeTab === 'properties' && (
                <div className="text-center py-12">
                  <BuildingOffice2Icon className="w-16 h-16 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Properties</h3>
                  <p className="text-gray-600 mb-6">Browse our comprehensive property listings</p>
                  <button
                    onClick={() => window.location.href = '/properties'}
                    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                  >
                    View All Properties
                  </button>
            </div>
              )}

              {activeTab === 'agents' && (
                <div className="text-center py-12">
                  <UserGroupIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <div className="text-2xl font-bold text-gray-900 mb-2">Real Estate Agents</div>
                  <p className="text-gray-600 mb-6">Connect with top-rated agents in your area</p>
                  <button
                    onClick={() => window.location.href = '/agents'}
                    className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                  >
                    Find Agents
                  </button>
                </div>
              )}

              {activeTab === 'news' && (
                <div className="space-y-8">
                  {/* Market Summary */}
                  {marketSummary && (
                    <MarketSummary data={marketSummary} />
                  )}

                  {/* News Articles */}
                  {newsArticles.length > 0 && (
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Latest Real Estate News</h3>
                      <NewsGrid
                        articles={newsArticles}
                        loading={false}
                        onFavorite={(articleId) => console.log('Favorite:', articleId)}
                        onBookmark={(articleId) => console.log('Bookmark:', articleId)}
                        onShare={(articleId) => console.log('Share:', articleId)}
                        onComment={(articleId) => console.log('Comment:', articleId)}
                        favorites={new Set()}
                        bookmarks={new Set()}
                        viewMode="grid"
                      />
                      <div className="text-center mt-8">
                        <button
                          onClick={() => window.location.href = '/news'}
                          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                        >
                          View All News
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Trending Topics */}
                  {newsTrendingTopics.length > 0 && (
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">Trending Topics</h3>
                      <TrendingTopics 
                        topics={newsTrendingTopics.slice(0, 3)} 
                        onTopicClick={(topic) => console.log('Topic clicked:', topic)}
                      />
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="space-y-8">
                  {/* Contact Header */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">Contact & Support</h2>
                        <p className="text-gray-600">Get in touch with our team through multiple channels</p>
                      </div>
                      <button
                        onClick={() => setShowContactForm(true)}
                        className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                      >
                        New Contact Form
                      </button>
                    </div>

                    {/* Contact Navigation Tabs */}
                    <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl mb-6">
                      {(['channels', 'forms', 'categories'] as const).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveContactTab(tab)}
                          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                            activeContactTab === tab
                              ? 'bg-white text-gray-900 shadow-sm'
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                      ))}
                    </div>

                    {/* Contact Content */}
                    <div className="min-h-[400px]">
                      {/* Contact Channels Tab */}
                      {activeContactTab === 'channels' && (
                        <div className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {contactChannels.map((channel) => (
                              <div 
                                key={channel.id}
                                className={`p-6 rounded-xl border-2 border-gray-200 hover:border-${channel.color.split('-')[1]}-300 transition-all duration-200 cursor-pointer group ${
                                  channel.available ? 'bg-white hover:shadow-lg' : 'bg-gray-50 opacity-60'
                                }`}
                                onClick={() => channel.available && handleContactChannelClick(channel)}
                              >
                                <div className="flex items-center space-x-4 mb-4">
                                  <div className={`w-12 h-12 ${channel.color} rounded-full flex items-center justify-center`}>
                                    {channel.type === 'phone' && <PhoneIcon className="w-6 h-6 text-white" />}
                                    {channel.type === 'email' && <EnvelopeIcon className="w-6 h-6 text-white" />}
                                    {channel.type === 'chat' && <ChatBubbleLeftRightIcon className="w-6 h-6 text-white" />}
                                    {channel.type === 'whatsapp' && <PhoneIcon className="w-6 h-6 text-white" />}
                                    {channel.type === 'social' && <ShareIcon className="w-6 h-6 text-white" />}
                                  </div>
                                  <div>
                                    <h3 className="font-semibold text-gray-900">{channel.name}</h3>
                                    <p className="text-sm text-gray-600">{channel.type}</p>
                                  </div>
                                </div>
                                
                                <div className="space-y-3">
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-900">{channel.value}</span>
                                    <span className={`px-2 py-1 text-xs rounded-full ${
                                      channel.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                                    }`}>
                                      {channel.available ? 'Available' : 'Unavailable'}
                                    </span>
                                  </div>
                                  
                                  <div className="flex items-center justify-between text-sm text-gray-600">
                                    <span>Response: {channel.responseTime}</span>
                                    <span>{channel.hours}</span>
                                  </div>
                                  
                                  {channel.available && (
                                    <button className="w-full mt-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                                      {channel.type === 'chat' ? 'Start Chat' : 
                                       channel.type === 'whatsapp' ? 'Open WhatsApp' :
                                       channel.type === 'social' ? 'Follow Us' : 'Contact'}
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Contact Forms Tab */}
                      {activeContactTab === 'forms' && (
                        <div className="space-y-6">
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Contact Forms</h3>
                            <div className="flex space-x-2">
                              <select 
                                value="all"
                                onChange={(e) => console.log('Filter by status:', e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              >
                                <option value="all">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="resolved">Resolved</option>
                                <option value="closed">Closed</option>
                              </select>
                              <select 
                                value="all"
                                onChange={(e) => console.log('Filter by priority:', e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              >
                                <option value="all">All Priority</option>
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                                <option value="urgent">Urgent</option>
                              </select>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            {contactForms.map((form) => (
                              <div key={form.id} className="bg-gray-50 rounded-xl p-6">
                                <div className="flex items-start justify-between mb-4">
                                  <div className="flex-1">
                                    <div className="flex items-center space-x-3 mb-2">
                                      <h4 className="font-semibold text-gray-900">{form.subject}</h4>
                                      <span className={`px-2 py-1 text-xs rounded-full capitalize ${
                                        form.type === 'property' ? 'bg-blue-100 text-blue-700' :
                                        form.type === 'agent' ? 'bg-green-100 text-green-700' :
                                        form.type === 'support' ? 'bg-purple-100 text-purple-700' :
                                        form.type === 'feedback' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-gray-100 text-gray-700'
                                      }`}>
                                        {form.type}
                                      </span>
                                      <span className={`px-2 py-1 text-xs rounded-full capitalize ${
                                        form.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                                        form.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                                        form.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-green-100 text-green-700'
                                      }`}>
                                        {form.priority}
                                      </span>
                                      <span className={`px-2 py-1 text-xs rounded-full capitalize ${
                                        form.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                        form.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                                        form.status === 'resolved' ? 'bg-green-100 text-green-700' :
                                        'bg-gray-100 text-gray-700'
                                      }`}>
                                        {form.status}
                                      </span>
                                    </div>
                                    <p className="text-gray-600 mb-3">{form.message}</p>
                                    
                                    {form.tags.length > 0 && (
                                      <div className="flex flex-wrap gap-2 mb-3">
                                        {form.tags.map((tag, index) => (
                                          <span key={index} className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded-full">
                                            {tag}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                    
                                    {form.attachments.length > 0 && (
                                      <div className="flex items-center space-x-2 mb-3">
                                        <PaperClipIcon className="w-4 h-4 text-gray-500" />
                                        <span className="text-sm text-gray-600">{form.attachments.length} attachment(s)</span>
                                      </div>
                                    )}
                                    
                                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                                      <span>Created: {new Date(form.createdAt).toLocaleDateString()}</span>
                                      <span>Updated: {new Date(form.updatedAt).toLocaleDateString()}</span>
                                      {form.assignedTo && <span>Assigned to: {form.assignedTo}</span>}
                                      {form.responseTime && <span>Response: {form.responseTime}</span>}
                                    </div>
                                  </div>
                                  
                                  <div className="flex space-x-2 ml-4">
                                    <button
                                      onClick={() => handleContactFormStatusChange(form.id, 'resolved')}
                                      className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-lg hover:bg-green-200 transition-colors"
                                    >
                                      Resolve
                                    </button>
                                    <button
                                      onClick={() => handleContactFormDelete(form.id)}
                                      className="px-3 py-1 bg-red-100 text-red-700 text-xs rounded-lg hover:bg-red-200 transition-colors"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Contact Categories Tab */}
                      {activeContactTab === 'categories' && (
                        <div className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {contactCategories.map((category) => (
                              <div 
                                key={category.id}
                                className="p-6 bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 cursor-pointer group hover:shadow-lg"
                                onClick={() => handleContactCategorySelect(category)}
                              >
                                <div className="flex items-start space-x-4">
                                  <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center`}>
                                    {category.name.includes('Property') && <HomeIcon className="w-6 h-6 text-white" />}
                                    {category.name.includes('Agent') && <UserGroupIcon className="w-6 h-6 text-white" />}
                                    {category.name.includes('Technical') && <WrenchScrewdriverIcon className="w-6 h-6 text-white" />}
                                    {category.name.includes('General') && <QuestionMarkCircleIcon className="w-6 h-6 text-white" />}
                                  </div>
                                  <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                                    <p className="text-gray-600 text-sm mb-3">{category.description}</p>
                                    <div className="flex items-center justify-between">
                                      <span className="text-sm text-gray-500">Response: {category.responseTime}</span>
                                      <span className={`px-2 py-1 text-xs rounded-full ${
                                        category.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                                      }`}>
                                        {category.available ? 'Available' : 'Unavailable'}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'saved' && (
                <div className="space-y-8">
                  {/* Saved Header */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">Saved Items</h2>
                        <p className="text-gray-600">Manage your saved properties, agents, stories, and more</p>
                      </div>
                      <button
                        onClick={() => setShowCollectionModal(true)}
                        className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                      >
                        New Collection
                      </button>
                    </div>

                    {/* Search and Filters */}
                    <div className="mb-6 space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex-1">
                          <input
                            type="text"
                            placeholder="Search saved items..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <select
                          value={filterType}
                          onChange={(e) => setFilterType(e.target.value as any)}
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="all">All Types</option>
                          <option value="property">Properties</option>
                          <option value="agent">Agents</option>
                          <option value="story">Stories</option>
                          <option value="topic">Topics</option>
                          <option value="news">News</option>
                        </select>
                        <select
                          value={filterPriority}
                          onChange={(e) => setFilterPriority(e.target.value as any)}
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="all">All Priorities</option>
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                        <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value as any)}
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="savedAt">Date Saved</option>
                          <option value="priority">Priority</option>
                          <option value="title">Title</option>
                          <option value="type">Type</option>
                        </select>
                        <button
                          onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                          className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          {sortOrder === 'asc' ? '↑' : '↓'}
                        </button>
                      </div>
                    </div>

                    {/* Saved Navigation Tabs */}
                    <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl mb-6">
                      {(['all', 'collections', 'favorites'] as const).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveSavedTab(tab)}
                          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                            activeSavedTab === tab
                              ? 'bg-white text-gray-900 shadow-sm'
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                      ))}
                    </div>

                    {/* Saved Content */}
                    <div className="min-h-[400px]">
                      {/* All Saved Items Tab */}
                      {activeSavedTab === 'all' && (
                        <div className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {getFilteredAndSortedItems().map((item) => (
                              <div 
                                key={item.id}
                                className="bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 cursor-pointer group hover:shadow-lg"
                                onClick={() => handleSavedItemClick(item)}
                              >
                                {item.image && (
                                  <div className="relative">
                                    <img
                                      src={item.image}
                                      alt={item.title}
                                      className="w-full h-48 object-cover rounded-t-xl"
                                    />
                                    <div className="absolute top-3 right-3">
                                      <span className={`px-2 py-1 text-xs rounded-full capitalize ${
                                        item.type === 'property' ? 'bg-blue-100 text-blue-700' :
                                        item.type === 'agent' ? 'bg-green-100 text-green-700' :
                                        item.type === 'story' ? 'bg-purple-100 text-purple-700' :
                                        item.type === 'topic' ? 'bg-orange-100 text-orange-700' :
                                        'bg-gray-100 text-gray-700'
                                      }`}>
                                        {item.type}
                                      </span>
                                    </div>
                                    <div className="absolute top-3 left-3">
                                      <span className={`px-2 py-1 text-xs rounded-full capitalize ${
                                        item.priority === 'high' ? 'bg-red-100 text-red-700' :
                                        item.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-green-100 text-green-700'
                                      }`}>
                                        {item.priority}
                                      </span>
                                    </div>
                                  </div>
                                )}
                                
                                <div className="p-4">
                                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{item.title}</h3>
                                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                                  
                                  {item.metadata.price && (
                                    <div className="text-lg font-bold text-blue-600 mb-2">
                                      ${item.metadata.price.toLocaleString()}
                                    </div>
                                  )}
                                  
                                  {item.metadata.location && (
                                    <div className="text-sm text-gray-500 mb-2">
                                      📍 {item.metadata.location}
                                    </div>
                                  )}
                                  
                                  {item.metadata.beds && item.metadata.baths && item.metadata.sqft && (
                                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                                      <span>🛏️ {item.metadata.beds} beds</span>
                                      <span>🚿 {item.metadata.baths} baths</span>
                                      <span>📏 {item.metadata.sqft.toLocaleString()} sqft</span>
                                    </div>
                                  )}
                                  
                                  {item.metadata.agentName && (
                                    <div className="text-sm text-gray-500 mb-3">
                                      👤 {item.metadata.agentName} • {item.metadata.company}
                                    </div>
                                  )}
                                  
                                  {item.metadata.rating && (
                                    <div className="flex items-center space-x-2 mb-3">
                                      <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                          <StarIcon 
                                            key={i} 
                                            className={`w-4 h-4 ${
                                              i < Math.floor(item.metadata.rating!) 
                                                ? 'text-yellow-400 fill-current' 
                                                : 'text-gray-300'
                                            }`}
                                          />
                                        ))}
                                      </div>
                                      <span className="text-sm text-gray-500">{item.metadata.rating}</span>
                                    </div>
                                  )}
                                  
                                  {item.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mb-3">
                                      {item.tags.slice(0, 3).map((tag, index) => (
                                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                          {tag}
                                        </span>
                                      ))}
                                      {item.tags.length > 3 && (
                                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                          +{item.tags.length - 3}
                                        </span>
                                      )}
                                    </div>
                                  )}
                                  
                                  <div className="flex items-center justify-between text-xs text-gray-500">
                                    <span>Saved {new Date(item.savedAt).toLocaleDateString()}</span>
                                    {item.shared && (
                                      <span className="flex items-center space-x-1 text-blue-600">
                                        <ShareIcon className="w-3 h-3" />
                                        <span>Shared</span>
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          {getFilteredAndSortedItems().length === 0 && (
                            <div className="text-center py-12">
                              <BookmarkIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                              <h3 className="text-lg font-medium text-gray-900 mb-2">No saved items found</h3>
                              <p className="text-gray-600">Try adjusting your search or filters to find what you're looking for.</p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Collections Tab */}
                      {activeSavedTab === 'collections' && (
                        <div className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {savedCollections.map((collection) => (
                              <div 
                                key={collection.id}
                                className="bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 cursor-pointer group hover:shadow-lg"
                              >
                                <div className="p-6">
                                  <div className="flex items-start justify-between mb-4">
                                    <div className={`w-12 h-12 ${collection.color} rounded-full flex items-center justify-center`}>
                                      {collection.name.includes('Homes') && <HomeIcon className="w-6 h-6 text-white" />}
                                      {collection.name.includes('Agents') && <UserGroupIcon className="w-6 h-6 text-white" />}
                                      {collection.name.includes('Research') && <ChartBarIcon className="w-6 h-6 text-white" />}
                                      {collection.name.includes('Investment') && <CurrencyDollarIcon className="w-6 h-6 text-white" />}
                                    </div>
                                    <div className="flex space-x-2">
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          // Edit collection
                                        }}
                                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                                      >
                                        <PencilIcon className="w-4 h-4" />
                                      </button>
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          handleCollectionDelete(collection.id)
                                        }}
                                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                      >
                                        <TrashIcon className="w-4 h-4" />
                                      </button>
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <h3 className="font-semibold text-gray-900 mb-2">{collection.name}</h3>
                                    <p className="text-gray-600 text-sm mb-3">{collection.description}</p>
                                    
                                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                                      <span>{collection.items.length} items</span>
                                      <span className={`px-2 py-1 text-xs rounded-full capitalize ${
                                        collection.type === 'personal' ? 'bg-blue-100 text-blue-700' :
                                        collection.type === 'shared' ? 'bg-green-100 text-green-700' :
                                        'bg-purple-100 text-purple-700'
                                      }`}>
                                        {collection.type}
                                      </span>
                                    </div>
                                    
                                    {collection.tags.length > 0 && (
                                      <div className="flex flex-wrap gap-1">
                                        {collection.tags.map((tag, index) => (
                                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                            {tag}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Favorites Tab */}
                      {activeSavedTab === 'favorites' && (
                        <div className="space-y-6">
                          <div className="text-center py-12">
                            <HeartIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Favorites coming soon</h3>
                            <p className="text-gray-600">We're working on a favorites system to help you quickly access your most important saved items.</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="space-y-8">
                  {/* Settings Header */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">Account Settings</h2>
                        <p className="text-gray-600">Manage your profile, preferences, and account security</p>
                      </div>
                      <button
                        onClick={() => setShowSettingsModal(true)}
                        className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                      >
                        Quick Settings
                      </button>
                    </div>

                    {/* Settings Navigation Tabs */}
                    <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl mb-6">
                      {(['profile', 'preferences', 'security', 'integrations'] as const).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveSettingsTab(tab)}
                          className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                            activeSettingsTab === tab
                              ? 'bg-white text-gray-900 shadow-sm'
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                        >
                          {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                      ))}
                    </div>

                    {/* Settings Content */}
                    <div className="min-h-[400px]">
                      {/* Profile Tab */}
                      {activeSettingsTab === 'profile' && (
                        <div className="space-y-6">
                          <div className="flex items-start space-x-6">
                            <div className="relative">
                              <img
                                src={userSettings.profile.avatar}
                                alt="Profile"
                                className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                              />
                              <button
                                onClick={() => handleAvatarChange('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face')}
                                className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                                title="Change Avatar"
                              >
                                <CameraIcon className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="flex-1 space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                  <input
                                    type="text"
                                    value={userSettings.profile.firstName}
                                    onChange={(e) => handleProfileUpdate({ firstName: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                  <input
                                    type="text"
                                    value={userSettings.profile.lastName}
                                    onChange={(e) => handleProfileUpdate({ lastName: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  />
                                </div>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input
                                  type="email"
                                  value={userSettings.profile.email}
                                  onChange={(e) => handleProfileUpdate({ email: e.target.value })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                                <textarea
                                  value={userSettings.profile.bio}
                                  onChange={(e) => handleProfileUpdate({ bio: e.target.value })}
                                  rows={3}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                                  <input
                                    type="text"
                                    value={userSettings.profile.location}
                                    onChange={(e) => handleProfileUpdate({ location: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                                  <select
                                    value={userSettings.profile.language}
                                    onChange={(e) => handleProfileUpdate({ language: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                  >
                                    <option value="English">English</option>
                                    <option value="Spanish">Spanish</option>
                                    <option value="French">French</option>
                                    <option value="German">German</option>
                                    <option value="Chinese">Chinese</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Preferences Tab */}
                      {activeSettingsTab === 'preferences' && (
                        <div className="space-y-8">
                          {/* Notifications */}
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
                            <div className="space-y-4">
                              {Object.entries(userSettings.preferences.notifications).map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between">
                                  <div>
                                    <p className="font-medium text-gray-900 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                                    <p className="text-sm text-gray-600">Receive {key.replace(/([A-Z])/g, ' $1').toLowerCase()} notifications</p>
                                  </div>
                                  <button
                                    onClick={() => handleNotificationToggle(key as keyof UserSettings['preferences']['notifications'])}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                      value ? 'bg-blue-600' : 'bg-gray-200'
                                    }`}
                                  >
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                      value ? 'translate-x-6' : 'translate-x-1'
                                    }`} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Privacy */}
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy</h3>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Profile Visibility</label>
                                <select
                                  value={userSettings.preferences.privacy.profileVisibility}
                                  onChange={(e) => handlePrivacyUpdate('profileVisibility', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                  <option value="public">Public</option>
                                  <option value="private">Private</option>
                                  <option value="friends">Friends Only</option>
                                </select>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                {Object.entries(userSettings.preferences.privacy).filter(([key]) => key !== 'profileVisibility').map(([key, value]) => (
                                  <div key={key} className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-900 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                    <button
                                      onClick={() => handlePrivacyUpdate(key as keyof UserSettings['preferences']['privacy'], !value)}
                                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                        value ? 'bg-blue-600' : 'bg-gray-200'
                                      }`}
                                    >
                                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                        value ? 'translate-x-6' : 'translate-x-1'
                                      }`} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Display */}
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Display</h3>
                            <div className="grid grid-cols-2 gap-6">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                                <select
                                  value={userSettings.preferences.display.theme}
                                  onChange={(e) => handleDisplayUpdate('theme', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                  <option value="light">Light</option>
                                  <option value="dark">Dark</option>
                                  <option value="auto">Auto</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
                                <select
                                  value={userSettings.preferences.display.fontSize}
                                  onChange={(e) => handleDisplayUpdate('fontSize', e.target.value)}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                  <option value="small">Small</option>
                                  <option value="medium">Medium</option>
                                  <option value="large">Large</option>
                                </select>
                              </div>
                            </div>
                            <div className="mt-4 space-y-4">
                              {Object.entries(userSettings.preferences.display).filter(([key]) => !['theme', 'fontSize'].includes(key)).map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between">
                                  <span className="text-sm font-medium text-gray-900 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                  <button
                                    onClick={() => handleDisplayUpdate(key as keyof UserSettings['preferences']['display'], !value)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                      value ? 'bg-blue-600' : 'bg-gray-200'
                                    }`}
                                  >
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                      value ? 'translate-x-6' : 'translate-x-1'
                                    }`} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Search */}
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Search Preferences</h3>
                            <div className="grid grid-cols-2 gap-6">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Default Search Radius (miles)</label>
                                <input
                                  type="number"
                                  min="1"
                                  max="100"
                                  value={userSettings.preferences.search.defaultRadius}
                                  onChange={(e) => handleSearchUpdate('defaultRadius', parseInt(e.target.value))}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                              </div>
                            </div>
                            <div className="mt-4 space-y-4">
                              {Object.entries(userSettings.preferences.search).filter(([key]) => key !== 'defaultRadius').map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between">
                                  <span className="text-sm font-medium text-gray-900 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                  <button
                                    onClick={() => handleSearchUpdate(key as keyof UserSettings['preferences']['search'], !value)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                      value ? 'bg-blue-600' : 'bg-gray-200'
                                    }`}
                                  >
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                      value ? 'translate-x-6' : 'translate-x-1'
                                    }`} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Security Tab */}
                      {activeSettingsTab === 'security' && (
                        <div className="space-y-6">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Settings</h3>
                            <div className="space-y-4">
                              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div>
                                  <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                                  <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                                </div>
                                <button
                                  onClick={() => handleSecurityUpdate('twoFactorEnabled', !userSettings.security.twoFactorEnabled)}
                                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                    userSettings.security.twoFactorEnabled ? 'bg-blue-600' : 'bg-gray-200'
                                  }`}
                                >
                                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                    userSettings.security.twoFactorEnabled ? 'translate-x-6' : 'translate-x-1'
                                  }`} />
                                </button>
                              </div>
                              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div>
                                  <p className="font-medium text-gray-900">Login Notifications</p>
                                  <p className="text-sm text-gray-600">Get notified of new login attempts</p>
                                </div>
                                <button
                                  onClick={() => handleSecurityUpdate('loginNotifications', !userSettings.security.loginNotifications)}
                                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                    userSettings.security.loginNotifications ? 'bg-blue-600' : 'bg-gray-200'
                                  }`}
                                >
                                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                    userSettings.security.loginNotifications ? 'translate-x-6' : 'translate-x-1'
                                  }`} />
                                </button>
                              </div>
                              <div className="p-4 bg-gray-50 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                  <p className="font-medium text-gray-900">Session Timeout</p>
                                  <span className="text-sm text-gray-600">{userSettings.security.sessionTimeout} minutes</span>
                                </div>
                                <input
                                  type="range"
                                  min="15"
                                  max="120"
                                  step="15"
                                  value={userSettings.security.sessionTimeout}
                                  onChange={(e) => handleSecurityUpdate('sessionTimeout', parseInt(e.target.value))}
                                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                                />
                                <div className="flex justify-between text-xs text-gray-500 mt-1">
                                  <span>15 min</span>
                                  <span>120 min</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Password</h3>
                            <div className="p-4 bg-gray-50 rounded-lg">
                              <p className="text-sm text-gray-600 mb-4">Last changed: {userSettings.security.passwordLastChanged}</p>
                              <button
                                onClick={() => setIsChangingPassword(true)}
                                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                              >
                                Change Password
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Integrations Tab */}
                      {activeSettingsTab === 'integrations' && (
                        <div className="space-y-6">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Connected Accounts</h3>
                            <div className="space-y-4">
                              {Object.entries(userSettings.integrations.connectedAccounts).map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                  <div className="flex items-center space-x-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                      key === 'google' ? 'bg-red-500' : 
                                      key === 'facebook' ? 'bg-blue-600' : 
                                      key === 'apple' ? 'bg-black' : 'bg-blue-500'
                                    }`}>
                                      <span className="text-white text-sm font-bold capitalize">{key.charAt(0)}</span>
                                    </div>
                                    <div>
                                      <p className="font-medium text-gray-900 capitalize">{key}</p>
                                      <p className="text-sm text-gray-600">{value ? 'Connected' : 'Not connected'}</p>
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => handleIntegrationToggle('connectedAccounts', key)}
                                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                      value 
                                        ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                                        : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                    }`}
                                  >
                                    {value ? 'Disconnect' : 'Connect'}
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Sharing</h3>
                            <div className="space-y-4">
                              {Object.entries(userSettings.integrations.dataSharing).map(([key, value]) => (
                                <div key={key} className="flex items-center justify-between">
                                  <div>
                                    <p className="font-medium text-gray-900 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                                    <p className="text-sm text-gray-600">Allow {key.replace(/([A-Z])/g, ' $1').toLowerCase()} data sharing</p>
                                  </div>
                                  <button
                                    onClick={() => handleIntegrationToggle('dataSharing', key)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                      value ? 'bg-blue-600' : 'bg-gray-200'
                                    }`}
                                  >
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                      value ? 'translate-x-6' : 'translate-x-1'
                                    }`} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Right Sidebar */}
          <div className="hidden xl:block w-80 fixed right-0 top-20 h-screen overflow-y-auto bg-white border-l border-gray-200 z-10">
            <div className="p-6">
              {/* Ad Placement */}
              <div className="mb-6">
                <AdPlacement 
                  placement={AdPlacementType.HOMEPAGE_SIDEBAR}
                  className="w-full"
                />
              </div>
              
              {/* Trending Topics */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Trending Topics</h3>
                  <button
                    onClick={handleCreateTopic}
                    className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Create Topic"
                  >
                    <PlusIcon className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  {trendingTopics.map((topic) => (
                    <div 
                      key={topic.id} 
                      className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-200 cursor-pointer group"
                      onClick={() => handleTopicClick(topic)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                        <p className="font-medium text-gray-900">{topic.title}</p>
                      {topic.trending && (
                        <FireIcon className="w-5 h-5 text-orange-500" />
                      )}
                          </div>
                          {topic.description && (
                            <p className="text-sm text-gray-600 line-clamp-2">{topic.description}</p>
                          )}
                          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                            <span>{topic.posts} posts</span>
                            {topic.growth && (
                              <span className={`flex items-center space-x-1 ${
                                topic.growth > 0 ? 'text-green-600' : 'text-red-600'
                              }`}>
                                <ArrowTrendingUpIcon className="w-3 h-3" />
                                <span>{topic.growth}%</span>
                              </span>
                            )}
                            <span>{topic.lastActivity}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          {topic.engagement && (
                            <>
                              <span className="flex items-center space-x-1">
                                <EyeIcon className="w-3 h-3" />
                                <span>{topic.engagement.views.toLocaleString()}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <HeartIcon className="w-3 h-3" />
                                <span>{topic.engagement.likes.toLocaleString()}</span>
                              </span>
                            </>
                          )}
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleTopicFollow(topic.id)
                            }}
                            className={`p-1.5 rounded-full transition-colors ${
                              topic.isFollowing 
                                ? 'bg-blue-100 text-blue-600 hover:bg-blue-200' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                            title={topic.isFollowing ? 'Unfollow' : 'Follow'}
                          >
                            {topic.isFollowing ? (
                              <CheckIcon className="w-3 h-3" />
                            ) : (
                              <PlusIcon className="w-3 h-3" />
                            )}
                          </button>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleTopicShare(topic)
                            }}
                            className="p-1.5 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-full transition-colors"
                            title="Share Topic"
                          >
                            <ShareIcon className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggested Agents */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Suggested Agents</h3>
                  <button
                    onClick={() => window.location.href = '/agents'}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium hover:underline"
                  >
                    View All
                  </button>
                </div>
                <div className="space-y-4">
                  {suggestedAgents.map((agent) => (
                    <div 
                      key={agent.id} 
                      className="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-200 cursor-pointer group"
                      onClick={() => handleAgentClick(agent)}
                    >
                      <div className="flex items-start space-x-3 mb-3">
                        <div className="relative">
                          <img
                            src={agent.avatar}
                            alt={agent.name}
                        className="w-12 h-12 rounded-full"
                      />
                          {agent.verified && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
                              <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                      </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <p className="font-medium text-gray-900 truncate">{agent.name}</p>
                            <div className="flex items-center space-x-1">
                              <StarIcon className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-600">{agent.rating}</span>
                              <span className="text-xs text-gray-500">({agent.reviews})</span>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 truncate">{agent.title}</p>
                          <p className="text-xs text-gray-500 truncate">{agent.company}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center space-x-1">
                            <CalendarDaysIcon className="w-3 h-3" />
                            <span>{agent.experience}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <HomeIcon className="w-3 h-3" />
                            <span>{agent.recentSales} sales</span>
                          </span>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          agent.isFollowing 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {agent.isFollowing ? 'Following' : 'Follow'}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span className="flex items-center space-x-1">
                            <ClockIcon className="w-3 h-3" />
                            <span>{agent.lastActive}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <ChatBubbleLeftRightIcon className="w-3 h-3" />
                            <span>{agent.responseTime}</span>
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleAgentFollow(agent.id)
                            }}
                            className={`p-1.5 rounded-full transition-colors ${
                              agent.isFollowing 
                                ? 'bg-blue-100 text-blue-600 hover:bg-blue-200' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                            title={agent.isFollowing ? 'Unfollow' : 'Follow'}
                          >
                            {agent.isFollowing ? (
                              <UserMinusIcon className="w-3 h-3" />
                            ) : (
                              <UserPlusIcon className="w-3 h-3" />
                            )}
                          </button>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleAgentContact(agent)
                            }}
                            className="p-1.5 bg-green-100 text-green-600 hover:bg-green-200 rounded-full transition-colors"
                            title="Contact Agent"
                          >
                            <PhoneIcon className="w-3 h-3" />
                      </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Market Insights */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Insights</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-white">
                    <div className="flex items-center space-x-2 mb-2">
                      <ArrowTrendingUpIcon className="w-5 h-5" />
                      <span className="font-semibold">Market Trend</span>
                    </div>
                    <p className="text-sm opacity-90">Home prices up 5.2% this month</p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl text-white">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrophyIcon className="w-5 h-5" />
                      <span className="font-semibold">Hot Market</span>
                    </div>
                    <p className="text-sm opacity-90">San Francisco leads in activity</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Recording Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Record Video</h3>
              <button
                onClick={() => setShowVideoModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              {!recordedVideo ? (
                <div className="text-center">
                  <div className="w-64 h-48 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                    <VideoCameraIcon className="w-16 h-16 text-gray-400" />
                  </div>
                  <div className="flex justify-center space-x-4">
                    {!isRecording ? (
                      <button
                        onClick={startRecording}
                        className="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors flex items-center space-x-2"
                      >
                        <PlayIcon className="w-5 h-5" />
                        <span>Start Recording</span>
                      </button>
                    ) : (
                      <button
                        onClick={stopRecording}
                        className="bg-gray-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-600 transition-colors flex items-center space-x-2"
                      >
                        <StopIcon className="w-5 h-5" />
                        <span>Stop Recording</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <video
                    ref={videoRef}
                    src={recordedVideo}
                    controls
                    className="w-full rounded-xl mb-4"
                  />
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={() => setRecordedVideo(null)}
                      className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
                    >
                      Record Again
                    </button>
                    <button
                      onClick={postVideo}
                      className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-200"
                    >
                      Post Video
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Photo Sharing Modal */}
      <PhotoSharingModal
        isOpen={showPhotoModal}
        onClose={() => setShowPhotoModal(false)}
        onPostCreated={(post) => {
          // Handle the new photo post
          console.log('New photo post created:', post)
          // You can add logic here to add the post to a feed or update state
        }}
      />

      {/* Story Modal */}
      {showStoryModal && selectedStory && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="relative">
              <img
                src={selectedStory.image}
                alt={selectedStory.title || selectedStory.user.name}
                className="w-full h-96 object-cover"
              />
              <button
                onClick={() => setShowStoryModal(false)}
                className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
              >
                <XMarkIcon className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src={selectedStory.user.avatar}
                  alt={selectedStory.user.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-gray-900">{selectedStory.user.name}</h3>
                    {selectedStory.user.verified && (
                      <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{selectedStory.timestamp}</p>
                </div>
              </div>
              
              {selectedStory.title && (
                <h2 className="text-xl font-bold text-gray-900 mb-2">{selectedStory.title}</h2>
              )}
              
              {selectedStory.description && (
                <p className="text-gray-700 mb-4">{selectedStory.description}</p>
              )}

              {selectedStory.location && (
                <div className="flex items-center space-x-2 mb-4">
                  <MapPinIcon className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">{selectedStory.location}</span>
                </div>
              )}

              {selectedStory.tags && selectedStory.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedStory.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex space-x-6">
                  <button 
                    onClick={() => handleStoryLike(selectedStory.id)}
                    className={`flex items-center space-x-2 transition-colors ${
                      selectedStory.isLiked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
                    }`}
                  >
                    {selectedStory.isLiked ? (
                      <HeartIconSolid className="w-5 h-5" />
                    ) : (
                      <HeartIcon className="w-5 h-5" />
                    )}
                    <span className="text-sm">{selectedStory.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                    <ChatBubbleLeftRightIcon className="w-5 h-5" />
                    <span className="text-sm">{selectedStory.comments}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors">
                    <ShareIcon className="w-5 h-5" />
                    <span className="text-sm">{selectedStory.shares}</span>
                  </button>
                </div>
                <button 
                  onClick={() => handleStorySave(selectedStory.id)}
                  className={`p-2 rounded-full transition-colors ${
                    selectedStory.isSaved ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <BookmarkIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Story Modal */}
      {showCreateStoryModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Create Story</h3>
              <button
                onClick={() => setShowCreateStoryModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  placeholder="Story title (optional)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  placeholder="Tell your story..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="property">Property</option>
                  <option value="market">Market</option>
                  <option value="lifestyle">Lifestyle</option>
                  <option value="tips">Tips</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  placeholder="Where is this story from?"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                <input
                  type="text"
                  placeholder="Enter tags separated by commas"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="pt-4">
                <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-medium py-3 px-4 rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-200">
                  Create Story
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Property Detail Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="relative">
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                className="w-full h-96 object-cover"
              />
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
              >
                <XMarkIcon className="w-6 h-6 text-gray-600" />
              </button>
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl">
                <p className="text-2xl font-bold text-gray-900">${selectedProperty.price.toLocaleString()}</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedProperty.title}</h2>
                  <p className="text-lg text-gray-600 mb-4">{selectedProperty.location}</p>
                </div>
                <button
                  onClick={() => handlePropertySave(selectedProperty.id)}
                  className={`p-3 rounded-full transition-colors ${
                    selectedProperty.isSaved ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <BookmarkIcon className="w-6 h-6" />
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{selectedProperty.beds}</div>
                  <div className="text-sm text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{selectedProperty.baths}</div>
                  <div className="text-sm text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{selectedProperty.sqft.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Square Feet</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 mb-6">
                <img
                  src={selectedProperty.agent.avatar}
                  alt={selectedProperty.agent.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <p className="text-lg font-semibold text-gray-900">{selectedProperty.agent.name}</p>
                    {selectedProperty.agent.verified && (
                      <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-600">Real Estate Agent</p>
                </div>
                <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
                  Contact Agent
                </button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex space-x-6">
                  <button 
                    onClick={() => handlePropertyLike(selectedProperty.id)}
                    className={`flex items-center space-x-2 transition-colors ${
                      selectedProperty.isLiked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
                    }`}
                  >
                    {selectedProperty.isLiked ? (
                      <HeartIconSolid className="w-6 h-6" />
                    ) : (
                      <HeartIcon className="w-6 h-6" />
                    )}
                    <span className="text-lg font-medium">{selectedProperty.likes}</span>
                  </button>
                  <button 
                    onClick={() => handlePropertyComment(selectedProperty.id)}
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <ChatBubbleLeftRightIcon className="w-6 h-6" />
                    <span className="text-lg font-medium">{selectedProperty.comments}</span>
                  </button>
                  <button 
                    onClick={() => handlePropertyShare(selectedProperty.id)}
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <ShareIcon className="w-6 h-6" />
                    <span className="text-lg font-medium">{selectedProperty.shares}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Topic Detail Modal */}
      {showTopicModal && selectedTopic && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl">
                    <HashtagIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedTopic.title}</h2>
                    <div className="flex items-center space-x-2 mt-1">
                      {selectedTopic.category && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full capitalize">
                          {selectedTopic.category}
                        </span>
                      )}
                      {selectedTopic.trending && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full flex items-center space-x-1">
                          <FireIcon className="w-3 h-3" />
                          <span>Trending</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowTopicModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              {selectedTopic.description && (
                <p className="text-gray-700 mb-4">{selectedTopic.description}</p>
              )}

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{selectedTopic.posts.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Total Posts</div>
                </div>
                {selectedTopic.growth && (
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className={`text-2xl font-bold ${
                      selectedTopic.growth > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedTopic.growth > 0 ? '+' : ''}{selectedTopic.growth}%
                    </div>
                    <div className="text-sm text-gray-600">Growth</div>
                  </div>
                )}
              </div>

              {selectedTopic.engagement && (
                <div className="grid grid-cols-4 gap-3 mb-6">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">{selectedTopic.engagement.views.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Views</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">{selectedTopic.engagement.likes.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Likes</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">{selectedTopic.engagement.shares.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Shares</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-900">{selectedTopic.engagement.comments.toLocaleString()}</div>
                    <div className="text-xs text-gray-600">Comments</div>
                  </div>
                </div>
              )}

              {selectedTopic.relatedTopics && selectedTopic.relatedTopics.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Related Topics</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTopic.relatedTopics.map((relatedTopic, index) => (
                      <button
                        key={index}
                        onClick={() => handleTopicSearch(relatedTopic)}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors"
                      >
                        {relatedTopic}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex space-x-4">
                  <button
                    onClick={() => handleTopicFollow(selectedTopic.id)}
                    className={`px-6 py-3 rounded-xl font-semibold transition-colors ${
                      selectedTopic.isFollowing
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {selectedTopic.isFollowing ? 'Following' : 'Follow Topic'}
                  </button>
                  <button
                    onClick={() => handleTopicSearch(selectedTopic.title)}
                    className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
                  >
                    Explore Content
                  </button>
                </div>
                <button
                  onClick={() => handleTopicShare(selectedTopic)}
                  className="p-3 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <ShareIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Topic Modal */}
      {showCreateTopicModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Create Topic</h3>
              <button
                onClick={() => setShowCreateTopicModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Topic Title</label>
                <input
                  type="text"
                  placeholder="#YourTopic"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  placeholder="Describe what this topic is about..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="market">Market</option>
                  <option value="property">Property</option>
                  <option value="lifestyle">Lifestyle</option>
                  <option value="investment">Investment</option>
                  <option value="tips">Tips</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Related Topics</label>
                <input
                  type="text"
                  placeholder="Enter related topics separated by commas"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="pt-4">
                <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium py-3 px-4 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-200">
                  Create Topic
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Agent Detail Modal */}
      {showAgentModal && selectedAgent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src={selectedAgent.avatar}
                      alt={selectedAgent.name}
                      className="w-20 h-20 rounded-full"
                    />
                    {selectedAgent.verified && (
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedAgent.name}</h2>
                    <p className="text-lg text-gray-600 mb-1">{selectedAgent.title}</p>
                    <p className="text-gray-500">{selectedAgent.company}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      <div className="flex items-center space-x-1">
                        <StarIcon className="w-5 h-5 text-yellow-400 fill-current" />
                        <span className="font-semibold text-gray-900">{selectedAgent.rating}</span>
                        <span className="text-gray-600">({selectedAgent.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setShowAgentModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{selectedAgent.experience}</div>
                  <div className="text-sm text-gray-600">Experience</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{selectedAgent.recentSales}</div>
                  <div className="text-sm text-gray-600">Recent Sales</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{selectedAgent.avgDaysOnMarket}</div>
                  <div className="text-sm text-gray-600">Avg Days on Market</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{selectedAgent.responseTime}</div>
                  <div className="text-sm text-gray-600">Response Time</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Specializations</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedAgent.specializations.map((spec, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Service Areas</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedAgent.serviceAreas.map((area, index) => (
                      <span key={index} className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {selectedAgent.achievements.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Achievements</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedAgent.achievements.map((achievement, index) => (
                      <span key={index} className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full flex items-center space-x-1">
                        <TrophyIcon className="w-3 h-3" />
                        <span>{achievement}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex space-x-4">
                  <button
                    onClick={() => handleAgentFollow(selectedAgent.id)}
                    className={`px-6 py-3 rounded-xl font-semibold transition-colors ${
                      selectedAgent.isFollowing
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {selectedAgent.isFollowing ? 'Following' : 'Follow Agent'}
                  </button>
                  <button
                    onClick={() => handleAgentContact(selectedAgent)}
                    className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
                  >
                    Contact Agent
                  </button>
                  <button
                    onClick={() => handleAgentMessage(selectedAgent)}
                    className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Send Message
                  </button>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleAgentCall(selectedAgent)}
                    className="p-3 bg-green-100 text-green-600 hover:bg-green-200 rounded-full transition-colors"
                    title="Call Agent"
                  >
                    <PhoneIcon className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleAgentEmail(selectedAgent)}
                    className="p-3 bg-blue-100 text-blue-600 hover:bg-blue-200 rounded-full transition-colors"
                    title="Email Agent"
                  >
                    <EnvelopeIcon className="w-5 h-5" />
                  </button>
                  {selectedAgent.contactInfo.website && (
                    <button
                      onClick={() => handleAgentWebsite(selectedAgent)}
                      className="p-3 bg-purple-100 text-purple-600 hover:bg-purple-200 rounded-full transition-colors"
                      title="Visit Website"
                    >
                      <GlobeAltIcon className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Agent Contact Modal */}
      {showContactModal && selectedAgent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Contact {selectedAgent.name}</h3>
              <button
                onClick={() => setShowContactModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="text-center">
                <img
                  src={selectedAgent.avatar}
                  alt={selectedAgent.name}
                  className="w-16 h-16 rounded-full mx-auto mb-3"
                />
                <h4 className="font-semibold text-gray-900">{selectedAgent.name}</h4>
                <p className="text-gray-600">{selectedAgent.title}</p>
                <p className="text-sm text-gray-500">{selectedAgent.company}</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <PhoneIcon className="w-5 h-5 text-green-600" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Phone</p>
                    <p className="text-sm text-gray-600">{selectedAgent.contactInfo.phone}</p>
                  </div>
                  <button
                    onClick={() => handleAgentCall(selectedAgent)}
                    className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Call
                  </button>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <EnvelopeIcon className="w-5 h-5 text-blue-600" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Email</p>
                    <p className="text-sm text-gray-600">{selectedAgent.contactInfo.email}</p>
                  </div>
                  <button
                    onClick={() => handleAgentEmail(selectedAgent)}
                    className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Email
                  </button>
                </div>

                {selectedAgent.contactInfo.website && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <GlobeAltIcon className="w-5 h-5 text-purple-600" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Website</p>
                      <p className="text-sm text-gray-600">{selectedAgent.contactInfo.website}</p>
                    </div>
                    <button
                      onClick={() => handleAgentWebsite(selectedAgent)}
                      className="px-4 py-2 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      Visit
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => handleAgentMessage(selectedAgent)}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium py-3 px-4 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-200"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">New Contact Form</h3>
                  {selectedContactCategory && (
                    <p className="text-sm text-gray-600">Category: {selectedContactCategory.name}</p>
                  )}
                </div>
                <button
                  onClick={() => setShowContactForm(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              <form onSubmit={(e) => {
                e.preventDefault()
                handleContactFormSubmit(newContactForm)
              }} className="space-y-6">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                    <select
                      value={newContactForm.type}
                      onChange={(e) => setNewContactForm(prev => ({ ...prev, type: e.target.value as ContactForm['type'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="general">General</option>
                      <option value="property">Property</option>
                      <option value="agent">Agent</option>
                      <option value="support">Support</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select
                      value={newContactForm.priority}
                      onChange={(e) => setNewContactForm(prev => ({ ...prev, priority: e.target.value as ContactForm['priority'] }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    value={newContactForm.subject}
                    onChange={(e) => setNewContactForm(prev => ({ ...prev, subject: e.target.value }))}
                    placeholder="Brief description of your inquiry"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    value={newContactForm.message}
                    onChange={(e) => setNewContactForm(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Please provide detailed information about your inquiry..."
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags (optional)</label>
                  <input
                    type="text"
                    placeholder="Enter tags separated by commas (e.g., property, viewing, urgent)"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    onBlur={(e) => {
                      const tags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                      setNewContactForm(prev => ({ ...prev, tags }))
                    }}
                  />
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowContactForm(false)}
                    className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Submit Form
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Saved Item Modal */}
      {showSavedItemModal && selectedSavedItem && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="relative">
              {selectedSavedItem.image && (
                <img
                  src={selectedSavedItem.image}
                  alt={selectedSavedItem.title}
                  className="w-full h-96 object-cover"
                />
              )}
              <button
                onClick={() => setShowSavedItemModal(false)}
                className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
              >
                <XMarkIcon className="w-6 h-6 text-gray-600" />
              </button>
              <div className="absolute top-4 left-4 flex space-x-2">
                <span className={`px-3 py-1 text-sm rounded-full capitalize ${
                  selectedSavedItem.type === 'property' ? 'bg-blue-100 text-blue-700' :
                  selectedSavedItem.type === 'agent' ? 'bg-green-100 text-green-700' :
                  selectedSavedItem.type === 'story' ? 'bg-purple-100 text-purple-700' :
                  selectedSavedItem.type === 'topic' ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {selectedSavedItem.type}
                </span>
                <span className={`px-3 py-1 text-sm rounded-full capitalize ${
                  selectedSavedItem.priority === 'high' ? 'bg-red-100 text-red-700' :
                  selectedSavedItem.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {selectedSavedItem.priority}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedSavedItem.title}</h2>
                  <p className="text-lg text-gray-600 mb-4">{selectedSavedItem.description}</p>
                  
                  {selectedSavedItem.metadata.price && (
                    <div className="text-2xl font-bold text-blue-600 mb-4">
                      ${selectedSavedItem.metadata.price.toLocaleString()}
                    </div>
                  )}
                  
                  {selectedSavedItem.metadata.location && (
                    <div className="text-lg text-gray-600 mb-4">
                      📍 {selectedSavedItem.metadata.location}
                    </div>
                  )}
                  
                  {selectedSavedItem.metadata.beds && selectedSavedItem.metadata.baths && selectedSavedItem.metadata.sqft && (
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{selectedSavedItem.metadata.beds}</div>
                        <div className="text-sm text-gray-600">Bedrooms</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{selectedSavedItem.metadata.baths}</div>
                        <div className="text-sm text-gray-600">Bathrooms</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">{selectedSavedItem.metadata.sqft?.toLocaleString()}</div>
                        <div className="text-sm text-gray-600">Square Feet</div>
                      </div>
                    </div>
                  )}
                  
                  {selectedSavedItem.metadata.agentName && (
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <UserIcon className="w-6 h-6 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{selectedSavedItem.metadata.agentName}</p>
                        <p className="text-gray-600">{selectedSavedItem.metadata.company}</p>
                        {selectedSavedItem.metadata.rating && (
                          <div className="flex items-center space-x-2 mt-1">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <StarIcon 
                                  key={i} 
                                  className={`w-4 h-4 ${
                                    i < Math.floor(selectedSavedItem.metadata.rating!) 
                                      ? 'text-yellow-400 fill-current' 
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">{selectedSavedItem.metadata.rating}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {selectedSavedItem.tags.length > 0 && (
                    <div className="mb-6">
                      <h3 className="font-semibold text-gray-900 mb-2">Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedSavedItem.tags.map((tag, index) => (
                          <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {selectedSavedItem.notes && (
                    <div className="mb-6">
                      <h3 className="font-semibold text-gray-900 mb-2">Notes</h3>
                      <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{selectedSavedItem.notes}</p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                    <span>Saved {new Date(selectedSavedItem.savedAt).toLocaleDateString()}</span>
                    {selectedSavedItem.shared && (
                      <span className="flex items-center space-x-1 text-blue-600">
                        <ShareIcon className="w-4 h-4" />
                        <span>Shared</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex space-x-4">
                  <button
                    onClick={() => handleSavedItemEdit(selectedSavedItem)}
                    className="px-6 py-3 bg-gray-600 text-white rounded-xl font-semibold hover:bg-gray-700 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleSavedItemDelete(selectedSavedItem.id)}
                    className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors"
                  >
                    Delete
                  </button>
                </div>
                <div className="flex space-x-4">
                  <button
                    onClick={() => handleSavedItemShare(selectedSavedItem.id, !selectedSavedItem.shared)}
                    className={`px-6 py-3 rounded-xl font-semibold transition-colors ${
                      selectedSavedItem.shared 
                        ? 'bg-green-600 text-white hover:bg-green-700' 
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {selectedSavedItem.shared ? 'Unshare' : 'Share'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Collection Modal */}
      {showCollectionModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Create New Collection</h3>
              <button
                onClick={() => setShowCollectionModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.currentTarget)
              handleCollectionCreate({
                name: formData.get('name') as string,
                description: formData.get('description') as string,
                type: formData.get('type') as 'personal' | 'shared' | 'public',
                color: formData.get('color') as string,
                icon: formData.get('icon') as string,
                tags: (formData.get('tags') as string).split(',').map(tag => tag.trim()).filter(tag => tag)
              })
            }} className="space-y-4">
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Collection Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g., Dream Homes, Top Agents"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  placeholder="Describe what this collection is for..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select
                    name="type"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="personal">Personal</option>
                    <option value="shared">Shared</option>
                    <option value="public">Public</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                  <select
                    name="color"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="bg-blue-500">Blue</option>
                    <option value="bg-green-500">Green</option>
                    <option value="bg-purple-500">Purple</option>
                    <option value="bg-orange-500">Orange</option>
                    <option value="bg-pink-500">Pink</option>
                    <option value="bg-red-500">Red</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags (optional)</label>
                <input
                  type="text"
                  name="tags"
                  placeholder="Enter tags separated by commas"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowCollectionModal(false)}
                  className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                >
                  Create Collection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
