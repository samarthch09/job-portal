import React from 'react'
import { InfinitySpin } from 'react-loader-spinner'

export function PageLoader({ label = 'Loading resources, hold tight…' }) {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-gray-50">
      <InfinitySpin width="200" color="#5b34f0" />
      <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-gray-400">{label}</p>
    </div>
  )
}

export function JobCardSkeleton() {
  return (
    <div className="m-3 w-full rounded-2xl border border-gray-100 bg-white p-5 shadow-card md:w-[360px]">
      <div className="mb-4 flex items-center gap-3">
        <div className="skeleton h-14 w-14 rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="skeleton h-3 w-1/2 rounded" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-5/6 rounded" />
      </div>
      <div className="mt-5 flex items-center justify-between">
        <div className="skeleton h-6 w-20 rounded-full" />
        <div className="skeleton h-9 w-28 rounded-lg" />
      </div>
    </div>
  )
}

export function JobCardSkeletonGrid({ count = 6 }) {
  return (
    <div className="flex w-full flex-wrap items-stretch justify-center py-4">
      {Array.from({ length: count }).map((_, i) => (
        <JobCardSkeleton key={i} />
      ))}
    </div>
  )
}
