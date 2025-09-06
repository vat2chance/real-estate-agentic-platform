'use client'

import { useState } from 'react'
import { useAuth } from '../auth/AuthProvider'
import {
  ChevronLeftIcon, ChevronRightIcon, CheckIcon,
  HomeIcon, BuildingOffice2Icon, MapPinIcon, CurrencyDollarIcon,
  CalendarDaysIcon, UserGroupIcon, StarIcon, PhoneIcon,
  EnvelopeIcon, GlobeAltIcon, AcademicCapIcon, BriefcaseIcon
} from '@heroicons/react/24/outline'

interface QuestionnaireData {
  // Basic Info
  firstName: string
  lastName: string
  phone: string
  dateOfBirth: string
  avatar?: string
  
  // Location
  city: string
  state: string
  zipCode: string
  preferredAreas: string[]
  
  // Client Specific
  budgetRange: {
    min: number
    max: number
  }
  propertyTypes: string[]
  bedrooms: number
  bathrooms: number
  squareFootage: number
  timeline: string
  financing: string
  mustHaves: string[]
  dealBreakers: string[]
  
  // Realtor Specific
  licenseNumber: string
  brokerage: string
  yearsOfExperience: number
  specializations: string[]
  languages: string[]
  certifications: string[]
  averagePriceRange: {
    min: number
    max: number
  }
  serviceAreas: string[]
  
  // General
  communicationPreference: string
  availability: string[]
  additionalInfo: string
}

interface ProfileQuestionnaireProps {
  userType: 'client' | 'realtor'
  onComplete: (data: QuestionnaireData) => void
  onSkip: () => void
}

