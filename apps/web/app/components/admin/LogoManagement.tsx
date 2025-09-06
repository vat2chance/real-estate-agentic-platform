'use client'

import { useState, useRef } from 'react'
import { useLogo } from '../../contexts/LogoContext'
import { 
  PhotoIcon, 
  ArrowPathIcon, 
  CheckIcon,
  XMarkIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'

export function LogoManagement() {
  const { currentLogo, uploadLogo, resetToDefault } = useLogo()
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file')
      return
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setUploadError('File size must be less than 2MB')
      return
    }

    setIsUploading(true)
    setUploadError('')
    setUploadSuccess(false)

    try {
      await uploadLogo(file)
      setUploadSuccess(true)
      setTimeout(() => setUploadSuccess(false), 3000)
    } catch (error) {
      setUploadError('Failed to upload logo. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleReset = () => {
    resetToDefault()
    setUploadSuccess(true)
    setTimeout(() => setUploadSuccess(false), 3000)
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-6">
      {/* Current Logo Preview */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Current Logo</h3>
        <div className="flex items-center space-x-6">
          <div className="flex-shrink-0">
            <img 
              src={currentLogo} 
              alt="Current Logo" 
              className="w-16 h-16 object-contain border border-gray-200 rounded-lg"
            />
          </div>
          <div className="flex-1">
            <p className="text-sm text-gray-600">
              This logo is currently displayed throughout the Reel Estate application
            </p>
            <div className="mt-2 flex space-x-3">
              <button
                onClick={triggerFileInput}
                disabled={isUploading}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
              >
                <PhotoIcon className="w-4 h-4 mr-2" />
                {isUploading ? 'Uploading...' : 'Change Logo'}
              </button>
              <button
                onClick={handleReset}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <ArrowPathIcon className="w-4 h-4 mr-2" />
                Reset to Default
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Upload New Logo</h3>
        
        <div 
          onClick={triggerFileInput}
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 cursor-pointer transition-colors"
        >
          <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
          <div className="mt-4">
            <p className="text-sm text-gray-600">
              <span className="font-medium text-blue-600 hover:text-blue-500">
                Click to upload
              </span>
              {' '}or drag and drop
            </p>
            <p className="text-xs text-gray-500 mt-1">
              PNG, JPG, SVG up to 2MB
            </p>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />

        {/* Upload Guidelines */}
        <div className="mt-4 bg-blue-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-900 mb-2">Logo Guidelines</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Recommended size: 64x64 pixels or larger</li>
            <li>• Supported formats: PNG, JPG, SVG</li>
            <li>• Maximum file size: 2MB</li>
            <li>• Logo should be square or rectangular for best results</li>
            <li>• Transparent backgrounds work best</li>
          </ul>
        </div>
      </div>

      {/* Status Messages */}
      {uploadError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <ExclamationTriangleIcon className="h-5 w-5 text-red-400" />
            <div className="ml-3">
              <p className="text-sm text-red-800">{uploadError}</p>
            </div>
            <div className="ml-auto pl-3">
              <button
                onClick={() => setUploadError('')}
                className="text-red-400 hover:text-red-600"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {uploadSuccess && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex">
            <CheckIcon className="h-5 w-5 text-green-400" />
            <div className="ml-3">
              <p className="text-sm text-green-800">
                Logo updated successfully! Changes are now live across the application.
              </p>
            </div>
            <div className="ml-auto pl-3">
              <button
                onClick={() => setUploadSuccess(false)}
                className="text-green-400 hover:text-green-600"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Logo Preview in Different Sizes */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Logo Preview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 rounded mb-2">
              <img src={currentLogo} alt="Small" className="w-6 h-6 object-contain" />
            </div>
            <p className="text-xs text-gray-600">Small (24x24)</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded mb-2">
              <img src={currentLogo} alt="Medium" className="w-10 h-10 object-contain" />
            </div>
            <p className="text-xs text-gray-600">Medium (40x40)</p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded mb-2">
              <img src={currentLogo} alt="Large" className="w-14 h-14 object-contain" />
            </div>
            <p className="text-xs text-gray-600">Large (56x56)</p>
          </div>
        </div>
      </div>
    </div>
  )
}
