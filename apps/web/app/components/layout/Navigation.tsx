'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { 
  Bars3Icon, 
  XMarkIcon, 
  HomeIcon,
  BuildingOffice2Icon,
  UserGroupIcon,
  ChatBubbleLeftRightIcon,
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  MegaphoneIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline'

const navigationItems = [
  { name: 'Home', href: '/', icon: HomeIcon },
  { name: 'Buy', href: '/buy', icon: BuildingOffice2Icon },
  { name: 'MLS Search', href: '/mls', icon: MagnifyingGlassIcon },
  { name: 'Education', href: '/education', icon: BookOpenIcon },
  { name: 'Agents', href: '/agent', icon: UserGroupIcon },
  { name: 'Contact', href: '/contact', icon: ChatBubbleLeftRightIcon },
  { name: 'Advertise', href: '/admin/ads', icon: MegaphoneIcon },
]

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (!target.closest('.mobile-menu') && !target.closest('.mobile-menu-button')) {
        setIsMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Logo size="md" href="/" />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 hover:bg-blue-50"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Admin Link */}
            <Link href="/admin" className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
              <ShieldCheckIcon className="w-5 h-5" />
            </Link>
            <Link href="/client-login">
              <Button variant="outline" size="sm">
                Client Login
              </Button>
            </Link>
            <Link href="/agent-login">
              <Button size="sm">
                Agent Login
              </Button>
            </Link>
          </div>

          {/* Mobile menu button - Enhanced touch target */}
          <button
            className="mobile-menu-button lg:hidden p-3 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu - Enhanced with better animations and touch targets */}
      <div className={`mobile-menu lg:hidden transition-all duration-300 ease-in-out ${
        isMobileMenuOpen 
          ? 'max-h-screen opacity-100 visible' 
          : 'max-h-0 opacity-0 invisible'
      }`}>
        <div className="bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-xl">
          <div className="px-4 py-6 space-y-2">
            {/* Mobile Navigation Items - Enhanced touch targets */}
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-4 px-4 py-4 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 touch-manipulation min-h-[56px]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <item.icon className="w-6 h-6 flex-shrink-0" />
                <span className="font-medium text-base">{item.name}</span>
              </Link>
            ))}
            
            {/* Admin Link for Mobile */}
            <Link
              href="/admin"
              className="flex items-center space-x-4 px-4 py-4 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 touch-manipulation min-h-[56px]"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <ShieldCheckIcon className="w-6 h-6 flex-shrink-0" />
              <span className="font-medium text-base">Admin</span>
            </Link>
            
            {/* Divider */}
            <div className="border-t border-gray-200 my-4"></div>
            
            {/* Mobile CTA Buttons - Enhanced touch targets */}
            <div className="space-y-3">
              <Link href="/client-login" className="block w-full" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="outline" size="lg" className="w-full justify-center min-h-[56px] text-base">
                  Client Login
                </Button>
              </Link>
              <Link href="/agent-login" className="block w-full" onClick={() => setIsMobileMenuOpen(false)}>
                <Button size="lg" className="w-full justify-center min-h-[56px] text-base">
                  Agent Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
