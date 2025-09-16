import React, { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import { mockProducts } from '../data/mockData'

const DiscoveryFeed = ({ onProductSelect, userPreferences }) => {
  const [products, setProducts] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call with loading
    setTimeout(() => {
      setProducts(mockProducts)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredProducts = products.filter(product => {
    if (filter === 'all') return true
    return product.craftType.toLowerCase().includes(filter.toLowerCase())
  })

  const filterOptions = [
    { value: 'all', label: 'All Crafts' },
    { value: 'pottery', label: 'Pottery' },
    { value: 'jewelry', label: 'Jewelry' },
    { value: 'textile', label: 'Textiles' },
    { value: 'wood', label: 'Woodwork' }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto"></div>
          <p className="mt-4 text-text-secondary">Discovering amazing local artisans...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl p-6 sm:p-8 text-center">
        <h1 className="text-2xl sm:text-4xl font-bold text-primary mb-4">
          Discover Local Artistry
        </h1>
        <p className="text-text-secondary text-sm sm:text-lg max-w-2xl mx-auto">
          Handcrafted with love by talented artisans in your community. 
          Every piece tells a story.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 sm:gap-4">
        {filterOptions.map(option => (
          <button
            key={option.value}
            onClick={() => setFilter(option.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === option.value
                ? 'bg-accent text-white'
                : 'bg-surface text-text-secondary hover:bg-accent/10 hover:text-accent'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.productId}
            product={product}
            onClick={() => onProductSelect(product)}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary">No products found for this filter.</p>
        </div>
      )}
    </div>
  )
}

export default DiscoveryFeed