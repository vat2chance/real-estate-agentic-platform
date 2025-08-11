'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '../ui/Button'
import { HomeIcon, UserGroupIcon, ChatBubbleLeftRightIcon, BuildingOfficeIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and main nav */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <BuildingOfficeIcon className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">NestLink</span>
            </Link>
          </div>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200">
              Home
            </Link>
            <Link href="/agent" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200">
              Agent Dashboard
            </Link>
            <Link href="/client" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200">
              Client Portal
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/client">
              <Button variant="outline" size="sm">
                <ChatBubbleLeftRightIcon className="w-4 h-4 mr-2" />
                Client Access
              </Button>
            </Link>
            <Link href="/agent">
              <Button size="sm">
                <UserGroupIcon className="w-4 h-4 mr-2" />
                Agent Login
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600 p-2"
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/agent"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Agent Dashboard
            </Link>
            <Link
              href="/client"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Client Portal
            </Link>
            <div className="pt-4 space-y-2">
              <Link href="/client">
                <Button variant="outline" size="sm" className="w-full justify-center">
                  <ChatBubbleLeftRightIcon className="w-4 h-4 mr-2" />
                  Client Access
                </Button>
              </Link>
              <Link href="/agent">
                <Button size="sm" className="w-full justify-center">
                  <UserGroupIcon className="w-4 h-4 mr-2" />
                  Agent Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
