import React from 'react'
import { Heart, Star } from 'lucide-react'

const ProductCard = ({ product, onClick }) => {
  return (
    <div 
      className="card cursor-pointer transform hover:scale-105 transition-transform duration-200 animate-fade-in"
      onClick={onClick}
    >
      <div className="relative">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-48 sm:h-56 object-cover"
        />
        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
          <Heart className="w-4 h-4 text-text-secondary" />
        </button>
        {product.featured && (
          <div className="absolute top-3 left-3 bg-accent text-white px-2 py-1 rounded-md text-xs font-medium">
            Featured
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-text-primary text-sm sm:text-base line-clamp-2">
            {product.name}
          </h3>
          <span className="text-accent font-bold text-sm sm:text-lg ml-2">
            ${product.price}
          </span>
        </div>
        
        <p className="text-text-secondary text-xs sm:text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-xs font-medium">{product.rating}</span>
            <span className="text-xs text-text-secondary">({product.reviews})</span>
          </div>
          
          <div className="text-xs text-text-secondary">
            by {product.artisanName}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1 mt-2">
          {product.tags.slice(0, 2).map(tag => (
            <span
              key={tag}
              className="bg-gray-100 text-text-secondary px-2 py-1 rounded-md text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductCard