'use client'

import { useState } from 'react'
import { 
  DocumentTextIcon, 
  HomeIcon, 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon,
  EyeIcon,
  EyeSlashIcon,
  StarIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  CheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'

interface ContactInfo {
  phone: string
  email: string
  address: string
  officeHours: string
  socialMedia: {
    facebook?: string
    twitter?: string
    instagram?: string
    linkedin?: string
  }
}

interface Property {
  id: string
  title: string
  price: number
  location: string
  bedrooms: number
  bathrooms: number
  sqft: number
  image: string
  isVisible: boolean
  isFeatured: boolean
  status: 'for-sale' | 'sold' | 'pending' | 'off-market'
  description: string
  agent: string
  mlsNumber: string
}

export function ContentManagement() {
  const [activeTab, setActiveTab] = useState('contact')
  const [isEditing, setIsEditing] = useState(false)
  const [showAddProperty, setShowAddProperty] = useState(false)

  // Contact Information State
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    phone: '+1 (555) 123-4567',
    email: 'info@reelestate.com',
    address: '123 Real Estate Blvd, Suite 100, New York, NY 10001',
    officeHours: 'Monday - Friday: 9:00 AM - 6:00 PM\nSaturday: 10:00 AM - 4:00 PM\nSunday: Closed',
    socialMedia: {
      facebook: 'https://facebook.com/reelestate',
      twitter: 'https://twitter.com/reelestate',
      instagram: 'https://instagram.com/reelestate',
      linkedin: 'https://linkedin.com/company/reelestate'
    }
  })

  // Properties State
  const [properties, setProperties] = useState<Property[]>([
    {
      id: '1',
      title: 'Modern Downtown Condo',
      price: 750000,
      location: 'Downtown, New York',
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1200,
      image: '/api/placeholder/400/300',
      isVisible: true,
      isFeatured: true,
      status: 'for-sale',
      description: 'Beautiful modern condo with city views',
      agent: 'Sarah Johnson',
      mlsNumber: 'NY123456'
    },
    {
      id: '2',
      title: 'Suburban Family Home',
      price: 450000,
      location: 'Westchester, NY',
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2500,
      image: '/api/placeholder/400/300',
      isVisible: true,
      isFeatured: false,
      status: 'for-sale',
      description: 'Perfect family home with large backyard',
      agent: 'Michael Chen',
      mlsNumber: 'NY123457'
    },
    {
      id: '3',
      title: 'Luxury Penthouse',
      price: 2500000,
      location: 'Manhattan, NY',
      bedrooms: 3,
      bathrooms: 3,
      sqft: 3000,
      image: '/api/placeholder/400/300',
      isVisible: false,
      isFeatured: true,
      status: 'off-market',
      description: 'Exclusive penthouse with panoramic views',
      agent: 'Emily Rodriguez',
      mlsNumber: 'NY123458'
    },
    {
      id: '4',
      title: 'Cozy Starter Home',
      price: 320000,
      location: 'Brooklyn, NY',
      bedrooms: 2,
      bathrooms: 1,
      sqft: 900,
      image: '/api/placeholder/400/300',
      isVisible: true,
      isFeatured: false,
      status: 'sold',
      description: 'Charming starter home in great neighborhood',
      agent: 'David Kim',
      mlsNumber: 'NY123459'
    }
  ])

  const [newProperty, setNewProperty] = useState<Partial<Property>>({
    title: '',
    price: 0,
    location: '',
    bedrooms: 0,
    bathrooms: 0,
    sqft: 0,
    description: '',
    agent: '',
    mlsNumber: '',
    status: 'for-sale',
    isVisible: true,
    isFeatured: false
  })

  const handleContactUpdate = (field: keyof ContactInfo, value: string) => {
    setContactInfo(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSocialMediaUpdate = (platform: string, value: string) => {
    setContactInfo(prev => ({
      ...prev,
      socialMedia: {
        ...prev.socialMedia,
        [platform]: value
      }
    }))
  }

  const togglePropertyVisibility = (propertyId: string) => {
    setProperties(prev => prev.map(prop => 
      prop.id === propertyId 
        ? { ...prop, isVisible: !prop.isVisible }
        : prop
    ))
  }

  const togglePropertyFeatured = (propertyId: string) => {
    setProperties(prev => prev.map(prop => 
      prop.id === propertyId 
        ? { ...prop, isFeatured: !prop.isFeatured }
        : prop
    ))
  }

  const updatePropertyStatus = (propertyId: string, status: Property['status']) => {
    setProperties(prev => prev.map(prop => 
      prop.id === propertyId 
        ? { ...prop, status }
        : prop
    ))
  }

  const addProperty = () => {
    if (newProperty.title && newProperty.price && newProperty.location) {
      const property: Property = {
        id: Date.now().toString(),
        title: newProperty.title!,
        price: newProperty.price!,
        location: newProperty.location!,
        bedrooms: newProperty.bedrooms!,
        bathrooms: newProperty.bathrooms!,
        sqft: newProperty.sqft!,
        image: '/api/placeholder/400/300',
        description: newProperty.description!,
        agent: newProperty.agent!,
        mlsNumber: newProperty.mlsNumber!,
        status: newProperty.status!,
        isVisible: newProperty.isVisible!,
        isFeatured: newProperty.isFeatured!
      }
      setProperties(prev => [...prev, property])
      setNewProperty({
        title: '',
        price: 0,
        location: '',
        bedrooms: 0,
        bathrooms: 0,
        sqft: 0,
        description: '',
        agent: '',
        mlsNumber: '',
        status: 'for-sale',
        isVisible: true,
        isFeatured: false
      })
      setShowAddProperty(false)
    }
  }

  const deleteProperty = (propertyId: string) => {
    setProperties(prev => prev.filter(prop => prop.id !== propertyId))
  }

  const getStatusColor = (status: Property['status']) => {
    switch (status) {
      case 'for-sale': return 'text-green-600 bg-green-100'
      case 'sold': return 'text-blue-600 bg-blue-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'off-market': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const visibleProperties = properties.filter(prop => prop.isVisible)
  const featuredProperties = properties.filter(prop => prop.isFeatured)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Content Management</h2>
            <p className="text-gray-600">Manage contact information and property visibility</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                isEditing 
                  ? 'bg-green-600 text-white hover:bg-green-700' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isEditing ? (
                <>
                  <CheckIcon className="w-4 h-4 inline mr-2" />
                  Save Changes
                </>
              ) : (
                <>
                  <PencilIcon className="w-4 h-4 inline mr-2" />
                  Edit Content
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'contact', name: 'Contact Information', icon: PhoneIcon },
              { id: 'properties', name: 'Property Management', icon: HomeIcon },
              { id: 'featured', name: 'Featured Properties', icon: StarIcon },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Contact Information Tab */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">Contact Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="flex items-center space-x-3">
                    <PhoneIcon className="h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      value={contactInfo.phone}
                      onChange={(e) => handleContactUpdate('phone', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="flex items-center space-x-3">
                    <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      value={contactInfo.email}
                      onChange={(e) => handleContactUpdate('email', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Office Address
                  </label>
                  <div className="flex items-start space-x-3">
                    <MapPinIcon className="h-5 w-5 text-gray-400 mt-2" />
                    <textarea
                      value={contactInfo.address}
                      onChange={(e) => handleContactUpdate('address', e.target.value)}
                      disabled={!isEditing}
                      rows={3}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Office Hours
                  </label>
                  <textarea
                    value={contactInfo.officeHours}
                    onChange={(e) => handleContactUpdate('officeHours', e.target.value)}
                    disabled={!isEditing}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                  />
                </div>
              </div>

              <div>
                <h4 className="text-md font-medium text-gray-900 mb-4">Social Media Links</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(contactInfo.socialMedia).map(([platform, url]) => (
                    <div key={platform}>
                      <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                        {platform}
                      </label>
                      <input
                        type="url"
                        value={url || ''}
                        onChange={(e) => handleSocialMediaUpdate(platform, e.target.value)}
                        disabled={!isEditing}
                        placeholder={`https://${platform}.com/username`}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Property Management Tab */}
          {activeTab === 'properties' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">Property Management</h3>
                <button
                  onClick={() => setShowAddProperty(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <PlusIcon className="w-4 h-4 inline mr-2" />
                  Add Property
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Quick Stats</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Total Properties:</span>
                        <span className="ml-2 font-medium">{properties.length}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Visible:</span>
                        <span className="ml-2 font-medium text-green-600">{visibleProperties.length}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Featured:</span>
                        <span className="ml-2 font-medium text-blue-600">{featuredProperties.length}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">For Sale:</span>
                        <span className="ml-2 font-medium text-orange-600">
                          {properties.filter(p => p.status === 'for-sale').length}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {properties.map((property) => (
                      <div key={property.id} className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h4 className="font-medium text-gray-900">{property.title}</h4>
                              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(property.status)}`}>
                                {property.status.replace('-', ' ').toUpperCase()}
                              </span>
                              {property.isFeatured && (
                                <StarIcon className="w-4 h-4 text-yellow-500" />
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mb-2">{property.location}</p>
                            <p className="text-lg font-semibold text-gray-900">${property.price.toLocaleString()}</p>
                            <p className="text-sm text-gray-500">{property.bedrooms} bed • {property.bathrooms} bath • {property.sqft} sqft</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => togglePropertyVisibility(property.id)}
                              className={`p-2 rounded-lg transition-colors ${
                                property.isVisible 
                                  ? 'text-green-600 bg-green-100 hover:bg-green-200' 
                                  : 'text-gray-400 bg-gray-100 hover:bg-gray-200'
                              }`}
                              title={property.isVisible ? 'Hide from users' : 'Show to users'}
                            >
                              {property.isVisible ? <EyeIcon className="w-4 h-4" /> : <EyeSlashIcon className="w-4 h-4" />}
                            </button>
                            <button
                              onClick={() => togglePropertyFeatured(property.id)}
                              className={`p-2 rounded-lg transition-colors ${
                                property.isFeatured 
                                  ? 'text-yellow-600 bg-yellow-100 hover:bg-yellow-200' 
                                  : 'text-gray-400 bg-gray-100 hover:bg-gray-200'
                              }`}
                              title={property.isFeatured ? 'Remove from featured' : 'Add to featured'}
                            >
                              <StarIcon className="w-4 h-4" />
                            </button>
                            <select
                              value={property.status}
                              onChange={(e) => updatePropertyStatus(property.id, e.target.value as Property['status'])}
                              className="text-xs px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                            >
                              <option value="for-sale">For Sale</option>
                              <option value="pending">Pending</option>
                              <option value="sold">Sold</option>
                              <option value="off-market">Off Market</option>
                            </select>
                            <button
                              onClick={() => deleteProperty(property.id)}
                              className="p-2 text-red-600 bg-red-100 rounded-lg hover:bg-red-200 transition-colors"
                              title="Delete property"
                            >
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-medium text-blue-900 mb-2">Visibility Controls</h4>
                    <p className="text-sm text-blue-700">
                      Use the eye icon to show/hide properties from users. Featured properties appear prominently on the homepage.
                    </p>
                  </div>

                  <div className="bg-green-50 rounded-lg p-4">
                    <h4 className="font-medium text-green-900 mb-2">Status Management</h4>
                    <p className="text-sm text-green-700">
                      Update property status to reflect current availability. This affects how properties are displayed to users.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Featured Properties Tab */}
          {activeTab === 'featured' && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">Featured Properties</h3>
              <p className="text-gray-600">These properties appear prominently on the homepage and in featured sections.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProperties.map((property) => (
                  <div key={property.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div className="h-48 bg-gray-200 flex items-center justify-center">
                      <HomeIcon className="w-12 h-12 text-gray-400" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-medium text-gray-900 mb-1">{property.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{property.location}</p>
                      <p className="text-lg font-semibold text-gray-900 mb-2">${property.price.toLocaleString()}</p>
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(property.status)}`}>
                          {property.status.replace('-', ' ').toUpperCase()}
                        </span>
                        <button
                          onClick={() => togglePropertyFeatured(property.id)}
                          className="text-yellow-600 hover:text-yellow-700"
                        >
                          <StarIcon className="w-5 h-5 fill-current" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {featuredProperties.length === 0 && (
                <div className="text-center py-12">
                  <StarIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Featured Properties</h3>
                  <p className="text-gray-600">Add properties to the featured list to highlight them on the homepage.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Add Property Modal */}
      {showAddProperty && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Add New Property</h3>
                <button
                  onClick={() => setShowAddProperty(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    value={newProperty.title || ''}
                    onChange={(e) => setNewProperty(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Property title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                  <input
                    type="number"
                    value={newProperty.price || ''}
                    onChange={(e) => setNewProperty(prev => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Property price"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={newProperty.location || ''}
                    onChange={(e) => setNewProperty(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Property location"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">MLS Number</label>
                  <input
                    type="text"
                    value={newProperty.mlsNumber || ''}
                    onChange={(e) => setNewProperty(prev => ({ ...prev, mlsNumber: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="MLS number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
                  <input
                    type="number"
                    value={newProperty.bedrooms || ''}
                    onChange={(e) => setNewProperty(prev => ({ ...prev, bedrooms: parseInt(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Number of bedrooms"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
                  <input
                    type="number"
                    value={newProperty.bathrooms || ''}
                    onChange={(e) => setNewProperty(prev => ({ ...prev, bathrooms: parseInt(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Number of bathrooms"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Square Feet</label>
                  <input
                    type="number"
                    value={newProperty.sqft || ''}
                    onChange={(e) => setNewProperty(prev => ({ ...prev, sqft: parseInt(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Square footage"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Agent</label>
                  <input
                    type="text"
                    value={newProperty.agent || ''}
                    onChange={(e) => setNewProperty(prev => ({ ...prev, agent: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Agent name"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={newProperty.description || ''}
                    onChange={(e) => setNewProperty(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Property description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={newProperty.status || 'for-sale'}
                    onChange={(e) => setNewProperty(prev => ({ ...prev, status: e.target.value as Property['status'] }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="for-sale">For Sale</option>
                    <option value="pending">Pending</option>
                    <option value="sold">Sold</option>
                    <option value="off-market">Off Market</option>
                  </select>
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={newProperty.isVisible || false}
                      onChange={(e) => setNewProperty(prev => ({ ...prev, isVisible: e.target.checked }))}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Visible to users</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={newProperty.isFeatured || false}
                      onChange={(e) => setNewProperty(prev => ({ ...prev, isFeatured: e.target.checked }))}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Featured property</span>
                  </label>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowAddProperty(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={addProperty}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  Add Property
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
