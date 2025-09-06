'use client';

import { useState } from 'react';
import { Ad } from '../../types/advertising';
import { 
  InformationCircleIcon,
  ArrowTopRightOnSquareIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface AdBannerProps {
  ad: Ad;
  size?: 'small' | 'medium' | 'large';
  showCloseButton?: boolean;
  onClose?: () => void;
  onAdClick?: (ad: Ad) => void;
}

export default function AdBanner({ 
  ad, 
  size = 'medium', 
  showCloseButton = false, 
  onClose,
  onAdClick 
}: AdBannerProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const sizeClasses = {
    small: 'h-16',
    medium: 'h-32',
    large: 'h-48'
  };

  const handleAdClick = () => {
    if (onAdClick) {
      onAdClick(ad);
    }
    // Track click
    console.log('Ad clicked:', ad.id);
    // Open target URL
    window.open(ad.targetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(false);
  };

  return (
    <div className={`relative bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow ${sizeClasses[size]}`}>
      {/* Close Button */}
      {showCloseButton && onClose && (
        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-10 p-1 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70"
        >
          <XMarkIcon className="h-4 w-4" />
        </button>
      )}

      {/* Ad Content */}
      <div 
        className="relative w-full h-full cursor-pointer group"
        onClick={handleAdClick}
      >
        {/* Ad Image */}
        {!imageError ? (
          <img
            src={ad.imageUrl}
            alt={ad.title}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-2xl font-bold text-gray-400 mb-2">{ad.advertiser.name}</div>
              <div className="text-sm">{ad.title}</div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
            <div className="animate-pulse text-gray-400">Loading ad...</div>
          </div>
        )}

        {/* Ad Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Ad Info */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
          <div className="text-white">
            <h3 className="font-medium text-sm truncate">{ad.title}</h3>
            <p className="text-xs text-gray-200 truncate mt-1">{ad.description}</p>
          </div>
        </div>

        {/* Advertiser Info */}
        <div className="absolute top-2 left-2">
          <div className="flex items-center space-x-1 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
            <span>Ad</span>
            <InformationCircleIcon className="h-3 w-3" />
          </div>
        </div>

        {/* External Link Icon */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ArrowTopRightOnSquareIcon className="h-4 w-4 text-white bg-black bg-opacity-50 rounded p-1" />
        </div>
      </div>

      {/* Ad Label */}
      <div className="absolute bottom-1 right-1">
        <span className="text-xs text-gray-500 bg-white bg-opacity-90 px-1 rounded">
          {ad.advertiser.name}
        </span>
      </div>
    </div>
  );
}
