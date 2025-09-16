import React, { useState } from 'react'
import { Check } from 'lucide-react'

const UserOnboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1)
  const [selectedPreferences, setSelectedPreferences] = useState([])

  const craftTypes = [
    'Pottery & Ceramics',
    'Jewelry & Accessories',
    'Textiles & Clothing',
    'Woodworking',
    'Metalwork',
    'Glass Art',
    'Leather Goods',
    'Paper & Stationery',
    'Candles & Soaps',
    'Home Decor'
  ]

  const styles = [
    'Modern & Minimalist',
    'Rustic & Traditional',
    'Bohemian & Eclectic',
    'Industrial & Urban',
    'Vintage & Retro',
    'Natural & Organic'
  ]

  const priceRanges = [
    'Under $25',
    '$25 - $50',
    '$50 - $100',
    '$100 - $200',
    'Over $200'
  ]

  const handlePreferenceToggle = (preference) => {
    setSelectedPreferences(prev => 
      prev.includes(preference)
        ? prev.filter(p => p !== preference)
        : [...prev, preference]
    )
  }

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    } else {
      onComplete(selectedPreferences)
    }
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
                What crafts interest you?
              </h2>
              <p className="text-text-secondary text-sm sm:text-base">
                Select the types of artisan goods you'd love to discover
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {craftTypes.map((craft) => (
                <button
                  key={craft}
                  onClick={() => handlePreferenceToggle(craft)}
                  className={`p-4 text-left rounded-lg border-2 transition-all ${
                    selectedPreferences.includes(craft)
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-gray-200 hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm sm:text-base">{craft}</span>
                    {selectedPreferences.includes(craft) && (
                      <Check className="w-5 h-5 text-accent" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
                What's your style?
              </h2>
              <p className="text-text-secondary text-sm sm:text-base">
                Choose the aesthetic styles that speak to you
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {styles.map((style) => (
                <button
                  key={style}
                  onClick={() => handlePreferenceToggle(style)}
                  className={`p-4 text-left rounded-lg border-2 transition-all ${
                    selectedPreferences.includes(style)
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-gray-200 hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm sm:text-base">{style}</span>
                    {selectedPreferences.includes(style) && (
                      <Check className="w-5 h-5 text-accent" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
                What's your budget?
              </h2>
              <p className="text-text-secondary text-sm sm:text-base">
                Select your preferred price ranges for artisan goods
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {priceRanges.map((range) => (
                <button
                  key={range}
                  onClick={() => handlePreferenceToggle(range)}
                  className={`p-4 text-left rounded-lg border-2 transition-all ${
                    selectedPreferences.includes(range)
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-gray-200 hover:border-accent/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm sm:text-base">{range}</span>
                    {selectedPreferences.includes(range) && (
                      <Check className="w-5 h-5 text-accent" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4 mb-4">
            {[1, 2, 3].map((stepNumber) => (
              <div
                key={stepNumber}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm ${
                  stepNumber <= step
                    ? 'bg-accent text-white'
                    : 'bg-gray-200 text-text-secondary'
                }`}
              >
                {stepNumber}
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-surface rounded-xl p-6 sm:p-8 shadow-lg">
          {renderStep()}
          
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100">
            <div className="text-sm text-text-secondary">
              Step {step} of 3
            </div>
            <button
              onClick={handleNext}
              disabled={selectedPreferences.length === 0}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              {step === 3 ? 'Complete Setup' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserOnboarding