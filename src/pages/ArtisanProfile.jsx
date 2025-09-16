import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Calendar } from 'lucide-react'
import Card from '../components/Card'
import FeedItem from '../components/FeedItem'
import { useApp } from '../context/AppContext'

export default function ArtisanProfile() {
  const { id } = useParams()
  const { state } = useApp()
  
  const artisan = state.artisans.find(a => a.id === parseInt(id))
  const artisanProducts = state.products.filter(p => p.artisanId === parseInt(id))

  if (!artisan) {
    return <div className="container py-8">Artisan not found</div>
  }

  return (
    <div className="container py-6 sm:py-8">
      <Link 
        to="/feed" 
        className="inline-flex items-center text-text-secondary hover:text-text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Discovery
      </Link>

      {/* Artisan Header */}
      <Card className="p-6 sm:p-8 mb-8">
        <div className="flex flex-col sm:flex-row gap-6">
          <img 
            src={artisan.avatar} 
            alt={artisan.name}
            className="w-32 h-32 rounded-full object-cover mx-auto sm:mx-0"
          />
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-3xl font-bold text-text-primary mb-2">{artisan.name}</h1>
            <h2 className="text-xl text-accent font-medium mb-4">{artisan.studioName}</h2>
            <p className="text-text-secondary mb-4">{artisan.bio}</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-text-secondary">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                {artisan.location}
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Member since 2023
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Artisan Story */}
      <Card className="p-6 sm:p-8 mb-8">
        <h2 className="text-2xl font-bold text-text-primary mb-6">My Story</h2>
        <p className="text-text-secondary leading-relaxed">
          {artisan.storyContent}
        </p>
        
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-text-primary mb-3">Craft Specialties</h3>
          <div className="flex flex-wrap gap-2">
            {artisan.craftTypes.map((craft) => (
              <span 
                key={craft}
                className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-lg font-medium"
              >
                {craft.charAt(0).toUpperCase() + craft.slice(1)}
              </span>
            ))}
          </div>
        </div>
      </Card>

      {/* Products */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-text-primary mb-6">
          Products ({artisanProducts.length})
        </h2>
        
        {artisanProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {artisanProducts.map((product) => (
              <FeedItem key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-text-secondary">No products available yet.</p>
          </Card>
        )}
      </div>
    </div>
  )
}