import React from 'react'

const variants = {
  primary: 'bg-accent hover:bg-accent/90 text-white font-medium',
  secondary: 'bg-gray-100 hover:bg-gray-200 text-text-primary font-medium',
  outline: 'border border-gray-300 hover:bg-gray-50 text-text-primary font-medium',
  icon: 'p-2 hover:bg-gray-100 text-text-secondary hover:text-text-primary'
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '', 
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:opacity-50'
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  }

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}