import React from 'react'
import { ImSpinner8 } from 'react-icons/im'

const VARIANTS = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-300 shadow-sm shadow-brand-600/20',
  secondary:
    'bg-white text-brand-700 border border-brand-200 hover:bg-brand-50 focus-visible:ring-brand-200',
  outline:
    'bg-transparent text-white border border-white/70 hover:bg-white/10 focus-visible:ring-white/40',
  ghost:
    'bg-transparent text-gray-600 hover:bg-gray-100 focus-visible:ring-gray-200',
  danger:
    'bg-white text-red-600 border border-red-200 hover:bg-red-600 hover:text-white focus-visible:ring-red-200',
}

const SIZES = {
  sm: 'text-xs px-3 py-1.5 rounded-lg gap-1.5',
  md: 'text-sm px-4 py-2.5 rounded-xl gap-2',
  lg: 'text-base px-6 py-3 rounded-xl gap-2',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  icon: Icon,
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center font-semibold tracking-wide transition-all duration-200
        disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-4
        ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {loading && <ImSpinner8 className="animate-spin text-current" />}
      {!loading && Icon && <Icon className="text-current text-base" />}
      {children}
    </button>
  )
}
