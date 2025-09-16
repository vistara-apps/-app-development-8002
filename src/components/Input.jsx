import React from 'react'

export default function Input({ 
  label,
  type = 'text',
  variant = 'text',
  className = '',
  ...props 
}) {
  const baseClasses = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent'
  
  const variantClasses = {
    text: '',
    textarea: 'min-h-[100px] resize-y',
    select: ''
  }

  const Component = variant === 'textarea' ? 'textarea' : variant === 'select' ? 'select' : 'input'

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-text-primary mb-2">
          {label}
        </label>
      )}
      <Component 
        type={variant === 'select' ? undefined : type}
        className={`${baseClasses} ${variantClasses[variant]}`}
        {...props}
      />
    </div>
  )
}