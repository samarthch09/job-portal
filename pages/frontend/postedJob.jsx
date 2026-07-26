import { get_my_posted_job } from '@/Services/job'
import { setMyJobs } from '@/Utils/JobSlice'
import JobsCard from '@/components/JobsCard'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import Cookies from 'js-cookie'
import { useRouter } from 'next/router'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import useSWR from 'swr'
import { PageLoader } from '@/components/ui/Loader'
import PageHeader from '@/components/ui/PageHeader'
import EmptyState from '@/components/ui/EmptyState'
import Button from '@/components/ui/Button'
import Link from 'next/link'

export default function PostedJobs() {
  const router = useRouter()
  const dispatch = useDispatch()
  const user = useSelector((state) => state?.User?.userData)
  const myJobs = useSelector((state) => state?.Job?.myJobs)
  const id = user?._id

  useEffect(() => {
    if (!id || !Cookies.get('token')) router.push('/auth/login')
  }, [user, id, router])

  const { data, error, isLoading } = useSWR(id ? '/getMyPostedJobs' : null, () => get_my_posted_job(id))

  useEffect(() => {
    if (data) dispatch(setMyJobs(data?.data))
  }, [data, dispatch])

  if (error) toast.error('Failed to load your posted jobs')

  return (
    <>
      {isLoading ? (
        <PageLoader />
      ) : (
        <>
          <NavBar />
          <div className="w-full pt-20">
            <PageHeader
              eyebrow="Employers"
              title="Your posted jobs"
              description={`${myJobs?.length || 0} active listing${myJobs?.length === 1 ? '' : 's'}`}
            >
              <Link href="/frontend/postAJob">
                <Button>+ Post a new job</Button>
              </Link>
            </PageHeader>
            <div className="flex w-full flex-wrap items-start justify-center px-4 py-10">
              {myJobs?.length > 0 ? (
                myJobs.map((job, index) => <JobsCard key={index} job={job} posted={true} />)
              ) : (
                <EmptyState
                  title="You haven't posted any jobs yet"
                  description="Create your first listing to start receiving applications."
                  action={
                    <Link href="/frontend/postAJob">
                      <Button>Post a job</Button>
                    </Link>
                  }
                />
              )}
            </div>
          </div>
          <Footer />
        </>
      )}
    </>
  )
}
