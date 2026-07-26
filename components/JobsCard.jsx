import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { HiOutlineArrowRight, HiOutlineClock, HiOutlineCurrencyDollar } from 'react-icons/hi'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

function formatSalary(salary) {
  if (salary === undefined || salary === null) return '—'
  return `$${Number(salary).toLocaleString()}`
}

function daysLeft(deadline) {
  if (!deadline) return null
  const diff = Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000)
  return diff
}

export default function JobsCard({ job, posted }) {
  const router = useRouter()
  const remaining = daysLeft(job?.job_deadline)

  return (
    <div className="group m-3 flex w-full flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:w-[360px]">
      <div className="mb-4 flex items-center gap-3">
        <Image
          width={52}
          height={52}
          className="rounded-full ring-2 ring-brand-50"
          src="https://xsgames.co/randomusers/avatar.php?g=male"
          alt={job?.user?.name || 'employer avatar'}
        />
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-gray-900">{job?.title}</h3>
          <p className="truncate text-xs text-gray-500">{job?.company}</p>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge tone="brand">{job?.job_type || 'N/A'}</Badge>
        {job?.job_category && <Badge tone="gray">{job.job_category}</Badge>}
        {remaining !== null && (
          <Badge tone={remaining <= 3 ? 'red' : 'amber'}>
            <HiOutlineClock className="text-sm" />
            {remaining > 0 ? `${remaining}d left` : 'Closing'}
          </Badge>
        )}
      </div>

      <div className="mb-5 flex items-center gap-1.5 text-sm font-semibold text-gray-800">
        <HiOutlineCurrencyDollar className="text-lg text-brand-500" />
        {formatSalary(job?.salary)} <span className="font-normal text-gray-400">/ month</span>
      </div>

      <Button
        variant="secondary"
        className="mt-auto w-full justify-between"
        icon={undefined}
        onClick={() =>
          posted
            ? router.push(`/frontend/detailPostedJob/${job?._id}`)
            : router.push(`/frontend/jobDetails/${job?._id}`)
        }
      >
        {posted ? 'View Applications' : 'View Details'}
        <HiOutlineArrowRight className="text-base transition-transform group-hover:translate-x-1" />
      </Button>
    </div>
  )
}
