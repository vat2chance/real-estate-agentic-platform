'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  HomeIcon, 
  MagnifyingGlassIcon, 
  PlusIcon, 
  HeartIcon, 
  UserIcon 
} from '@heroicons/react/24/outline'
import { 
  HomeIcon as HomeIconSolid, 
  MagnifyingGlassIcon as MagnifyingGlassIconSolid, 
  HeartIcon as HeartIconSolid, 
  UserIcon as UserIconSolid 
} from '@heroicons/react/24/solid'

const navItems = [
  { 
    name: 'Home', 
    href: '/', 
    icon: HomeIcon, 
    activeIcon: HomeIconSolid 
  },
  { 
    name: 'Discover', 
    href: '/discover', 
    icon: MagnifyingGlassIcon, 
    activeIcon: MagnifyingGlassIconSolid 
  },
  { 
    name: 'Post', 
    href: '/post', 
    icon: PlusIcon, 
    activeIcon: PlusIcon,
    isSpecial: true
  },
  { 
    name: 'Liked', 
    href: '/liked', 
    icon: HeartIcon, 
    activeIcon: HeartIconSolid 
  },
  { 
    name: 'Profile', 
    href: '/profile', 
    icon: UserIcon, 
    activeIcon: UserIconSolid 
  }
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const IconComponent = isActive ? item.activeIcon : item.icon

            if (item.isSpecial) {
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex flex-col items-center justify-center p-2"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600 mt-1">{item.name}</span>
                </Link>
              )
            }

            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex flex-col items-center justify-center p-2 min-w-[60px]"
              >
                <IconComponent className={`w-6 h-6 ${
                  isActive ? 'text-green-600' : 'text-gray-400'
                }`} />
                <span className={`text-xs mt-1 ${
                  isActive ? 'text-green-600 font-medium' : 'text-gray-400'
                }`}>
                  {item.name}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
