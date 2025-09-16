import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, ChevronRight } from 'lucide-react'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'

const craftTypes = [
  { id: 'ceramics', name: 'Ceramics & Pottery', emoji: '🏺' },
  { id: 'textiles', name: 'Textiles & Fiber', emoji: '🧶' },
  { id: 'woodworking', name: 'Woodworking', emoji: '🪵' },
  { id: 'jewelry', name: 'Jewelry & Metalwork', emoji: '💍' },
  { id: 'glass', name: 'Glasswork', emoji: '🔮' },
  { id: 'leather', name: 'Leather Goods', emoji: '👜' },
  { id: 'painting', name: 'Painting & Art', emoji: '🎨' },
  { id: 'sculpture', name: 'Sculpture', emoji: '🗿' }
]

const subscriptionPlans = [
  {
    id: 'explorer',
    name: 'Explorer',
    price: 10,
    features: ['Personalized discovery feed', 'Basic recommendations', 'Community access']
  },
  {
    id: 'connoisseur',
    name: 'Connoisseur',
    price: 25,
    features: ['Enhanced personalization', 'Early access to new artisans', 'Community event invites', 'Priority support']
  },
  {
    id: 'patron',
    name: 'Patron',
    price: 50,
    features: ['All Connoisseur benefits', 'Monthly curated item', 'Exclusive artisan access', 'VIP support']
  }
]

export default function Onboarding() {
  const [step, setStep] = useState(1)
  const [selectedPreferences, setSelectedPreferences] = useState([])
  const [selectedPlan, setSelectedPlan] = useState('explorer')
  const { dispatch } = useApp()
  const navigate = useNavigate()

  const togglePreference = (craftId) => {
    setSelectedPreferences(prev => 
      prev.includes(craftId) 
        ? prev.filter(id => id !== craftId)
        : [...prev, craftId]
    )
  }

  const handleComplete = () => {
    dispatch({ type: 'SET_PREFERENCES', payload: selectedPreferences })
    dispatch({ type: 'SET_SUBSCRIPTION', payload: selectedPlan })
    dispatch({ type: 'SET_USER', payload: { id: 1, name: 'Art Lover', email: 'user@example.com' } })
    navigate('/feed')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/10 to-primary/10 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-surface rounded-xl shadow-lg p-6 sm:p-8 animate-fade-in">
        {step === 1 && (
          <div className="text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-text-primary mb-4">
              Welcome to ArtisanConnect
            </h1>
            <p className="text-text-secondary text-lg mb-8">
              Discover and support local artistry, delivered to your door
            </p>
            <Button 
              onClick={() => setStep(2)}
              size="lg"
              className="w-full sm:w-auto"
            >
              Get Started
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              What kind of artistry interests you?
            </h2>
            <p className="text-text-secondary mb-6">
              Select your preferences to get personalized recommendations
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {craftTypes.map((craft) => (
                <button
                  key={craft.id}
                  onClick={() => togglePreference(craft.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedPreferences.includes(craft.id)
                      ? 'border-accent bg-accent/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-2">{craft.emoji}</div>
                  <div className="text-sm font-medium text-text-primary">{craft.name}</div>
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1"
              >
                Back
              </Button>
              <Button 
                onClick={() => setStep(3)}
                disabled={selectedPreferences.length === 0}
                className="flex-1"
              >
                Continue
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-4">
              Choose Your Plan
            </h2>
            <p className="text-text-secondary mb-6">
              Select a subscription that fits your discovery style
            </p>
            
            <div className="space-y-4 mb-8">
              {subscriptionPlans.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full p-6 rounded-lg border-2 text-left transition-all ${
                    selectedPlan === plan.id
                      ? 'border-accent bg-accent/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-text-primary">{plan.name}</h3>
                    <span className="text-xl font-bold text-accent">${plan.price}/month</span>
                  </div>
                  <ul className="space-y-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="text-sm text-text-secondary flex items-center">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1"
              >
                Back
              </Button>
              <Button 
                onClick={handleComplete}
                className="flex-1"
              >
                Start Discovering
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}