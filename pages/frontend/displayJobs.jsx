import useSWRInfinite from 'swr/infinite'
import { get_job } from '@/Services/job'
import React, { useMemo, useState } from 'react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import JobsCard from '@/components/JobsCard'
import PageHeader from '@/components/ui/PageHeader'
import { Input } from '@/components/ui/Field'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'
import { JobCardSkeletonGrid } from '@/components/ui/Loader'
import { HiOutlineSearch } from 'react-icons/hi'

const PAGE_SIZE = 20
const fetcher = (pageIndex) => get_job(pageIndex + 1, PAGE_SIZE)

export default function DisplayJobs() {
  const [search, setSearch] = useState('')
  const [jobType, setJobType] = useState('all')

  const { data, size, setSize, isValidating, isLoading } = useSWRInfinite(
    (index) => `/api/job/getAllJobs?page=${index + 1}&limit=${PAGE_SIZE}`,
    fetcher
  )

  const jobs = data ? [].concat(...data.map((d) => d?.data || [])) : []
  const isLoadingMore = isValidating && size > 0 && data && typeof data[size - 1] === 'undefined'
  const isReachingEnd = data && data[data.length - 1]?.data?.length < PAGE_SIZE

  const jobTypes = useMemo(() => {
    const types = new Set(jobs.map((j) => j?.job_type).filter(Boolean))
    return ['all', ...Array.from(types)]
  }, [jobs])

  const filteredJobs = useMemo(() => {
    const q = search.toUpperCase().trim()
    return jobs.filter((job) => {
      const matchesQuery =
        !q ||
        job?.title?.toUpperCase().includes(q) ||
        job?.company?.toUpperCase().includes(q) ||
        job?.job_category?.toUpperCase().includes(q)
      const matchesType = jobType === 'all' || job?.job_type === jobType
      return matchesQuery && matchesType
    })
  }, [jobs, search, jobType])

  const handleScroll = React.useCallback(() => {
    if (
      window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 500 &&
      !isLoadingMore &&
      !isReachingEnd
    ) {
      setSize(size + 1)
    }
  }, [isLoadingMore, isReachingEnd, setSize, size])

  React.useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  return (
    <>
      <NavBar />
      <div className="w-full pt-20">
        <PageHeader eyebrow="Browse" title="Available jobs" description={`${filteredJobs.length} of ${jobs.length} loaded roles match your filters`} />

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center md:px-10">
          <div className="relative flex-1">
            <HiOutlineSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-gray-400" />
            <Input
              id="search"
              placeholder="Search by title, company or category…"
              className="pl-9"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {jobTypes.map((type) => (
              <button
                key={type}
                onClick={() => setJobType(type)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  jobType === type
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-gray-200 text-gray-600 hover:border-brand-300 hover:text-brand-700'
                }`}
              >
                {type === 'all' ? 'All types' : type}
              </button>
            ))}
          </div>
        </div>

        <div className="flex w-full flex-col items-center justify-center px-2 pb-16 md:px-8">
          {isLoading ? (
            <JobCardSkeletonGrid />
          ) : filteredJobs.length > 0 ? (
            <div className="flex w-full flex-wrap items-stretch justify-center">
              {filteredJobs.map((job) => (
                <JobsCard job={job} key={job?._id} />
              ))}
            </div>
          ) : (
            <EmptyState title="No jobs found" description="Try a different search term or clear your filters." />
          )}

          {isLoadingMore && <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gray-400">Loading more jobs…</p>}
          {isReachingEnd && jobs.length > 0 && (
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gray-400">You&apos;ve reached the end</p>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}
