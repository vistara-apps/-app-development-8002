import React from 'react'
import { Menu, Search, User, Bell } from 'lucide-react'

const Header = ({ currentView, setCurrentView }) => {
  return (
    <header className="bg-surface shadow-sm border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-xl sm:text-2xl font-bold text-primary">
              ArtisanConnect
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => setCurrentView('feed')}
              className={`text-sm font-medium transition-colors ${
                currentView === 'feed' ? 'text-accent' : 'text-text-secondary hover:text-primary'
              }`}
            >
              Discover
            </button>
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`text-sm font-medium transition-colors ${
                currentView === 'dashboard' ? 'text-accent' : 'text-text-secondary hover:text-primary'
              }`}
            >
              Artisan Hub
            </button>
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-4 hidden sm:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
              <input
                type="text"
                placeholder="Search artisans, crafts, styles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm"
              />
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-text-secondary hover:text-primary transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-text-secondary hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button className="md:hidden p-2 text-text-secondary hover:text-primary transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="sm:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search artisans, crafts..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header