'use client'

import { useState, useRef, useCallback } from 'react'
import { PhotoIcon, XMarkIcon, CloudArrowUpIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'

interface PhotoUploadProps {
  selectedImages: string[]
  onImagesChange: (images: string[]) => void
  maxImages?: number
  className?: string
}

export default function PhotoUpload({ 
  selectedImages, 
  onImagesChange, 
  maxImages = 10,
  className = '' 
}: PhotoUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = useCallback((files: FileList) => {
    const newImages: string[] = []
    const remainingSlots = maxImages - selectedImages.length

    Array.from(files).slice(0, remainingSlots).forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onload = (e) => {
          if (e.target?.result) {
            newImages.push(e.target.result as string)
            if (newImages.length === Math.min(files.length, remainingSlots)) {
              onImagesChange([...selectedImages, ...newImages])
            }
          }
        }
        reader.readAsDataURL(file)
      }
    })
  }, [selectedImages, maxImages, onImagesChange])

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFileSelect(e.target.files)
    }
  }

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    if (e.dataTransfer.files) {
      handleFileSelect(e.dataTransfer.files)
    }
  }, [handleFileSelect])

  const removeImage = (index: number) => {
    const newImages = selectedImages.filter((_, i) => i !== index)
    onImagesChange(newImages)
  }

  const openFileSelector = () => {
    fileInputRef.current?.click()
  }

  const canAddMore = selectedImages.length < maxImages

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileInputChange}
        className="hidden"
      />

      {/* Upload Area */}
      {canAddMore && (
        <div
          className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-all duration-200 ${
            isDragOver
              ? 'border-pink-500 bg-pink-50'
              : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="space-y-3">
            <CloudArrowUpIcon className={`mx-auto h-12 w-12 ${
              isDragOver ? 'text-pink-500' : 'text-gray-400'
            }`} />
            <div>
              <p className="text-sm text-gray-600">
                <button
                  type="button"
                  onClick={openFileSelector}
                  className="text-pink-600 hover:text-pink-700 font-medium underline"
                >
                  Click to upload
                </button>{' '}
                or drag and drop
              </p>
              <p className="text-xs text-gray-500 mt-1">
                PNG, JPG, GIF up to {maxImages} images
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Image Grid */}
      {selectedImages.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {selectedImages.map((image, index) => (
            <div key={index} className="relative group aspect-square">
              <Image
                src={image}
                alt={`Uploaded image ${index + 1}`}
                fill
                className="object-cover rounded-lg"
              />
              <button
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-200 rounded-lg" />
            </div>
          ))}
        </div>
      )}

      {/* Upload Progress */}
      {uploading && (
        <div className="text-center py-4">
          <div className="inline-flex items-center space-x-2 text-sm text-gray-600">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-pink-500"></div>
            <span>Uploading images...</span>
          </div>
        </div>
      )}

      {/* Image Count */}
      {selectedImages.length > 0 && (
        <div className="text-sm text-gray-500 text-center">
          {selectedImages.length} of {maxImages} images selected
        </div>
      )}
    </div>
  )
}
