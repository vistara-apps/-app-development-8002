import React from 'react'
import { Link } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import Card from './Card'
import Button from './Button'
import { useApp } from '../context/AppContext'

export default function FeedItem({ product }) {
  const { state, dispatch } = useApp()

  const addToCart = (e) => {
    e.preventDefault()
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        artisanName: product.artisanName,
        quantity: 1
      }
    })
  }

  return (
    <Link to={`/product/${product.id}`}>
      <Card variant="product" className="animate-slide-up">
        <div className="relative">
          <img 
            src={product.images[0]} 
            alt={product.name}
            className="w-full h-48 sm:h-56 md:h-64 object-cover"
          />
          <button className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
            <Heart className="w-4 h-4 text-text-secondary hover:text-red-500" />
          </button>
        </div>
        
        <div className="p-4 sm:p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-text-primary text-lg leading-tight">{product.name}</h3>
            <span className="text-lg font-bold text-accent ml-2">${product.price}</span>
          </div>
          
          <p className="text-sm text-text-secondary mb-3">by {product.artisanName}</p>
          
          <p className="text-sm text-text-secondary mb-4 line-clamp-2">
            {product.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {product.tags.slice(0, 3).map((tag) => (
              <span 
                key={tag}
                className="px-2 py-1 bg-gray-100 text-text-secondary text-xs rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
          
          <Button 
            onClick={addToCart}
            className="w-full"
            size="sm"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </Card>
    </Link>
  )
}