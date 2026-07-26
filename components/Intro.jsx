import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import { HiOutlineSearch } from 'react-icons/hi'
import { BsFillBookmarkFill } from 'react-icons/bs'
import { useSelector } from 'react-redux'
import JobsCard from './JobsCard'
import EmptyState from '@/components/ui/EmptyState'
import Button from '@/components/ui/Button'
import { JobCardSkeletonGrid } from '@/components/ui/Loader'

const SUGGESTED_TAGS = ['Software', 'Marketing', 'UI/UX Design', 'Finance', 'Customer Support']

export default function Intro() {
  const [search, setSearch] = useState('')
  const jobData = useSelector((state) => state.Job.JobData)
  const [doneSearch, setDoneSearch] = useState(false)

  const filterJobs = useMemo(() => {
    if (!doneSearch) return []
    const q = search?.toUpperCase().trim()
    return jobData?.filter((job) => {
      const category = job?.job_category?.toUpperCase() || ''
      const title = job?.title?.toUpperCase() || ''
      const company = job?.company?.toUpperCase() || ''
      return category.includes(q) || title.includes(q) || company.includes(q)
    })
  }, [doneSearch, search, jobData])

  const handleSearch = (e) => {
    e.preventDefault()
    setDoneSearch(true)
  }

  const jobCount = jobData?.length ?? 0

  return (
    <>
      <div className="flex w-full flex-wrap items-center justify-center bg-gradient-to-b from-brand-50 to-white py-24 lg:justify-start">
        <div className="my-2 flex h-full w-full flex-col items-center justify-center px-4 sm:p-2 md:w-3/6 md:items-start md:justify-start md:p-16 lg:p-20">
          <span className="mb-4 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
            {jobCount}+ open roles
          </span>
          <h1 className="mb-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl md:text-6xl">
            Find the <span className="text-brand-600">right job.</span>
          </h1>
          <p className="mb-10 max-w-md text-sm text-gray-500 md:text-base">
            Search live openings from real companies, apply in a couple of clicks, and track every
            application from one dashboard.
          </p>
          <form
            onSubmit={handleSearch}
            className="mb-6 flex w-full flex-col items-center gap-2 rounded-2xl border border-gray-100 bg-white p-2 shadow-card sm:flex-row"
          >
            <HiOutlineSearch className="ml-2 hidden text-xl text-brand-500 sm:flex" />
            <input
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search by title, company or category…"
              className="h-full w-full flex-1 bg-transparent px-2 py-2.5 text-sm outline-none"
            />
            <Button type="submit" className="w-full sm:w-auto">
              Search
            </Button>
          </form>
          <div className="flex w-full flex-wrap items-center justify-start gap-2 px-1">
            <div className="flex items-center gap-1.5 text-gray-500">
              <BsFillBookmarkFill className="text-brand-500" />
              <span className="text-sm font-semibold">Popular:</span>
            </div>
            {SUGGESTED_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSearch(tag)
                  setDoneSearch(true)
                }}
                className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        <div className="my-2 hidden h-full w-3/6 flex-col items-center justify-center p-20 lg:flex">
          <Image width={560} height={640} src="/intro.png" alt="Illustration of a job search" priority />
        </div>
      </div>

      {doneSearch && (
        <div className="w-full bg-gray-50 px-4 py-12">
          <h2 className="mb-2 text-center text-xl font-bold text-gray-800">
            {jobData === null ? 'Loading results…' : `Results for "${search}"`}
          </h2>
          <div className="flex w-full flex-wrap items-center justify-center py-2">
            {jobData === null ? (
              <JobCardSkeletonGrid count={3} />
            ) : Array.isArray(filterJobs) && filterJobs.length > 0 ? (
              filterJobs.map((job) => <JobsCard job={job} key={job?._id} />)
            ) : (
              <EmptyState
                title="No matching jobs"
                description="Try another keyword, or browse the full list of open roles."
                action={
                  <Button variant="secondary" onClick={() => (window.location.href = '/frontend/displayJobs')}>
                    Browse all jobs
                  </Button>
                }
              />
            )}
          </div>
        </div>
      )}
    </>
  )
}
