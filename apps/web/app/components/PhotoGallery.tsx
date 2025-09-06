'use client'

import { useState } from 'react'
import Image from 'next/image'
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'

interface PhotoGalleryProps {
  images: string[]
  alt?: string
  className?: string
  maxDisplay?: number
}

export default function PhotoGallery({ 
  images, 
  alt = 'Post images', 
  className = '',
  maxDisplay = 4
}: PhotoGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  if (!images || images.length === 0) return null

  const displayImages = images.slice(0, maxDisplay)
  const hasMoreImages = images.length > maxDisplay

  const openLightbox = (index: number) => {
    setSelectedImage(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % images.length)
    }
  }

  const previousImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? images.length - 1 : selectedImage - 1)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeLightbox()
    } else if (e.key === 'ArrowRight') {
      nextImage()
    } else if (e.key === 'ArrowLeft') {
      previousImage()
    }
  }

  // Single image layout
  if (images.length === 1) {
    return (
      <div className={`relative ${className}`}>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
          <Image
            src={images[0]}
            alt={alt}
            fill
            className="object-cover cursor-pointer hover:scale-105 transition-transform duration-200"
            onClick={() => openLightbox(0)}
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-200 rounded-lg" />
        </div>
      </div>
    )
  }

  // Multiple images layout
  if (images.length === 2) {
    return (
      <div className={`grid grid-cols-2 gap-2 ${className}`}>
        {displayImages.map((image, index) => (
          <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
            <Image
              src={image}
              alt={`${alt} ${index + 1}`}
              fill
              className="object-cover cursor-pointer hover:scale-105 transition-transform duration-200"
              onClick={() => openLightbox(index)}
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-200 rounded-lg" />
          </div>
        ))}
      </div>
    )
  }

  // Grid layout for 3+ images
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="grid grid-cols-2 gap-2">
        {displayImages.slice(0, 2).map((image, index) => (
          <div key={index} className="relative aspect-square overflow-hidden rounded-lg">
            <Image
              src={image}
              alt={`${alt} ${index + 1}`}
              fill
              className="object-cover cursor-pointer hover:scale-105 transition-transform duration-200"
              onClick={() => openLightbox(index)}
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-200 rounded-lg" />
          </div>
        ))}
      </div>
      
      {displayImages.length > 2 && (
        <div className="grid grid-cols-3 gap-2">
          {displayImages.slice(2).map((image, index) => (
            <div key={index + 2} className="relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={image}
                alt={`${alt} ${index + 3}`}
                fill
                className="object-cover cursor-pointer hover:scale-105 transition-transform duration-200"
                onClick={() => openLightbox(index + 2)}
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 transition-all duration-200 rounded-lg" />
              {index === 0 && hasMoreImages && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                  <span className="text-white text-lg font-semibold">+{images.length - maxDisplay}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )

  // Lightbox Modal
  return (
    <>
      {/* Lightbox */}
      {lightboxOpen && selectedImage !== null && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          <div className="relative max-w-7xl max-h-full p-4">
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            >
              <XMarkIcon className="w-8 h-8" />
            </button>

            {/* Navigation buttons */}
            {images.length > 1 && (
              <>
                <button
                  onClick={previousImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
                >
                  <ChevronLeftIcon className="w-8 h-8" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors z-10"
                >
                  <ChevronRightIcon className="w-8 h-8" />
                </button>
              </>
            )}

            {/* Main image */}
            <div className="relative">
              <Image
                src={images[selectedImage]}
                alt={`${alt} ${selectedImage + 1}`}
                width={1200}
                height={800}
                className="max-w-full max-h-[80vh] object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            {/* Image counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
              {selectedImage + 1} of {images.length}
            </div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedImage(index)
                    }}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      index === selectedImage ? 'border-white' : 'border-transparent'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${alt} thumbnail ${index + 1}`}
                      width={64}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
