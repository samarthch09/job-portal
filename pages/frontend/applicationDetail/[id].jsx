import React, { useEffect } from 'react'
import { useRouter } from 'next/router'
import useSWR from 'swr'
import { get_application_details } from '@/Services/job'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { toast } from 'react-toastify'
import Cookies from 'js-cookie'
import { useSelector } from 'react-redux'
import { PageLoader } from '@/components/ui/Loader'
import PageHeader from '@/components/ui/PageHeader'
import Badge, { statusTone } from '@/components/ui/Badge'
import { HiOutlineMail, HiOutlineUser } from 'react-icons/hi'

export default function ApplicationsDetail() {
  const router = useRouter()
  const { id } = router.query

  const user = useSelector((state) => state?.User?.userData)
  const userId = user?._id

  useEffect(() => {
    if (!userId || !Cookies.get('token')) router.push('/auth/login')
  }, [user, userId, router])

  const { data, error, isLoading } = useSWR(id ? `/get-application-details-${id}` : null, () => get_application_details(id))

  useEffect(() => {
    if (error) {
      toast.error('Failed to load application details')
      router.push('/frontend/postedJob')
    }
  }, [error, router])

  return (
    <>
      {isLoading ? (
        <PageLoader />
      ) : (
        <>
          <NavBar />
          <div className="w-full pt-20">
            <PageHeader eyebrow="Application" title="Application detail" />
            <div className="mx-auto w-full max-w-2xl px-4 py-10">
              <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                      <HiOutlineUser className="text-xl" />
                    </span>
                    <div>
                      <p className="text-base font-bold text-gray-900">{data?.data?.name}</p>
                      <p className="flex items-center gap-1 text-sm text-gray-500">
                        <HiOutlineMail /> {data?.data?.email}
                      </p>
                    </div>
                  </div>
                  <Badge tone={statusTone(data?.data?.status)} className="uppercase">
                    {data?.data?.status}
                  </Badge>
                </div>
                {data?.data?.about && (
                  <div>
                    <h3 className="mb-1 text-sm font-semibold text-gray-800">About the candidate</h3>
                    <p className="text-sm leading-relaxed text-gray-600">{data.data.about}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          <Footer />
        </>
      )}
    </>
  )
}
