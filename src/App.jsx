import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import DiscoveryFeed from './pages/DiscoveryFeed'
import ProductDetail from './pages/ProductDetail'
import ArtisanProfile from './pages/ArtisanProfile'
import ArtisanDashboard from './pages/ArtisanDashboard'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Onboarding from './pages/Onboarding'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/feed" element={<DiscoveryFeed />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/artisan/:id" element={<ArtisanProfile />} />
          <Route path="/dashboard" element={<ArtisanDashboard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App