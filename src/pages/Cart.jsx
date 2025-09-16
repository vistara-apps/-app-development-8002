import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import { useApp } from '../context/AppContext'

export default function Cart() {
  const { state, dispatch } = useApp()

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      dispatch({ type: 'REMOVE_FROM_CART', payload: productId })
    } else {
      dispatch({
        type: 'UPDATE_CART_QUANTITY',
        payload: { productId, quantity: newQuantity }
      })
    }
  }

  const removeItem = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId })
  }

  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax

  if (state.cart.length === 0) {
    return (
      <div className="container py-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-text-primary mb-4">Your Cart</h1>
          <p className="text-text-secondary mb-8">Your cart is empty</p>
          <Link to="/feed">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-6 sm:py-8">
      <Link 
        to="/feed" 
        className="inline-flex items-center text-text-secondary hover:text-text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Continue Shopping
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-6">
            Shopping Cart ({state.cart.length} {state.cart.length === 1 ? 'item' : 'items'})
          </h1>

          <div className="space-y-4">
            {state.cart.map((item) => (
              <Card key={item.productId} className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full sm:w-24 h-48 sm:h-24 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-text-primary text-lg">{item.name}</h3>
                        <p className="text-text-secondary text-sm">by {item.artisanName}</p>
                        <p className="text-accent font-bold text-lg mt-2">${item.price}</p>
                      </div>
                      
                      <div className="flex items-center justify-between sm:items-end sm:flex-col gap-4">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="p-2 hover:bg-gray-100 transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-4 py-2 border-x border-gray-300">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="p-2 hover:bg-gray-100 transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-6">
            <h2 className="text-xl font-semibold text-text-primary mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-text-secondary">Subtotal</span>
                <span className="text-text-primary">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Tax</span>
                <span className="text-text-primary">${tax.toFixed(2)}</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-text-primary">Total</span>
                <span className="text-accent">${total.toFixed(2)}</span>
              </div>
            </div>

            <Link to="/checkout" className="block">
              <Button size="lg" className="w-full">
                Proceed to Checkout
              </Button>
            </Link>
            
            <p className="text-xs text-text-secondary text-center mt-4">
              + 5-10% platform fee will be added at checkout
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}