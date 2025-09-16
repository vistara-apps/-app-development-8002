import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, ShoppingCart, ArrowLeft, MapPin, Calendar } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import { useApp } from '../context/AppContext'

export default function ProductDetail() {
  const { id } = useParams()
  const { state, dispatch } = useApp()
  const [quantity, setQuantity] = useState(1)
  
  const product = state.products.find(p => p.id === parseInt(id))
  const artisan = state.artisans.find(a => a.id === product?.artisanId)

  if (!product || !artisan) {
    return <div className="container py-8">Product not found</div>
  }

  const addToCart = () => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        artisanName: product.artisanName,
        quantity
      }
    })
  }

  return (
    <div className="container py-6 sm:py-8">
      {/* Back Button */}
      <Link 
        to="/feed" 
        className="inline-flex items-center text-text-secondary hover:text-text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Discovery
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative rounded-lg overflow-hidden bg-gray-100">
            <img 
              src={product.images[0]} 
              alt={product.name}
              className="w-full h-96 sm:h-[500px] object-cover"
            />
            <button className="absolute top-4 right-4 p-3 bg-white/90 rounded-full hover:bg-white transition-colors">
              <Heart className="w-5 h-5 text-text-secondary hover:text-red-500" />
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              {product.name}
            </h1>
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-3xl font-bold text-accent">${product.price}</span>
              <span className="text-sm text-text-secondary">
                {product.inventory} available
              </span>
            </div>
            <p className="text-text-secondary leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span 
                key={tag}
                className="px-3 py-1 bg-gray-100 text-text-secondary text-sm rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Quantity & Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-text-primary">Quantity:</label>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-2 border-x border-gray-300">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.inventory, quantity + 1))}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={addToCart} size="lg" className="flex-1">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button variant="outline" size="lg" className="flex-1">
                Buy Now
              </Button>
            </div>
          </div>

          {/* Pickup Information */}
          <Card className="p-6">
            <h3 className="font-semibold text-text-primary mb-4">Pickup Information</h3>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-text-secondary">
                <MapPin className="w-4 h-4 mr-3 text-accent" />
                Available for pickup in {artisan.location}
              </div>
              <div className="flex items-center text-sm text-text-secondary">
                <Calendar className="w-4 h-4 mr-3 text-accent" />
                Flexible pickup times available
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Artisan Information */}
      <div className="mt-12 lg:mt-16">
        <h2 className="text-2xl font-bold text-text-primary mb-6">Meet the Artisan</h2>
        <Card className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <img 
              src={artisan.avatar} 
              alt={artisan.name}
              className="w-24 h-24 rounded-full object-cover mx-auto sm:mx-0"
            />
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                {artisan.name}
              </h3>
              <p className="text-accent font-medium mb-3">{artisan.studioName}</p>
              <p className="text-text-secondary mb-4">{artisan.bio}</p>
              <p className="text-sm text-text-secondary leading-relaxed">
                {artisan.storyContent}
              </p>
            </div>
            <Link to={`/artisan/${artisan.id}`}>
              <Button variant="outline">
                View Profile
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Related Products */}
      <div className="mt-12 lg:mt-16">
        <h2 className="text-2xl font-bold text-text-primary mb-6">More from this Artisan</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.products
            .filter(p => p.artisanId === product.artisanId && p.id !== product.id)
            .map(relatedProduct => (
              <Card key={relatedProduct.id} className="overflow-hidden">
                <Link to={`/product/${relatedProduct.id}`}>
                  <img 
                    src={relatedProduct.images[0]} 
                    alt={relatedProduct.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-text-primary mb-2">{relatedProduct.name}</h3>
                    <span className="text-accent font-bold">${relatedProduct.price}</span>
                  </div>
                </Link>
              </Card>
            ))}
        </div>
      </div>
    </div>
  )
}