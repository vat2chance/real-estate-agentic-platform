'use client'

import { useState, useEffect } from 'react'
import { Navigation } from '../components/layout/Navigation'
import { Button } from '../components/ui/Button'
import { 
  ShoppingBagIcon, 
  PlusIcon, 
  MagnifyingGlassIcon,
  MapPinIcon,
  HeartIcon,
  EyeIcon,
  ChatBubbleLeftRightIcon,
  StarIcon,
  XMarkIcon,
  CheckIcon,
  ExclamationTriangleIcon,
  AdjustmentsHorizontalIcon,
  CurrencyDollarIcon,
  TagIcon,
  TruckIcon,
  HandRaisedIcon,
  BookmarkIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid, StarIcon as StarIconSolid } from '@heroicons/react/24/solid'
import { MarketplaceListing, CreateListingData, MarketplaceFilter } from '../types/marketplace'

export default function MarketplacePage() {
  const [listings, setListings] = useState<MarketplaceListing[]>([])
  const [filteredListings, setFilteredListings] = useState<MarketplaceListing[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [createListingData, setCreateListingData] = useState<CreateListingData>({
    title: '',
    description: '',
    price: 0,
    category: 'furniture',
    condition: 'good',
    location: '',
    images: [],
    negotiable: false,
    deliveryAvailable: false,
    pickupOnly: false,
    tags: []
  })
  const [filters, setFilters] = useState<MarketplaceFilter>({
    category: 'all',
    condition: 'all',
    priceMin: 0,
    priceMax: 10000,
    location: '',
    negotiable: false,
    deliveryAvailable: false,
    sortBy: 'newest'
  })
  const [newTag, setNewTag] = useState('')
  const [loading, setLoading] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  // Mock data for demonstration
  useEffect(() => {
    const mockListings: MarketplaceListing[] = [
      {
        id: '1',
        title: 'Vintage Mid-Century Modern Sofa',
        description: 'Beautiful vintage sofa in excellent condition. Perfect for a modern living room. No pets, no smoking. Pickup only.',
        price: 450,
        category: 'furniture',
        condition: 'good',
        location: 'San Francisco, CA',
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop'
        ],
        seller: {
          id: '1',
          name: 'Sarah Johnson',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
          verified: true,
          rating: 4.8,
          reviewCount: 23,
          joinedDate: '2023-01-15'
        },
        status: 'available',
        createdAt: '2024-02-15',
        updatedAt: '2024-02-15',
        views: 156,
        likes: 12,
        isLiked: false,
        isSaved: false,
        tags: ['vintage', 'mid-century', 'sofa', 'modern'],
        negotiable: true,
        deliveryAvailable: false,
        pickupOnly: true
      },
      {
        id: '2',
        title: 'Smart Home LED Strip Lights (16ft)',
        description: 'Brand new smart LED strip lights with app control, color changing, and voice assistant compatibility. Still in original packaging.',
        price: 35,
        category: 'electronics',
        condition: 'new',
        location: 'Oakland, CA',
        images: [
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
        ],
        seller: {
          id: '2',
          name: 'Mike Chen',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
          verified: true,
          rating: 4.9,
          reviewCount: 45,
          joinedDate: '2022-11-20'
        },
        status: 'available',
        createdAt: '2024-02-14',
        updatedAt: '2024-02-14',
        views: 89,
        likes: 8,
        isLiked: true,
        isSaved: true,
        tags: ['smart-home', 'led', 'lights', 'electronics'],
        negotiable: false,
        deliveryAvailable: true,
        pickupOnly: false
      },
      {
        id: '3',
        title: 'Rustic Wood Coffee Table',
        description: 'Handcrafted wooden coffee table with storage compartments. Perfect for small apartments. Some minor scratches but structurally sound.',
        price: 120,
        category: 'furniture',
        condition: 'fair',
        location: 'Berkeley, CA',
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
        ],
        seller: {
          id: '3',
          name: 'Emily Davis',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
          verified: false,
          rating: 4.2,
          reviewCount: 7,
          joinedDate: '2024-01-10'
        },
        status: 'available',
        createdAt: '2024-02-13',
        updatedAt: '2024-02-13',
        views: 67,
        likes: 5,
        isLiked: false,
        isSaved: false,
        tags: ['wood', 'coffee-table', 'storage', 'rustic'],
        negotiable: true,
        deliveryAvailable: true,
        pickupOnly: false
      },
      {
        id: '4',
        title: 'Designer Throw Pillows (Set of 4)',
        description: 'Beautiful designer throw pillows in various patterns. Perfect for adding color to your living space. All in excellent condition.',
        price: 65,
        category: 'home-decor',
        condition: 'like-new',
        location: 'San Jose, CA',
        images: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'
        ],
        seller: {
          id: '4',
          name: 'David Rodriguez',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
          verified: true,
          rating: 4.7,
          reviewCount: 18,
          joinedDate: '2023-06-05'
        },
        status: 'available',
        createdAt: '2024-02-12',
        updatedAt: '2024-02-12',
        views: 134,
        likes: 15,
        isLiked: false,
        isSaved: true,
        tags: ['pillows', 'decor', 'designer', 'colorful'],
        negotiable: true,
        deliveryAvailable: true,
        pickupOnly: false
      },
      {
        id: '5',
        title: 'KitchenAid Stand Mixer - Red',
        description: 'KitchenAid Artisan stand mixer in red. Used but well-maintained. Includes dough hook, whisk, and paddle attachments. Perfect for baking enthusiasts.',
        price: 280,
        category: 'appliances',
        condition: 'good',
        location: 'Fremont, CA',
        images: [
          'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop'
        ],
        seller: {
          id: '5',
          name: 'Lisa Wang',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
          verified: true,
          rating: 4.9,
          reviewCount: 32,
          joinedDate: '2022-08-12'
        },
        status: 'available',
        createdAt: '2024-02-11',
        updatedAt: '2024-02-11',
        views: 203,
        likes: 22,
        isLiked: true,
        isSaved: false,
        tags: ['kitchenaid', 'mixer', 'baking', 'red'],
        negotiable: true,
        deliveryAvailable: false,
        pickupOnly: true
      }
    ]
    
    setListings(mockListings)
    setFilteredListings(mockListings)
  }, [])

  // Filter and sort listings
  useEffect(() => {
    let filtered = listings

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(listing => 
        listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(listing => listing.category === filters.category)
    }

    // Condition filter
    if (filters.condition !== 'all') {
      filtered = filtered.filter(listing => listing.condition === filters.condition)
    }

    // Price filter
    filtered = filtered.filter(listing => 
      listing.price >= filters.priceMin && listing.price <= filters.priceMax
    )

    // Location filter
    if (filters.location) {
      filtered = filtered.filter(listing => 
        listing.location.toLowerCase().includes(filters.location.toLowerCase())
      )
    }

    // Negotiable filter
    if (filters.negotiable) {
      filtered = filtered.filter(listing => listing.negotiable)
    }

    // Delivery filter
    if (filters.deliveryAvailable) {
      filtered = filtered.filter(listing => listing.deliveryAvailable)
    }

    // Sort
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        default:
          return 0
      }
    })

    setFilteredListings(filtered)
  }, [searchTerm, filters, listings])

  const handleLikeListing = (listingId: string) => {
    setListings(prev => prev.map(listing => 
      listing.id === listingId 
        ? { 
            ...listing, 
            isLiked: !listing.isLiked,
            likes: listing.isLiked ? listing.likes - 1 : listing.likes + 1
          }
        : listing
    ))
  }

  const handleSaveListing = (listingId: string) => {
    setListings(prev => prev.map(listing => 
      listing.id === listingId 
        ? { ...listing, isSaved: !listing.isSaved }
        : listing
    ))
  }

  const handleCreateListing = async () => {
    setLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const newListing: MarketplaceListing = {
      id: Date.now().toString(),
      title: createListingData.title,
      description: createListingData.description,
      price: createListingData.price,
      category: createListingData.category as any,
      condition: createListingData.condition as any,
      location: createListingData.location,
      images: createListingData.images,
      seller: {
        id: 'current-user',
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        verified: true,
        rating: 5.0,
        reviewCount: 0,
        joinedDate: '2024-01-01'
      },
      status: 'available',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      views: 0,
      likes: 0,
      isLiked: false,
      isSaved: false,
      tags: createListingData.tags,
      negotiable: createListingData.negotiable,
      deliveryAvailable: createListingData.deliveryAvailable,
      pickupOnly: createListingData.pickupOnly
    }

    setListings(prev => [newListing, ...prev])
    setShowCreateModal(false)
    setCreateListingData({
      title: '',
      description: '',
      price: 0,
      category: 'furniture',
      condition: 'good',
      location: '',
      images: [],
      negotiable: false,
      deliveryAvailable: false,
      pickupOnly: false,
      tags: []
    })
    setLoading(false)
  }

  const addTag = () => {
    if (newTag.trim() && !createListingData.tags.includes(newTag.trim())) {
      setCreateListingData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }))
      setNewTag('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setCreateListingData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'furniture', label: 'Furniture' },
    { value: 'home-decor', label: 'Home Decor' },
    { value: 'appliances', label: 'Appliances' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'books', label: 'Books' },
    { value: 'sports', label: 'Sports' },
    { value: 'toys', label: 'Toys' },
    { value: 'automotive', label: 'Automotive' },
    { value: 'other', label: 'Other' }
  ]

  const conditions = [
    { value: 'all', label: 'All Conditions' },
    { value: 'new', label: 'New' },
    { value: 'like-new', label: 'Like New' },
    { value: 'good', label: 'Good' },
    { value: 'fair', label: 'Fair' },
    { value: 'poor', label: 'Poor' }
  ]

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
      
      {/* Hero Section */}
      <div className="pt-20 pb-12 bg-gradient-to-br from-green-600 via-blue-600 to-purple-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
                <ShoppingBagIcon className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Marketplace
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Buy and sell furniture, home decor, and more from your neighbors. Find great deals and declutter your space.
            </p>
            <Button 
              onClick={() => setShowCreateModal(true)}
              size="lg"
              className="bg-white text-green-600 hover:bg-gray-100"
            >
              <PlusIcon className="w-5 h-5 mr-2" />
              Sell Something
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
                  placeholder="Search for items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filter Button */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2"
            >
              <AdjustmentsHorizontalIcon className="w-5 h-5" />
              <span>Filters</span>
            </Button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={filters.category}
                    onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Condition */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Condition
                  </label>
                  <select
                    value={filters.condition}
                    onChange={(e) => setFilters(prev => ({ ...prev, condition: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {conditions.map(condition => (
                      <option key={condition.value} value={condition.value}>
                        {condition.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.priceMin}
                      onChange={(e) => setFilters(prev => ({ ...prev, priceMin: parseInt(e.target.value) || 0 }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.priceMax}
                      onChange={(e) => setFilters(prev => ({ ...prev, priceMax: parseInt(e.target.value) || 10000 }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sort By
                  </label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Additional Filters */}
              <div className="mt-4 flex flex-wrap gap-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.negotiable}
                    onChange={(e) => setFilters(prev => ({ ...prev, negotiable: e.target.checked }))}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">Negotiable Price</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.deliveryAvailable}
                    onChange={(e) => setFilters(prev => ({ ...prev, deliveryAvailable: e.target.checked }))}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">Delivery Available</span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredListings.map((listing) => (
            <div key={listing.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {/* Image */}
              <div className="relative">
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  className="w-full h-48 object-cover cursor-pointer"
                  onClick={() => setSelectedImage(listing.images[0])}
                />
                <div className="absolute top-3 right-3 flex space-x-2">
                  <button
                    onClick={() => handleLikeListing(listing.id)}
                    className="p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                  >
                    {listing.isLiked ? (
                      <HeartIconSolid className="w-5 h-5 text-red-500" />
                    ) : (
                      <HeartIcon className="w-5 h-5 text-gray-600" />
                    )}
                  </button>
                  <button
                    onClick={() => handleSaveListing(listing.id)}
                    className="p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                  >
                    <BookmarkIcon className={`w-5 h-5 ${listing.isSaved ? 'text-blue-500 fill-current' : 'text-gray-600'}`} />
                  </button>
                </div>
                {listing.status === 'sold' && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">
                      SOLD
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 flex-1">
                    {listing.title}
                  </h3>
                  <span className="text-lg font-bold text-green-600 ml-2">
                    {formatPrice(listing.price)}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {listing.description}
                </p>

                {/* Location and Views */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <div className="flex items-center">
                    <MapPinIcon className="w-4 h-4 mr-1" />
                    {listing.location}
                  </div>
                  <div className="flex items-center">
                    <EyeIcon className="w-4 h-4 mr-1" />
                    {listing.views}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {listing.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                  {listing.tags.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{listing.tags.length - 2}
                    </span>
                  )}
                </div>

                {/* Seller Info */}
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={listing.seller.avatar}
                    alt={listing.seller.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-1">
                      <p className="text-sm font-medium text-gray-900">{listing.seller.name}</p>
                      {listing.seller.verified && (
                        <CheckIcon className="w-4 h-4 text-blue-500" />
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      <StarIconSolid className="w-4 h-4 text-yellow-400" />
                      <span className="text-xs text-gray-500">
                        {listing.seller.rating} ({listing.seller.reviewCount})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <ChatBubbleLeftRightIcon className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                  {listing.negotiable && (
                    <Button size="sm" className="flex-1">
                      Make Offer
                    </Button>
                  )}
                </div>

                {/* Additional Info */}
                <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-3">
                    {listing.deliveryAvailable && (
                      <div className="flex items-center">
                        <TruckIcon className="w-3 h-3 mr-1" />
                        Delivery
                      </div>
                    )}
                    {listing.pickupOnly && (
                      <div className="flex items-center">
                        <HandRaisedIcon className="w-3 h-3 mr-1" />
                        Pickup Only
                      </div>
                    )}
                  </div>
                  <span>{listing.createdAt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredListings.length === 0 && (
          <div className="text-center py-12">
            <ShoppingBagIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filters to find what you're looking for.</p>
            <Button onClick={() => setShowCreateModal(true)}>
              <PlusIcon className="w-5 h-5 mr-2" />
              Sell Something
            </Button>
          </div>
        )}
      </div>

      {/* Create Listing Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Sell an Item</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <XMarkIcon className="w-6 h-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Item Title *
                </label>
                <input
                  type="text"
                  value={createListingData.title}
                  onChange={(e) => setCreateListingData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="What are you selling?"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={createListingData.description}
                  onChange={(e) => setCreateListingData(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Describe your item in detail"
                />
              </div>

              {/* Price and Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price *
                  </label>
                  <div className="relative">
                    <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={createListingData.price}
                      onChange={(e) => setCreateListingData(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={createListingData.category}
                    onChange={(e) => setCreateListingData(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {categories.slice(1).map(category => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Condition and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Condition *
                  </label>
                  <select
                    value={createListingData.condition}
                    onChange={(e) => setCreateListingData(prev => ({ ...prev, condition: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    {conditions.slice(1).map(condition => (
                      <option key={condition.value} value={condition.value}>
                        {condition.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={createListingData.location}
                    onChange={(e) => setCreateListingData(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="City, State"
                  />
                </div>
              </div>

              {/* Options */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Options
                </label>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={createListingData.negotiable}
                      onChange={(e) => setCreateListingData(prev => ({ ...prev, negotiable: e.target.checked }))}
                      className="mr-3"
                    />
                    <span className="text-gray-700">Price is negotiable</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={createListingData.deliveryAvailable}
                      onChange={(e) => setCreateListingData(prev => ({ ...prev, deliveryAvailable: e.target.checked }))}
                      className="mr-3"
                    />
                    <span className="text-gray-700">Delivery available</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={createListingData.pickupOnly}
                      onChange={(e) => setCreateListingData(prev => ({ ...prev, pickupOnly: e.target.checked }))}
                      className="mr-3"
                    />
                    <span className="text-gray-700">Pickup only</span>
                  </label>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {createListingData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center space-x-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
                    >
                      <span>#{tag}</span>
                      <button
                        onClick={() => removeTag(tag)}
                        className="ml-1 hover:text-green-900"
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
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                onClick={handleCreateListing}
                disabled={loading || !createListingData.title || !createListingData.description || !createListingData.location || createListingData.price <= 0}
              >
                {loading ? 'Creating...' : 'Create Listing'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="relative max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="Listing"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
            >
              <XMarkIcon className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
