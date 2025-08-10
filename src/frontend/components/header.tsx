'use client'

import { ShoppingCart } from 'lucide-react'
import { Wordmark } from './wordmark'

export const Header = () => {
  const handleCartClick = () => {
    // TODO: Implement side panel
  }

  return (
    <header className="">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left - Collections Link */}
          <div className="flex items-center">
            <a 
              href="/collections" 
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Collections
            </a>
          </div>

          {/* Center - Wordmark */}
          <div className="flex items-center">
            <Wordmark />
          </div>

          {/* Right - Cart */}
          <div className="flex items-center">
            <button 
              onClick={handleCartClick}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
} 