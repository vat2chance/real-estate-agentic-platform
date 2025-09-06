'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLogo } from '../../contexts/LogoContext'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showText?: boolean
  className?: string
  href?: string
}

export function Logo({ 
  size = 'md', 
  showText = true, 
  className = '',
  href = '/'
}: LogoProps) {
  const { currentLogo } = useLogo()
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8 sm:w-10 sm:h-10',
    lg: 'w-12 h-12 sm:w-16 sm:h-16',
    xl: 'w-16 h-16 sm:w-20 sm:h-20'
  }

  const textSizeClasses = {
    sm: 'text-lg sm:text-xl',
    md: 'text-xl sm:text-2xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-3xl sm:text-4xl'
  }

  const logoContent = (
    <div className={`flex items-center space-x-3 group ${className}`}>
      <div className={`${sizeClasses[size]} flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}>
        <img 
          src={currentLogo} 
          alt="Reel Estate Logo" 
          className="w-full h-full object-contain"
          key={currentLogo} // Force re-render when logo changes
        />
      </div>
      {showText && (
        <div className="flex flex-col">
          <span className={`${textSizeClasses[size]} font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent`}>
            Reel Estate
          </span>
          <span className="text-xs text-gray-500 font-medium -mt-1">
            Real Estate
          </span>
        </div>
      )}
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="touch-manipulation">
        {logoContent}
      </Link>
    )
  }

  return logoContent
}
