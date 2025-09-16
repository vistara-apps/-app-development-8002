import React, { useState } from 'react'
import { X, Heart, Star, MapPin, Calendar, Clock } from 'lucide-react'

const ProductModal = ({ product, onClose }) => {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [pickupLocation, setPickupLocation] = useState('')
  const [pickupDate, setPickupDate] = useState('')
  const [showPurchaseSuccess, setShowPurchaseSuccess] = useState(false)

  const handlePurchase = () => {
    setShowPurchaseSuccess(true)
    setTimeout(() => {
      setShowPurchaseSuccess(false)
      onClose()
    }, 2000)
  }

  if (showPurchaseSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-surface rounded-xl p-8 text-center max-w-md w-full animate-slide-up">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">✓</span>
            </div>
          </div>
          <h3 className="text-xl font-bold text-primary mb-2">Order Confirmed!</h3>
          <p className="text-text-secondary">
            Your order has been placed successfully. You'll receive pickup details via email.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-surface rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="sticky top-0 bg-surface border-b border-gray-100 p-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-primary">Product Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex space-x-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-accent' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-xl sm:text-2xl font-bold text-primary">{product.name}</h1>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Heart className="w-5 h-5 text-text-secondary" />
                </button>
              </div>
              
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-2xl font-bold text-accent">${product.price}</span>
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="font-medium">{product.rating}</span>
                  <span className="text-text-secondary">({product.reviews} reviews)</span>
                </div>
              </div>

              <p className="text-text-secondary leading-relaxed">{product.description}</p>
            </div>

            {/* Artisan Info */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-primary mb-2">Meet the Artisan</h3>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-sm">
                    {product.artisanName.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium">{product.artisanName}</p>
                  <p className="text-sm text-text-secondary">{product.studioName}</p>
                </div>
              </div>
            </div>

            {/* Purchase Options */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  Quantity
                </label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="input w-24"
                >
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Pickup Location
                </label>
                <select
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="input"
                  required
                >
                  <option value="">Select pickup location</option>
                  <option value="studio">Artisan Studio - {product.studioName}</option>
                  <option value="downtown">Downtown Community Hub</option>
                  <option value="market">Weekend Farmers Market</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Preferred Pickup Date
                </label>
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="input"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <button
                onClick={handlePurchase}
                disabled={!pickupLocation || !pickupDate}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Purchase & Schedule Pickup - ${(product.price * quantity).toFixed(2)}
              </button>
              <button className="w-full btn-outline">
                Add to Cart
              </button>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map(tag => (
                <span
                  key={tag}
                  className="bg-gray-100 text-text-secondary px-3 py-1 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal