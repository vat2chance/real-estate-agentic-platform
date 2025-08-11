import { Button } from '../ui/Button'
import Link from 'next/link'
import { ChatBubbleLeftRightIcon, UserGroupIcon, ShieldCheckIcon } from '@heroicons/react/24/outline'

export function HeroSection() {
  return (
    <div className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
            <span className="block">NestLink</span>
            <span className="block text-blue-600">Real Estate Made Simple</span>
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-600 leading-relaxed">
            Empower your clients with 24/7 AI-powered property insights. Real estate agents provide seamless access, 
            while clients get instant answers to all their property questions anytime, anywhere.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" asChild>
              <Link href="/agent-login">
                <UserGroupIcon className="h-5 w-5 mr-2" />
                Agent Login
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/client-login">
                <ChatBubbleLeftRightIcon className="h-5 w-5 mr-2" />
                Client Access
              </Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center">
              <ShieldCheckIcon className="h-5 w-5 mr-2 text-green-500" />
              <span>Secure & Private</span>
            </div>
            <div className="flex items-center">
              <ChatBubbleLeftRightIcon className="h-5 w-5 mr-2 text-blue-500" />
              <span>24/7 AI Support</span>
            </div>
            <div className="flex items-center">
              <UserGroupIcon className="h-5 w-5 mr-2 text-purple-500" />
              <span>Agent Verified</span>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-indigo-50/50" />
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />
      </div>
    </div>
  )
}
