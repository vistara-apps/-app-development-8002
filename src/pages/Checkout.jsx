import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Clock } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import { useApp } from '../context/AppContext'

export default function Checkout() {
  const { state, dispatch } = useApp()
  const [pickupOption, setPickupOption] = useState('studio')
  const [selectedTime, setSelectedTime] = useState('')

  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.08
  const platformFee = subtotal * 0.075
  const total = subtotal + tax + platformFee

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate order placement
    dispatch({ type: 'CLEAR_CART' })
    alert('Order placed successfully! You will receive pickup instructions via email.')
  }

  const pickupLocations = [
    { id: 'studio', name: 'Artisan Studio', address: '123 Creative St, Portland, OR' },
    { id: 'hub1', name: 'Community Hub - Downtown', address: '456 Main St, Portland, OR' },
    { id: 'hub2', name: 'Community Hub - Eastside', address: '789 Division St, Portland, OR' }
  ]

  const timeSlots = [
    '9:00 AM - 11:00 AM',
    '11:00 AM - 1:00 PM',
    '1:00 PM - 3:00 PM',
    '3:00 PM - 5:00 PM',
    '5:00 PM - 7:00 PM'
  ]

  return (
    <div className="container py-6 sm:py-8">
      <Link 
        to="/cart" 
        className="inline-flex items-center text-text-secondary hover:text-text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Cart
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-8">Checkout</h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact Information */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-text-primary mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="First Name" required />
                <Input label="Last Name" required />
                <Input label="Email" type="email" required className="sm:col-span-2" />
                <Input label="Phone" type="tel" required className="sm:col-span-2" />
              </div>
            </Card>

            {/* Pickup Options */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-text-primary mb-4">
                <MapPin className="w-5 h-5 inline mr-2" />
                Pickup Location
              </h2>
              <div className="space-y-3 mb-6">
                {pickupLocations.map((location) => (
                  <label key={location.id} className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="pickup"
                      value={location.id}
                      checked={pickupOption === location.id}
                      onChange={(e) => setPickupOption(e.target.value)}
                      className="mt-1"
                    />
                    <div>
                      <div className="font-medium text-text-primary">{location.name}</div>
                      <div className="text-sm text-text-secondary">{location.address}</div>
                    </div>
                  </label>
                ))}
              </div>

              <h3 className="text-md font-semibold text-text-primary mb-4">
                <Clock className="w-4 h-4 inline mr-2" />
                Pickup Time
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {timeSlots.map((slot) => (
                  <label key={slot} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="time"
                      value={slot}
                      checked={selectedTime === slot}
                      onChange={(e) => setSelectedTime(e.target.value)}
                    />
                    <span className="text-sm text-text-primary">{slot}</span>
                  </label>
                ))}
              </div>
            </Card>

            {/* Payment */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-text-primary mb-4">Payment Information</h2>
              <div className="space-y-4">
                <Input label="Card Number" placeholder="1234 5678 9012 3456" required />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Expiry Date" placeholder="MM/YY" required />
                  <Input label="CVV" placeholder="123" required />
                </div>
                <Input label="Cardholder Name" required />
              </div>
            </Card>

            <Button type="submit" size="lg" className="w-full">
              Place Order - ${total.toFixed(2)}
            </Button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-6">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {state.cart.map((item) => (
                <div key={item.productId} className="flex items-center space-x-3">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-text-primary truncate">{item.name}</h4>
                    <p className="text-xs text-text-secondary">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-medium text-text-primary">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <hr className="mb-4" />
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Subtotal</span>
                <span className="text-text-primary">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Tax</span>
                <span className="text-text-primary">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Platform Fee (7.5%)</span>
                <span className="text-text-primary">${platformFee.toFixed(2)}</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-text-primary">Total</span>
                <span className="text-accent">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-text-primary mb-2">Your Subscription</h3>
              <p className="text-xs text-text-secondary">
                {state.subscription === 'explorer' && 'Explorer Plan - $10/month'}
                {state.subscription === 'connoisseur' && 'Connoisseur Plan - $25/month'}
                {state.subscription === 'patron' && 'Patron Plan - $50/month'}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}