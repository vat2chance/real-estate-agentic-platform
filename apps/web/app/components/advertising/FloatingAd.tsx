'use client';

import { useState, useEffect } from 'react';
import { Ad } from '../../types/advertising';
import { 
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline';

interface FloatingAdProps {
  ad: Ad;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  onClose?: () => void;
  onAdClick?: (ad: Ad) => void;
}

export default function FloatingAd({ 
  ad, 
  position = 'bottom-right',
  onClose,
  onAdClick
}: FloatingAdProps) {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Auto-hide after 30 seconds if not interacted with
    const timer = setTimeout(() => {
      if (!isMinimized) {
        setIsMinimized(true);
      }
    }, 30000);

    return () => clearTimeout(timer);
  }, [isMinimized]);

  const positionClasses = {
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4'
  };

  const handleAdClick = () => {
    if (onAdClick) {
      onAdClick(ad);
    }
    // Track click
    console.log('Floating ad clicked:', ad.id);
    // Open target URL
    window.open(ad.targetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) {
      onClose();
    }
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  if (!isVisible) return null;

  return (
    <div className={`fixed ${positionClasses[position]} z-50 transition-all duration-300 ${
      isMinimized ? 'transform scale-75' : ''
    }`}>
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg max-w-xs">
        {/* Header */}
        <div className="flex items-center justify-between p-2 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-medium text-gray-600">Ad</span>
            <span className="text-xs text-gray-500">•</span>
            <span className="text-xs text-gray-500">{ad.advertiser.name}</span>
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={handleMinimize}
              className="p-1 text-gray-400 hover:text-gray-600"
            >
              {isMinimized ? (
                <ChevronUpIcon className="h-3 w-3" />
              ) : (
                <ChevronDownIcon className="h-3 w-3" />
              )}
            </button>
            <button
              onClick={handleClose}
              className="p-1 text-gray-400 hover:text-gray-600"
            >
              <XMarkIcon className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Content */}
        {!isMinimized && (
          <div className="p-3">
            <div 
              className="cursor-pointer"
              onClick={handleAdClick}
            >
              {/* Ad Image */}
              <div className="relative mb-2">
                <img
                  src={ad.imageUrl}
                  alt={ad.title}
                  className="w-full h-24 object-cover rounded"
                  onLoad={() => setImageLoaded(true)}
                />
                <div className="absolute top-1 right-1">
                  <ArrowTopRightOnSquareIcon className="h-3 w-3 text-white bg-black bg-opacity-50 rounded p-0.5" />
                </div>
              </div>

              {/* Ad Text */}
              <div>
                <h4 className="font-medium text-sm text-gray-900 line-clamp-2 mb-1">
                  {ad.title}
                </h4>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {ad.description}
                </p>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={handleAdClick}
              className="w-full mt-2 px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 transition-colors"
            >
              Learn More
            </button>
          </div>
        )}

        {/* Minimized State */}
        {isMinimized && (
          <div className="p-2">
            <div 
              className="flex items-center space-x-2 cursor-pointer"
              onClick={handleAdClick}
            >
              <img
                src={ad.imageUrl}
                alt={ad.title}
                className="w-8 h-8 object-cover rounded"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-900 truncate">
                  {ad.title}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {ad.advertiser.name}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
