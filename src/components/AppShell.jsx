import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, ShoppingCart, User, Menu, X, Heart } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from './Button'

export default function AppShell({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { state } = useApp()
  const location = useLocation()

  const cartItemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-sm border-b">
        <nav className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/feed" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">ArtisanConnect</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link 
                to="/feed" 
                className={`text-sm font-medium transition-colors ${
                  location.pathname === '/feed' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Discover
              </Link>
              <Link 
                to="/dashboard" 
                className={`text-sm font-medium transition-colors ${
                  location.pathname === '/dashboard' ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                For Artisans
              </Link>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search artisans..."
                  className="pl-10 pr-4 py-2 bg-bg border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>
              <Link to="/cart" className="relative">
                <Button variant="icon">
                  <ShoppingCart className="w-5 h-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Button>
              </Link>
              <Button variant="icon">
                <User className="w-5 h-5" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t animate-fade-in">
              <div className="flex flex-col space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search artisans..."
                    className="w-full pl-10 pr-4 py-2 bg-bg border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <Link 
                  to="/feed" 
                  className="text-text-secondary hover:text-text-primary font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Discover
                </Link>
                <Link 
                  to="/dashboard" 
                  className="text-text-secondary hover:text-text-primary font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  For Artisans
                </Link>
                <div className="flex items-center space-x-4 pt-2">
                  <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="relative">
                    <Button variant="icon">
                      <ShoppingCart className="w-5 h-5" />
                      {cartItemCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {cartItemCount}
                        </span>
                      )}
                    </Button>
                  </Link>
                  <Button variant="icon">
                    <User className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t mt-auto">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-accent rounded-md flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-text-primary">ArtisanConnect</span>
              </div>
              <p className="text-sm text-text-secondary">
                Discover and support local artistry, delivered.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Platform</h4>
              <div className="space-y-2 text-sm text-text-secondary">
                <Link to="/feed" className="block hover:text-text-primary">Discover</Link>
                <Link to="/dashboard" className="block hover:text-text-primary">For Artisans</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Support</h4>
              <div className="space-y-2 text-sm text-text-secondary">
                <a href="#" className="block hover:text-text-primary">Help Center</a>
                <a href="#" className="block hover:text-text-primary">Contact Us</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Subscription Plans</h4>
              <div className="space-y-2 text-sm text-text-secondary">
                <div>Explorer - $10/month</div>
                <div>Connoisseur - $25/month</div>
                <div>Patron - $50/month</div>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-text-secondary">
            © 2024 ArtisanConnect. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}