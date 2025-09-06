'use client';

import { useState, useEffect } from 'react';
import { 
  XMarkIcon, 
  CheckIcon, 
  InformationCircleIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  UserIcon,
  GlobeAltIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import { AdPlacement, AdType, PricingModel, AdPurchaseRequest } from '../../types/advertising';
import { adPlacements, getAdPlacement } from '../../data/adPlacements';

interface AdPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (request: AdPurchaseRequest) => void;
  selectedPlacement?: AdPlacement;
}

export default function AdPurchaseModal({ 
  isOpen, 
  onClose, 
  onSubmit, 
  selectedPlacement 
}: AdPurchaseModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<AdPurchaseRequest>>({
    placement: selectedPlacement || AdPlacement.HOMEPAGE_SIDEBAR,
    type: AdType.BANNER,
    pricingModel: PricingModel.FIXED,
    budget: { total: 500 },
    duration: {
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    }
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const placementInfo = getAdPlacement(formData.placement!);

  const validateStep = (stepNumber: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (stepNumber === 1) {
      if (!formData.placement) newErrors.placement = 'Please select an ad placement';
      if (!formData.type) newErrors.type = 'Please select an ad type';
    }

    if (stepNumber === 2) {
      if (!formData.title?.trim()) newErrors.title = 'Ad title is required';
      if (!formData.description?.trim()) newErrors.description = 'Ad description is required';
      if (!formData.targetUrl?.trim()) newErrors.targetUrl = 'Target URL is required';
      if (!formData.imageUrl?.trim()) newErrors.imageUrl = 'Ad image is required';
    }

    if (stepNumber === 3) {
      if (!formData.advertiser?.name?.trim()) newErrors.advertiserName = 'Advertiser name is required';
      if (!formData.advertiser?.email?.trim()) newErrors.advertiserEmail = 'Email is required';
      if (!formData.budget?.total || formData.budget.total < placementInfo?.pricing.min!) {
        newErrors.budget = `Minimum budget is $${placementInfo?.pricing.min}`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    if (validateStep(3)) {
      onSubmit(formData as AdPurchaseRequest);
      onClose();
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateNestedFormData = (parent: string, field: string, value: any) => {
    setFormData(prev => {
      const parentData = prev[parent as keyof typeof prev] as Record<string, any> || {};
      return {
        ...prev,
        [parent]: {
          ...parentData,
          [field]: value
        }
      };
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Purchase Ad Space</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  step >= stepNumber ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step > stepNumber ? (
                    <CheckIcon className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-medium">{stepNumber}</span>
                  )}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  step >= stepNumber ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {stepNumber === 1 && 'Placement & Type'}
                  {stepNumber === 2 && 'Ad Content'}
                  {stepNumber === 3 && 'Advertiser & Budget'}
                </span>
                {stepNumber < 3 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    step > stepNumber ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Choose Ad Placement & Type</h3>
              
              {/* Placement Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Ad Placement
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {adPlacements.map((placement) => (
                    <div
                      key={placement.placement}
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        formData.placement === placement.placement
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => updateFormData('placement', placement.placement)}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{placement.name}</h4>
                          <p className="text-sm text-gray-600 mt-1">{placement.description}</p>
                          <div className="flex items-center mt-2 text-sm text-gray-500">
                            <span>{placement.dimensions.width}×{placement.dimensions.height}px</span>
                            <span className="mx-2">•</span>
                            <span>${placement.pricing.min}-${placement.pricing.max}</span>
                          </div>
                        </div>
                        {formData.placement === placement.placement && (
                          <CheckIcon className="h-5 w-5 text-blue-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                {errors.placement && (
                  <p className="text-red-600 text-sm mt-1">{errors.placement}</p>
                )}
              </div>

              {/* Ad Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Ad Type
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {Object.values(AdType).map((type) => (
                    <button
                      key={type}
                      onClick={() => updateFormData('type', type)}
                      className={`p-3 border rounded-lg text-sm font-medium transition-colors ${
                        formData.type === type
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {type.replace('_', ' ').toUpperCase()}
                    </button>
                  ))}
                </div>
                {errors.type && (
                  <p className="text-red-600 text-sm mt-1">{errors.type}</p>
                )}
              </div>

              {/* Placement Info */}
              {placementInfo && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">Placement Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Estimated Reach:</span>
                      <p>{placementInfo.estimatedReach.daily.toLocaleString()} daily, {placementInfo.estimatedReach.monthly.toLocaleString()} monthly</p>
                    </div>
                    <div>
                      <span className="font-medium">Pricing:</span>
                      <p>${placementInfo.pricing.min} - ${placementInfo.pricing.max} {placementInfo.pricing.currency}</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <span className="font-medium">Features:</span>
                    <ul className="list-disc list-inside text-sm text-gray-600 mt-1">
                      {placementInfo.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Ad Content</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ad Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title || ''}
                    onChange={(e) => updateFormData('title', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter ad title"
                  />
                  {errors.title && (
                    <p className="text-red-600 text-sm mt-1">{errors.title}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target URL *
                  </label>
                  <input
                    type="url"
                    value={formData.targetUrl || ''}
                    onChange={(e) => updateFormData('targetUrl', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com"
                  />
                  {errors.targetUrl && (
                    <p className="text-red-600 text-sm mt-1">{errors.targetUrl}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ad Description *
                </label>
                <textarea
                  value={formData.description || ''}
                  onChange={(e) => updateFormData('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe your ad content"
                />
                {errors.description && (
                  <p className="text-red-600 text-sm mt-1">{errors.description}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ad Image URL *
                </label>
                <input
                  type="url"
                  value={formData.imageUrl || ''}
                  onChange={(e) => updateFormData('imageUrl', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://example.com/image.jpg"
                />
                {errors.imageUrl && (
                  <p className="text-red-600 text-sm mt-1">{errors.imageUrl}</p>
                )}
                {formData.imageUrl && (
                  <div className="mt-2">
                    <img
                      src={formData.imageUrl}
                      alt="Ad preview"
                      className="max-w-xs h-32 object-cover rounded border"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Advertiser Information & Budget</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Advertiser Name *
                  </label>
                  <input
                    type="text"
                    value={formData.advertiser?.name || ''}
                    onChange={(e) => updateNestedFormData('advertiser', 'name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Company or individual name"
                  />
                  {errors.advertiserName && (
                    <p className="text-red-600 text-sm mt-1">{errors.advertiserName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={formData.advertiser?.email || ''}
                    onChange={(e) => updateNestedFormData('advertiser', 'email', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="contact@example.com"
                  />
                  {errors.advertiserEmail && (
                    <p className="text-red-600 text-sm mt-1">{errors.advertiserEmail}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.advertiser?.phone || ''}
                    onChange={(e) => updateNestedFormData('advertiser', 'phone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    value={formData.advertiser?.company || ''}
                    onChange={(e) => updateNestedFormData('advertiser', 'company', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Company name (optional)"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Budget *
                  </label>
                  <div className="relative">
                    <CurrencyDollarIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.budget?.total || ''}
                      onChange={(e) => updateNestedFormData('budget', 'total', parseFloat(e.target.value))}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="500"
                      min={placementInfo?.pricing.min}
                      max={placementInfo?.pricing.max}
                    />
                  </div>
                  {errors.budget && (
                    <p className="text-red-600 text-sm mt-1">{errors.budget}</p>
                  )}
                  {placementInfo && (
                    <p className="text-sm text-gray-500 mt-1">
                      Range: ${placementInfo.pricing.min} - ${placementInfo.pricing.max}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Daily Budget (Optional)
                  </label>
                  <div className="relative">
                    <CurrencyDollarIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.budget?.daily || ''}
                      onChange={(e) => updateNestedFormData('budget', 'daily', parseFloat(e.target.value))}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="50"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Campaign Start Date
                  </label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      value={formData.duration?.startDate || ''}
                      onChange={(e) => updateNestedFormData('duration', 'startDate', e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Campaign End Date
                  </label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      value={formData.duration?.endDate || ''}
                      onChange={(e) => updateNestedFormData('duration', 'endDate', e.target.value)}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Pricing Summary */}
              {placementInfo && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Campaign Summary</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-blue-700">Placement:</span>
                      <p className="text-blue-600">{placementInfo.name}</p>
                    </div>
                    <div>
                      <span className="font-medium text-blue-700">Budget:</span>
                      <p className="text-blue-600">${formData.budget?.total}</p>
                    </div>
                    <div>
                      <span className="font-medium text-blue-700">Duration:</span>
                      <p className="text-blue-600">
                        {formData.duration?.startDate && formData.duration?.endDate
                          ? `${Math.ceil((new Date(formData.duration.endDate).getTime() - new Date(formData.duration.startDate).getTime()) / (1000 * 60 * 60 * 24))} days`
                          : 'Not set'
                        }
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-blue-700">Estimated Reach:</span>
                      <p className="text-blue-600">{placementInfo.estimatedReach.daily.toLocaleString()}/day</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-gray-50">
          <button
            onClick={handlePrevious}
            disabled={step === 1}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            
            {step < 3 ? (
              <button
                onClick={handleNext}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Submit Ad Request
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
