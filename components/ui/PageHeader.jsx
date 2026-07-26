import React from 'react'

export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <div className="w-full border-b border-gray-100 bg-white px-4 py-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          {eyebrow && (
            <p className="mb-1 text-xs font-bold uppercase tracking-widest text-brand-500">{eyebrow}</p>
          )}
          <h1 className="text-2xl font-extrabold text-gray-900 md:text-3xl">{title}</h1>
          {description && <p className="mt-1 text-sm text-gray-500">{description}</p>}
        </div>
        {children}
      </div>
    </div>
  )
}