export default function ProfileQuestionnaire({ userType, onComplete, onSkip }: ProfileQuestionnaireProps) {
  const { user, updateProfile } = useAuth()
  const [currentStep, setCurrentStep] = useState(1)
  const [data, setData] = useState<QuestionnaireData>({
    firstName: '',
    lastName: '',
    phone: '',
    dateOfBirth: '',
    city: '',
    state: '',
    zipCode: '',
    preferredAreas: [],
    budgetRange: { min: 0, max: 0 },
    propertyTypes: [],
    bedrooms: 0,
    bathrooms: 0,
    squareFootage: 0,
    timeline: '',
    financing: '',
    mustHaves: [],
    dealBreakers: [],
    licenseNumber: '',
    brokerage: '',
    yearsOfExperience: 0,
    specializations: [],
    languages: [],
    certifications: [],
    averagePriceRange: { min: 0, max: 0 },
    serviceAreas: [],
    communicationPreference: '',
    availability: [],
    additionalInfo: ''
  })

  const totalSteps = userType === 'client' ? 5 : 6

  const updateData = (updates: Partial<QuestionnaireData>) => {
    setData(prev => ({ ...prev, ...updates }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = async () => {
    try {
      await updateProfile({
        profileComplete: true,
        // Add questionnaire data to user profile
      })
      onComplete(data)
    } catch (error) {
      console.error('Failed to update profile:', error)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <BasicInfoStep data={data} updateData={updateData} />
      case 2:
        return <LocationStep data={data} updateData={updateData} />
      case 3:
        return userType === 'client' 
          ? <ClientPreferencesStep data={data} updateData={updateData} />
          : <RealtorCredentialsStep data={data} updateData={updateData} />
      case 4:
        return userType === 'client'
          ? <PropertyRequirementsStep data={data} updateData={updateData} />
          : <RealtorExperienceStep data={data} updateData={updateData} />
      case 5:
        return userType === 'client'
          ? <TimelineStep data={data} updateData={updateData} />
          : <RealtorServicesStep data={data} updateData={updateData} />
      case 6:
        return userType === 'realtor' ? <RealtorServicesStep data={data} updateData={updateData} /> : null
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Complete Your Profile
          </h1>
          <p className="text-gray-600">
            Help us personalize your experience by answering a few questions
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-gray-600">{Math.round((currentStep / totalSteps) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          {renderStep()}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center space-x-2 px-6 py-3 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeftIcon className="w-5 h-5" />
            <span>Previous</span>
          </button>

          <div className="flex space-x-4">
            <button
              onClick={onSkip}
              className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Skip for now
            </button>
            
            {currentStep === totalSteps ? (
              <button
                onClick={handleComplete}
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-200 flex items-center space-x-2"
              >
                <CheckIcon className="w-5 h-5" />
                <span>Complete Profile</span>
              </button>
            ) : (
              <button
                onClick={nextStep}
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-200 flex items-center space-x-2"
              >
                <span>Next</span>
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Step Components
function BasicInfoStep({ data, updateData }: { data: QuestionnaireData; updateData: (updates: Partial<QuestionnaireData>) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <UserGroupIcon className="w-12 h-12 text-pink-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Basic Information</h2>
        <p className="text-gray-600">Tell us about yourself</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
          <input
            type="text"
            value={data.firstName}
            onChange={(e) => updateData({ firstName: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            placeholder="Enter your first name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
          <input
            type="text"
            value={data.lastName}
            onChange={(e) => updateData({ lastName: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            placeholder="Enter your last name"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
        <input
          type="tel"
          value={data.phone}
          onChange={(e) => updateData({ phone: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          placeholder="(555) 123-4567"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
        <input
          type="date"
          value={data.dateOfBirth}
          onChange={(e) => updateData({ dateOfBirth: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
        />
      </div>
    </div>
  )
}

function LocationStep({ data, updateData }: { data: QuestionnaireData; updateData: (updates: Partial<QuestionnaireData>) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <MapPinIcon className="w-12 h-12 text-pink-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Location</h2>
        <p className="text-gray-600">Where are you located?</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
          <input
            type="text"
            value={data.city}
            onChange={(e) => updateData({ city: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            placeholder="Enter city"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
          <input
            type="text"
            value={data.state}
            onChange={(e) => updateData({ state: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            placeholder="Enter state"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
          <input
            type="text"
            value={data.zipCode}
            onChange={(e) => updateData({ zipCode: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            placeholder="Enter ZIP code"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Areas (Optional)</label>
        <textarea
          value={data.preferredAreas.join(', ')}
          onChange={(e) => updateData({ preferredAreas: e.target.value.split(',').map(s => s.trim()) })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          rows={3}
          placeholder="Enter preferred neighborhoods or areas, separated by commas"
        />
      </div>
    </div>
  )
}

function ClientPreferencesStep({ data, updateData }: { data: QuestionnaireData; updateData: (updates: Partial<QuestionnaireData>) => void }) {
  const propertyTypes = ['Single Family', 'Condo', 'Townhouse', 'Apartment', 'Multi-Family', 'Land']
  
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <HomeIcon className="w-12 h-12 text-pink-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Property Preferences</h2>
        <p className="text-gray-600">What type of property are you looking for?</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            value={data.budgetRange.min || ''}
            onChange={(e) => updateData({ budgetRange: { ...data.budgetRange, min: parseInt(e.target.value) || 0 } })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            placeholder="Minimum price"
          />
          <input
            type="number"
            value={data.budgetRange.max || ''}
            onChange={(e) => updateData({ budgetRange: { ...data.budgetRange, max: parseInt(e.target.value) || 0 } })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            placeholder="Maximum price"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Property Types</label>
        <div className="grid grid-cols-2 gap-3">
          {propertyTypes.map(type => (
            <label key={type} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={data.propertyTypes.includes(type)}
                onChange={(e) => {
                  if (e.target.checked) {
                    updateData({ propertyTypes: [...data.propertyTypes, type] })
                  } else {
                    updateData({ propertyTypes: data.propertyTypes.filter(t => t !== type) })
                  }
                }}
                className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
              />
              <span className="text-sm text-gray-700">{type}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

function PropertyRequirementsStep({ data, updateData }: { data: QuestionnaireData; updateData: (updates: Partial<QuestionnaireData>) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <BuildingOffice2Icon className="w-12 h-12 text-pink-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Property Requirements</h2>
        <p className="text-gray-600">What are your must-haves?</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
          <select
            value={data.bedrooms}
            onChange={(e) => updateData({ bedrooms: parseInt(e.target.value) })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          >
            <option value={0}>Any</option>
            <option value={1}>1+</option>
            <option value={2}>2+</option>
            <option value={3}>3+</option>
            <option value={4}>4+</option>
            <option value={5}>5+</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms</label>
          <select
            value={data.bathrooms}
            onChange={(e) => updateData({ bathrooms: parseFloat(e.target.value) })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          >
            <option value={0}>Any</option>
            <option value={1}>1+</option>
            <option value={1.5}>1.5+</option>
            <option value={2}>2+</option>
            <option value={2.5}>2.5+</option>
            <option value={3}>3+</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Min Sq Ft</label>
          <input
            type="number"
            value={data.squareFootage || ''}
            onChange={(e) => updateData({ squareFootage: parseInt(e.target.value) || 0 })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            placeholder="Minimum square feet"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Must-Haves</label>
        <textarea
          value={data.mustHaves.join(', ')}
          onChange={(e) => updateData({ mustHaves: e.target.value.split(',').map(s => s.trim()) })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          rows={3}
          placeholder="e.g., Garage, Pool, Fireplace, etc."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Deal-Breakers</label>
        <textarea
          value={data.dealBreakers.join(', ')}
          onChange={(e) => updateData({ dealBreakers: e.target.value.split(',').map(s => s.trim()) })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          rows={3}
          placeholder="e.g., No parking, High HOA fees, etc."
        />
      </div>
    </div>
  )
}

function TimelineStep({ data, updateData }: { data: QuestionnaireData; updateData: (updates: Partial<QuestionnaireData>) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <CalendarDaysIcon className="w-12 h-12 text-pink-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Timeline & Financing</h2>
        <p className="text-gray-600">When do you want to move?</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Timeline</label>
        <select
          value={data.timeline}
          onChange={(e) => updateData({ timeline: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
        >
          <option value="">Select timeline</option>
          <option value="immediately">Immediately</option>
          <option value="1-3 months">1-3 months</option>
          <option value="3-6 months">3-6 months</option>
          <option value="6-12 months">6-12 months</option>
          <option value="1+ years">1+ years</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Financing</label>
        <select
          value={data.financing}
          onChange={(e) => updateData({ financing: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
        >
          <option value="">Select financing</option>
          <option value="conventional">Conventional Loan</option>
          <option value="fha">FHA Loan</option>
          <option value="va">VA Loan</option>
          <option value="usda">USDA Loan</option>
          <option value="cash">Cash</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Communication Preference</label>
        <select
          value={data.communicationPreference}
          onChange={(e) => updateData({ communicationPreference: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
        >
          <option value="">Select preference</option>
          <option value="phone">Phone</option>
          <option value="email">Email</option>
          <option value="text">Text</option>
          <option value="video">Video Call</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Additional Information</label>
        <textarea
          value={data.additionalInfo}
          onChange={(e) => updateData({ additionalInfo: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          rows={4}
          placeholder="Any additional information you'd like to share..."
        />
      </div>
    </div>
  )
}

function RealtorCredentialsStep({ data, updateData }: { data: QuestionnaireData; updateData: (updates: Partial<QuestionnaireData>) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <AcademicCapIcon className="w-12 h-12 text-pink-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Professional Credentials</h2>
        <p className="text-gray-600">Tell us about your real estate credentials</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">License Number</label>
        <input
          type="text"
          value={data.licenseNumber}
          onChange={(e) => updateData({ licenseNumber: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          placeholder="Enter your real estate license number"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Brokerage</label>
        <input
          type="text"
          value={data.brokerage}
          onChange={(e) => updateData({ brokerage: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          placeholder="Enter your brokerage name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience</label>
        <select
          value={data.yearsOfExperience}
          onChange={(e) => updateData({ yearsOfExperience: parseInt(e.target.value) })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
        >
          <option value={0}>Select years</option>
          <option value={1}>1 year</option>
          <option value={2}>2 years</option>
          <option value={3}>3 years</option>
          <option value={5}>5 years</option>
          <option value={10}>10+ years</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Languages Spoken</label>
        <textarea
          value={data.languages.join(', ')}
          onChange={(e) => updateData({ languages: e.target.value.split(',').map(s => s.trim()) })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          rows={3}
          placeholder="e.g., English, Spanish, French, etc."
        />
      </div>
    </div>
  )
}

function RealtorExperienceStep({ data, updateData }: { data: QuestionnaireData; updateData: (updates: Partial<QuestionnaireData>) => void }) {
  const specializations = ['Residential', 'Commercial', 'Luxury', 'First-time Buyers', 'Investment', 'New Construction', 'Relocation', 'Short Sales', 'Foreclosures']
  
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <StarIcon className="w-12 h-12 text-pink-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Specializations</h2>
        <p className="text-gray-600">What are your areas of expertise?</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Specializations</label>
        <div className="grid grid-cols-2 gap-3">
          {specializations.map(spec => (
            <label key={spec} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={data.specializations.includes(spec)}
                onChange={(e) => {
                  if (e.target.checked) {
                    updateData({ specializations: [...data.specializations, spec] })
                  } else {
                    updateData({ specializations: data.specializations.filter(s => s !== spec) })
                  }
                }}
                className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
              />
              <span className="text-sm text-gray-700">{spec}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Certifications</label>
        <textarea
          value={data.certifications.join(', ')}
          onChange={(e) => updateData({ certifications: e.target.value.split(',').map(s => s.trim()) })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          rows={3}
          placeholder="e.g., CRS, GRI, ABR, etc."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Average Price Range</label>
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            value={data.averagePriceRange.min || ''}
            onChange={(e) => updateData({ averagePriceRange: { ...data.averagePriceRange, min: parseInt(e.target.value) || 0 } })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            placeholder="Minimum price"
          />
          <input
            type="number"
            value={data.averagePriceRange.max || ''}
            onChange={(e) => updateData({ averagePriceRange: { ...data.averagePriceRange, max: parseInt(e.target.value) || 0 } })}
            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            placeholder="Maximum price"
          />
        </div>
      </div>
    </div>
  )
}

function RealtorServicesStep({ data, updateData }: { data: QuestionnaireData; updateData: (updates: Partial<QuestionnaireData>) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <BriefcaseIcon className="w-12 h-12 text-pink-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Service Areas</h2>
        <p className="text-gray-600">Where do you provide services?</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Service Areas</label>
        <textarea
          value={data.serviceAreas.join(', ')}
          onChange={(e) => updateData({ serviceAreas: e.target.value.split(',').map(s => s.trim()) })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          rows={4}
          placeholder="Enter cities, neighborhoods, or areas where you provide services"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Communication Preference</label>
        <select
          value={data.communicationPreference}
          onChange={(e) => updateData({ communicationPreference: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
        >
          <option value="">Select preference</option>
          <option value="phone">Phone</option>
          <option value="email">Email</option>
          <option value="text">Text</option>
          <option value="video">Video Call</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
        <div className="grid grid-cols-2 gap-3">
          {['Weekdays', 'Weekends', 'Evenings', 'Mornings'].map(time => (
            <label key={time} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer">
              <input
                type="checkbox"
                checked={data.availability.includes(time)}
                onChange={(e) => {
                  if (e.target.checked) {
                    updateData({ availability: [...data.availability, time] })
                  } else {
                    updateData({ availability: data.availability.filter(a => a !== time) })
                  }
                }}
                className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
              />
              <span className="text-sm text-gray-700">{time}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Additional Information</label>
        <textarea
          value={data.additionalInfo}
          onChange={(e) => updateData({ additionalInfo: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          rows={4}
          placeholder="Any additional information about your services, experience, or approach..."
        />
      </div>
    </div>
  )
}

