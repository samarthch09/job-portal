import React from 'react'
import { HiOutlineInboxStack } from 'react-icons/hi2'

export default function EmptyState({
  icon: Icon = HiOutlineInboxStack,
  title = 'Nothing here yet',
  description = '',
  action = null,
}) {
  return (
    <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white/60 px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-500">
        <Icon className="text-2xl" />
      </div>
      <h3 className="text-base font-semibold text-gray-800">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-gray-500">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
