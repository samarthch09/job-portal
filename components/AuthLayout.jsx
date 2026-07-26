import React from 'react'
import Image from 'next/image'
import NavBar from '@/components/NavBar'
import { HiBriefcase } from 'react-icons/hi2'

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <>
      <NavBar />
      <div className="flex min-h-screen w-full flex-col lg:flex-row">
        <div className="relative hidden w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-600 to-brand-900 p-12 text-white lg:flex lg:w-5/12">
          <div className="pt-16">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <HiBriefcase className="text-2xl" />
            </span>
            <h2 className="mt-8 max-w-xs text-3xl font-extrabold leading-tight">
              Your next opportunity is one application away.
            </h2>
            <p className="mt-4 max-w-xs text-sm text-brand-100">
              Track applications, bookmark roles, and manage postings — all in one clean dashboard.
            </p>
          </div>
          <div className="relative h-64 w-full opacity-90">
            <Image src="/intro.png" alt="" fill className="object-contain object-left-bottom" />
          </div>
        </div>

        <div className="flex w-full flex-1 items-center justify-center bg-gray-50 px-6 py-28">
          <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 shadow-card">
            <h1 className="text-xl font-bold tracking-tight text-gray-900 md:text-2xl">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
            <div className="mt-6">{children}</div>
          </div>
        </div>
      </div>
    </>
  )
}
