import React from 'react'

const TONES = {
  brand: 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100',
  gray: 'bg-gray-100 text-gray-700 ring-1 ring-inset ring-gray-200',
  green: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-100',
  red: 'bg-red-50 text-red-600 ring-1 ring-inset ring-red-100',
  amber: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-100',
}

export default function Badge({ children, tone = 'brand', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

export function statusTone(status) {
  if (status === 'approved' || status === 'accepted') return 'green'
  if (status === 'rejected') return 'red'
  return 'amber'
}
