import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import {
  HiOutlineLocationMarker,
  HiOutlineMail,
  HiOutlineOfficeBuilding,
  HiOutlineCurrencyDollar,
  HiOutlineUserGroup,
  HiOutlineCalendar,
  HiOutlineAcademicCap,
  HiOutlineBookmark,
  HiOutlineArrowRight,
} from 'react-icons/hi'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/router'
import { setMatchingJobDat } from '@/Utils/JobSlice'
import { get_specified_job } from '@/Services/job'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import { book_mark_job } from '@/Services/job/bookmark'
import { PageLoader } from '@/components/ui/Loader'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <Icon className="shrink-0 text-base text-brand-500" />
      <p className="text-sm font-semibold text-gray-800">{label}</p>
      <p className="truncate text-sm text-gray-500">{value}</p>
    </div>
  )
}

export default function JobDetails() {
  const router = useRouter()
  const dispatch = useDispatch()
  const { id } = router.query
  const JobData = useSelector((state) => state?.Job?.JobData)
  const matchingData = useSelector((state) => state?.Job?.matchingData)
  const user = useSelector((state) => state?.User?.userData)
  const [jobDetails, setJobDetails] = useState(null)

  const { data, error, isLoading } = useSWR(id ? `/get-specified-job-${id}` : null, () => get_specified_job(id))

  useEffect(() => {
    if (data) setJobDetails(data?.data)
  }, [data])

  if (error) toast.error('Failed to load job details')

  useEffect(() => {
    if (jobDetails) {
      const related = JobData?.filter((job) => job.job_category === jobDetails?.job_category && job._id !== jobDetails?._id)
      dispatch(setMatchingJobDat(related))
    }
  }, [jobDetails, JobData, dispatch])

  const handleApply = () => {
    if (!user) return toast.error('Please login first')
    router.push(`/frontend/applyJob/${id}`)
  }

  const handleBookMark = async () => {
    if (!user) return toast.error('Please login first')
    const res = await book_mark_job({ user: user?._id, job: jobDetails?._id })
    if (res?.success) toast.success(res.message)
    else toast.error(res?.message || 'Something went wrong')
  }

  return (
    <>
      {isLoading ? (
        <PageLoader />
      ) : (
        <>
          <NavBar />
          <div className="w-full pt-20">
            <div className="flex w-full flex-col items-center justify-center bg-gray-50 py-10 text-brand-600">
              <h1 className="text-2xl font-extrabold md:text-3xl">Job Details</h1>
            </div>

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 md:flex-row md:px-10">
              <div className="w-full rounded-2xl border border-gray-100 bg-white p-6 shadow-card md:w-2/3">
                <div className="mb-6 flex flex-col items-start justify-between gap-6 sm:flex-row">
                  <div className="flex items-center gap-4">
                    <Image
                      src="https://xsgames.co/randomusers/avatar.php?g=male"
                      alt="employer avatar"
                      width={64}
                      height={64}
                      className="rounded-full"
                    />
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">{jobDetails?.title}</h2>
                      <p className="text-sm text-gray-500">{jobDetails?.company}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Badge tone="brand">{jobDetails?.job_type}</Badge>
                        <Badge tone="gray">{jobDetails?.job_category}</Badge>
                      </div>
                    </div>
                  </div>

                  {jobDetails?.user?.email === user?.email ? (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-500">You can&apos;t apply to your own job</p>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleBookMark}
                        title="Save job"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-brand-600 transition-colors hover:bg-brand-50"
                      >
                        <HiOutlineBookmark className="text-xl" />
                      </button>
                      <Button onClick={handleApply} icon={HiOutlineArrowRight}>
                        Apply now
                      </Button>
                    </div>
                  )}
                </div>

                <div className="grid gap-x-8 gap-y-2 border-t border-gray-100 pt-5 sm:grid-cols-2">
                  <InfoRow icon={HiOutlineOfficeBuilding} label="Job poster" value={jobDetails?.user?.name} />
                  <InfoRow icon={HiOutlineMail} label="Email" value={jobDetails?.user?.email} />
                  <InfoRow icon={HiOutlineLocationMarker} label="Location" value="Rawalpindi" />
                  <InfoRow icon={HiOutlineCurrencyDollar} label="Salary" value={`$${jobDetails?.salary} / month`} />
                </div>

                <div className="mt-8 border-t border-gray-100 pt-6">
                  <h3 className="mb-2 text-base font-bold uppercase tracking-wide text-gray-800">Job description</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{jobDetails?.description}</p>
                </div>
              </div>

              <div className="w-full rounded-2xl border border-gray-100 bg-white p-6 shadow-card md:w-1/3">
                <h3 className="mb-4 text-base font-bold text-gray-900">Job summary</h3>
                <InfoRow icon={HiOutlineUserGroup} label="Vacancies" value={jobDetails?.job_vacancy} />
                <InfoRow icon={HiOutlineCalendar} label="Deadline" value={jobDetails?.job_deadline ? new Date(jobDetails.job_deadline).toLocaleDateString('en-GB') : '—'} />
                <InfoRow icon={HiOutlineAcademicCap} label="Experience" value={jobDetails?.job_experience} />
              </div>
            </div>

            <div className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-10">
              <h3 className="mb-4 text-xl font-bold text-gray-900">Related jobs</h3>
              {matchingData?.length ? (
                <div className="flex flex-wrap gap-4">
                  {matchingData.map((item) => (
                    <div key={item?._id} className="w-full rounded-2xl border border-gray-100 bg-white p-5 shadow-card sm:w-80">
                      <div className="mb-3 flex items-center gap-3">
                        <Image src="https://xsgames.co/randomusers/avatar.php?g=male" alt="employer avatar" width={48} height={48} className="rounded-full" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-gray-900">{item?.title}</p>
                          <p className="truncate text-xs text-gray-500">{item?.company}</p>
                        </div>
                      </div>
                      <div className="mb-4 flex flex-wrap gap-2">
                        <Badge tone="brand">{item?.job_type}</Badge>
                        <Badge tone="gray">${item?.salary}</Badge>
                      </div>
                      <Button variant="secondary" className="w-full" onClick={() => router.push(`/frontend/jobDetails/${item?._id}`)}>
                        View detail
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState title="No similar jobs available right now" />
              )}
            </div>
          </div>
          <Footer />
        </>
      )}
    </>
  )
}
