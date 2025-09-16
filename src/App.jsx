import React, { useState } from 'react'
import Header from './components/Header'
import DiscoveryFeed from './components/DiscoveryFeed'
import ProductModal from './components/ProductModal'
import ArtisanDashboard from './components/ArtisanDashboard'
import UserOnboarding from './components/UserOnboarding'

function App() {
  const [currentView, setCurrentView] = useState('feed')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isOnboarded, setIsOnboarded] = useState(false)
  const [userPreferences, setUserPreferences] = useState([])

  const handleProductSelect = (product) => {
    setSelectedProduct(product)
  }

  const handleCloseModal = () => {
    setSelectedProduct(null)
  }

  const handleOnboardingComplete = (preferences) => {
    setUserPreferences(preferences)
    setIsOnboarded(true)
  }

  if (!isOnboarded) {
    return <UserOnboarding onComplete={handleOnboardingComplete} />
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentView === 'feed' && (
          <DiscoveryFeed 
            onProductSelect={handleProductSelect}
            userPreferences={userPreferences}
          />
        )}
        
        {currentView === 'dashboard' && <ArtisanDashboard />}
      </main>

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={handleCloseModal}
        />
      )}
    </div>
  )
}

export default App