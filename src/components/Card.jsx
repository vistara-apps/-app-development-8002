import React from 'react'

const variants = {
  product: 'overflow-hidden hover:shadow-lg transition-shadow',
  artisan: 'p-6',
  stat: 'p-6 text-center'
}

export default function Card({ 
  children, 
  variant = 'product', 
  className = '', 
  ...props 
}) {
  const baseClasses = 'bg-surface rounded-lg shadow-md'
  
  return (
    <div 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}