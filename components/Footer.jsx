import React from 'react'
import Link from 'next/link'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { HiBriefcase } from 'react-icons/hi2'

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
            <HiBriefcase className="text-base" />
          </span>
          <span className="text-sm font-bold tracking-wide text-gray-800">
            JOB<span className="text-brand-600">PORTAL</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-brand-600">Home</Link>
          <Link href="/frontend/displayJobs" className="hover:text-brand-600">Browse Jobs</Link>
          <Link href="/frontend/postAJob" className="hover:text-brand-600">Post a Job</Link>
          <Link href="/frontend/dashboard" className="hover:text-brand-600">Dashboard</Link>
        </div>

        <div className="flex items-center gap-4 text-gray-400">
          <a href="https://www.github.com/Abdullah-moiz" target="_blank" rel="noreferrer" className="hover:text-brand-600" aria-label="GitHub">
            <FiGithub className="text-lg" />
          </a>
          <a href="#" className="hover:text-brand-600" aria-label="LinkedIn">
            <FiLinkedin className="text-lg" />
          </a>
          <a href="mailto:hello@example.com" className="hover:text-brand-600" aria-label="Email">
            <FiMail className="text-lg" />
          </a>
        </div>
      </div>
      <p className="border-t border-gray-50 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Job Portal — built by Abdullah Moiz. All rights reserved.
      </p>
    </footer>
  )
}
