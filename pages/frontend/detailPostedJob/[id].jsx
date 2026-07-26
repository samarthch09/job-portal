import { get_all_applications } from '@/Services/job'
import ApplicationsDataTable from '@/components/ApplicationsDataTable'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import Cookies from 'js-cookie'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import { PageLoader } from '@/components/ui/Loader'
import PageHeader from '@/components/ui/PageHeader'

export default function PostedJobsDetails() {
  const router = useRouter()
  const { id } = router.query
  const user = useSelector((state) => state?.User?.userData)
  const userId = user?._id

  const [application, setApplication] = useState([])

  useEffect(() => {
    if (!userId || !Cookies.get('token')) router.push('/auth/login')
  }, [user, userId, router])

  const { data, error, isLoading } = useSWR(id ? `/get-all-Application-${id}` : null, () => get_all_applications(id))

  useEffect(() => {
    if (data) setApplication(data?.data)
  }, [data])

  if (error) toast.error('Failed to load applications')

  return (
    <>
      {isLoading ? (
        <PageLoader />
      ) : (
        <>
          <NavBar />
          <div className="w-full pt-20">
            <PageHeader eyebrow="Applications" title="Applications for this job" description="Review, approve or reject candidates below." />
            <div className="flex w-full flex-wrap items-start justify-center px-4 py-8">
              <ApplicationsDataTable application={application} />
            </div>
          </div>
          <Footer />
        </>
      )}
    </>
  )
}
