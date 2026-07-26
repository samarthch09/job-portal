import React from 'react'

const baseInput =
  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition-colors duration-150 outline-none focus:ring-4'

function fieldClasses(error) {
  return `${baseInput} ${
    error
      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
      : 'border-gray-200 focus:border-brand-500 focus:ring-brand-100'
  }`
}

export function Label({ children, htmlFor, required }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-gray-800">
      {children} {required && <span className="text-brand-500">*</span>}
    </label>
  )
}

export function ErrorText({ children }) {
  if (!children) return null
  return <p className="mt-1.5 text-xs font-medium text-red-500">{children}</p>
}

export function Input({ label, error, required, className = '', ...rest }) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <Label htmlFor={rest.id} required={required}>
          {label}
        </Label>
      )}
      <input className={fieldClasses(error)} {...rest} />
      <ErrorText>{error}</ErrorText>
    </div>
  )
}

export function Textarea({ label, error, required, className = '', rows = 4, ...rest }) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <Label htmlFor={rest.id} required={required}>
          {label}
        </Label>
      )}
      <textarea rows={rows} className={`${fieldClasses(error)} resize-none`} {...rest} />
      <ErrorText>{error}</ErrorText>
    </div>
  )
}

export const selectStyles = {
  control: (base, state) => ({
    ...base,
    borderRadius: '0.75rem',
    padding: '0.2rem 0.25rem',
    borderColor: state.isFocused ? '#5b34f0' : '#e5e7eb',
    boxShadow: state.isFocused ? '0 0 0 4px rgba(91,52,240,0.10)' : 'none',
    '&:hover': { borderColor: '#5b34f0' },
    fontSize: '0.875rem',
  }),
  option: (base, state) => ({
    ...base,
    fontSize: '0.875rem',
    backgroundColor: state.isSelected ? '#5b34f0' : state.isFocused ? '#f1f0ff' : 'white',
    color: state.isSelected ? 'white' : '#111827',
  }),
  menu: (base) => ({ ...base, zIndex: 30 }),
}
