import { Button } from '../ui/Button'
import { MagnifyingGlassIcon, MapPinIcon, HomeIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden pt-16 sm:pt-20">
      {/* Background Elements - Optimized for mobile */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 sm:-top-40 -right-20 sm:-right-40 w-40 sm:w-80 h-40 sm:h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-20 sm:-bottom-40 -left-20 sm:-left-40 w-40 sm:w-80 h-40 sm:h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-20 sm:top-40 left-20 sm:left-40 w-40 sm:w-80 h-40 sm:h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-3 sm:px-4 lg:px-8 text-center">
        {/* Main Content */}
        <div className="space-y-6 sm:space-y-8 lg:space-y-12">
          {/* Hero Text - Enhanced for mobile */}
          <div className="space-y-3 sm:space-y-4 lg:space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-gray-900 leading-tight px-2">
              <span className="block">Welcome to</span>
              <span className="block">
                <span className="text-green-600">Home</span>
                <span className="text-blue-600">Hive</span>
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              The social media platform for real estate. Share properties, discover homes, 
              and connect with agents in a whole new way.
            </p>
          </div>

          {/* CTA Buttons - Enhanced touch targets for mobile */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-6 justify-center items-center px-4">
            <Link href="/buy" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 touch-manipulation min-h-[48px] sm:min-h-[56px]">
                <HomeIcon className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                Start Searching
              </Button>
            </Link>
            <Link href="/agent" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 border-2 hover:bg-blue-50 transition-all duration-300 touch-manipulation min-h-[48px] sm:min-h-[56px]">
                <MapPinIcon className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                Find Agents
              </Button>
            </Link>
          </div>

          {/* Search Bar - Enhanced for mobile */}
          <div className="max-w-2xl mx-auto px-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Enter city, neighborhood, or address..."
                className="block w-full pl-10 sm:pl-12 pr-20 sm:pr-24 py-3 sm:py-4 lg:py-5 text-base sm:text-lg border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 shadow-lg hover:shadow-xl touch-manipulation"
              />
              <button className="absolute inset-y-0 right-0 px-4 sm:px-6 bg-blue-600 text-white font-semibold rounded-r-2xl hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 touch-manipulation min-h-[44px] sm:min-h-[48px] text-sm sm:text-base">
                Search
              </button>
            </div>
          </div>

          {/* Stats - Enhanced for mobile */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:gap-8 pt-6 sm:pt-8 lg:pt-12 px-4">
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-blue-600">10K+</div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-600">Properties</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-purple-600">500+</div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-600">Agents</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-green-600">95%</div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-600">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-orange-600">24/7</div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Enhanced for mobile */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
