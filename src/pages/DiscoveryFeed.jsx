import React, { useState } from 'react'
import { Filter, Grid, List } from 'lucide-react'
import FeedItem from '../components/FeedItem'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'

const filterOptions = {
  craftType: ['ceramics', 'textiles', 'woodworking', 'jewelry', 'glass', 'leather'],
  priceRange: ['Under $25', '$25-$50', '$50-$100', 'Over $100'],
  sortBy: ['Recommended', 'Newest', 'Price: Low to High', 'Price: High to Low']
}

export default function DiscoveryFeed() {
  const { state } = useApp()
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState('grid')
  const [filters, setFilters] = useState({
    craftType: '',
    priceRange: '',
    sortBy: 'Recommended'
  })

  const filteredProducts = state.products.filter(product => {
    if (filters.craftType && !product.tags.includes(filters.craftType)) {
      return false
    }
    return true
  })

  return (
    <div className="container py-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">
            Discover Local Artistry
          </h1>
          <p className="text-text-secondary">
            Personalized recommendations based on your preferences
          </p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          
          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-accent text-white' : 'bg-white text-text-secondary hover:text-text-primary'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-accent text-white' : 'bg-white text-text-secondary hover:text-text-primary'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-surface rounded-lg shadow-sm border p-4 sm:p-6 mb-6 sm:mb-8 animate-slide-up">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Craft Type
              </label>
              <select
                value={filters.craftType}
                onChange={(e) => setFilters({ ...filters, craftType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                <option value="">All Types</option>
                {filterOptions.craftType.map(type => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Price Range
              </label>
              <select
                value={filters.priceRange}
                onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                <option value="">All Prices</option>
                {filterOptions.priceRange.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Sort By
              </label>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20"
              >
                {filterOptions.sortBy.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      <div className={`grid gap-6 ${
        viewMode === 'grid' 
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
          : 'grid-cols-1 max-w-4xl mx-auto'
      }`}>
        {filteredProducts.map((product) => (
          <FeedItem key={product.id} product={product} />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-8 sm:mt-12">
        <Button variant="outline" size="lg">
          Load More Products
        </Button>
      </div>
    </div>
  )
}