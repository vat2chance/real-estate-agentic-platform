'use client';

import { useState } from 'react';
import { Ad } from '../../types/advertising';
import { 
  InformationCircleIcon,
  ArrowTopRightOnSquareIcon,
  HeartIcon,
  ShareIcon,
  BookmarkIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

interface NativeAdProps {
  ad: Ad;
  onAdClick?: (ad: Ad) => void;
  onLike?: (ad: Ad) => void;
  onShare?: (ad: Ad) => void;
  onSave?: (ad: Ad) => void;
}

export default function NativeAd({ 
  ad, 
  onAdClick,
  onLike,
  onShare,
  onSave
}: NativeAdProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleAdClick = () => {
    if (onAdClick) {
      onAdClick(ad);
    }
    // Track click
    console.log('Native ad clicked:', ad.id);
    // Open target URL
    window.open(ad.targetUrl, '_blank', 'noopener,noreferrer');
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    if (onLike) {
      onLike(ad);
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onShare) {
      onShare(ad);
    }
  };

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
    if (onSave) {
      onSave(ad);
    }
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(false);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      {/* Ad Header */}
      <div className="flex items-center justify-between p-3 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          {ad.advertiser.logo && (
            <img
              src={ad.advertiser.logo}
              alt={ad.advertiser.name}
              className="w-6 h-6 rounded-full object-cover"
            />
          )}
          <div>
            <p className="text-sm font-medium text-gray-900">{ad.advertiser.name}</p>
            <div className="flex items-center space-x-1">
              <span className="text-xs text-gray-500">Sponsored</span>
              <InformationCircleIcon className="h-3 w-3 text-gray-400" />
            </div>
          </div>
        </div>
        <button
          onClick={handleAdClick}
          className="text-gray-400 hover:text-gray-600"
        >
          <ArrowTopRightOnSquareIcon className="h-4 w-4" />
        </button>
      </div>

      {/* Ad Content */}
      <div 
        className="cursor-pointer"
        onClick={handleAdClick}
      >
        {/* Ad Image */}
        <div className="relative">
          {!imageError ? (
            <img
              src={ad.imageUrl}
              alt={ad.title}
              className={`w-full h-48 object-cover transition-opacity duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          ) : (
            <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-lg font-bold text-gray-400 mb-2">{ad.advertiser.name}</div>
                <div className="text-sm">{ad.title}</div>
              </div>
            </div>
          )}

          {/* Loading State */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
              <div className="animate-pulse text-gray-400">Loading...</div>
            </div>
          )}

          {/* Ad Badge */}
          <div className="absolute top-2 left-2">
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
              Advertisement
            </span>
          </div>
        </div>

        {/* Ad Text Content */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{ad.title}</h3>
          <p className="text-gray-600 text-sm line-clamp-3 mb-3">{ad.description}</p>
          
          {/* Call to Action */}
          <div className="flex items-center justify-between">
            <span className="text-blue-600 text-sm font-medium hover:text-blue-700">
              Learn More →
            </span>
            <div className="flex items-center space-x-1 text-gray-400">
              <span className="text-xs">via {ad.advertiser.name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ad Actions */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-1 text-sm ${
              isLiked ? 'text-red-600' : 'text-gray-500 hover:text-red-600'
            }`}
          >
            {isLiked ? (
              <HeartSolidIcon className="h-4 w-4" />
            ) : (
              <HeartIcon className="h-4 w-4" />
            )}
            <span>{isLiked ? 'Liked' : 'Like'}</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center space-x-1 text-sm text-gray-500 hover:text-blue-600"
          >
            <ShareIcon className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>

        <button
          onClick={handleSave}
          className={`flex items-center space-x-1 text-sm ${
            isSaved ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'
          }`}
        >
          <BookmarkIcon className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
          <span>{isSaved ? 'Saved' : 'Save'}</span>
        </button>
      </div>
    </div>
  );
}
