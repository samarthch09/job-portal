import AppliedJobDataTable from '@/components/AppliedJobDataTable'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import SavedJobDataTable from '@/components/SavedJobDataTable'
import { get_my_applied_job } from '@/Services/job'
import { get_book_mark_job } from '@/Services/job/bookmark'
import { setAppliedJob, setBookMark } from '@/Utils/AppliedJobSlice'
import Cookies from 'js-cookie'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import { BsFillBookmarkStarFill } from 'react-icons/bs'
import { GiSuitcase } from 'react-icons/gi'
import { useDispatch, useSelector } from 'react-redux'
import { PageLoader } from '@/components/ui/Loader'
import PageHeader from '@/components/ui/PageHeader'

function StatCard({ icon: Icon, label, count, active, onClick, accent }) {
  return (
    <button
      onClick={onClick}
      className={`mx-2 my-2 flex h-28 w-60 items-center rounded-2xl border bg-white px-5 shadow-card transition-all ${
        active ? `border-2 ${accent}` : 'border-gray-100 hover:-translate-y-0.5 hover:shadow-lg'
      }`}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        <Icon className="text-xl" />
      </span>
      <div className="ml-3 flex flex-col items-start">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-2xl font-extrabold text-gray-900">{count}</p>
      </div>
    </button>
  )
}

export default function Dashboard() {
  const [showTable, setShowTable] = useState('appliedJobs')
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const dispatch = useDispatch()

  const activeUser = useSelector((state) => state?.User?.userData)
  const id = activeUser?._id

  const appliedJob = useSelector((state) => state.AppliedJob.appliedJob)
  const bookMark = useSelector((state) => state.AppliedJob.bookMark)

  useEffect(() => {
    if (!id || !Cookies.get('token')) router.push('/auth/login')
  }, [activeUser, id, router])

  useEffect(() => {
    if (!id) return
    const fetchAppliedJobs = async () => {
      const res = await get_my_applied_job(id)
      const bookmarks = await get_book_mark_job(id)
      if (res?.success || bookmarks?.success) {
        dispatch(setAppliedJob(res?.data || []))
        dispatch(setBookMark(bookmarks?.data || []))
      }
      setLoading(false)
    }
    fetchAppliedJobs()
  }, [id, dispatch])

  return (
    <>
      {loading ? (
        <PageLoader />
      ) : (
        <>
          <NavBar />
          <div className="flex w-full flex-col items-center justify-start pt-20">
            <PageHeader eyebrow="Overview" title={`Welcome back, ${activeUser?.name?.split(' ')[0] || ''}`} description="Track your applications and saved jobs in one place." />
            <div className="flex w-full flex-wrap items-center justify-center bg-gray-50 px-2 py-6">
              <StatCard
                icon={GiSuitcase}
                label="Applied jobs"
                count={appliedJob?.length || 0}
                active={showTable === 'appliedJobs'}
                accent="border-brand-500"
                onClick={() => setShowTable('appliedJobs')}
              />
              <StatCard
                icon={BsFillBookmarkStarFill}
                label="Saved jobs"
                count={bookMark?.length || 0}
                active={showTable === 'savedJobs'}
                accent="border-emerald-500"
                onClick={() => setShowTable('savedJobs')}
              />
            </div>
            <div className="w-full px-4 pb-16">
              {showTable === 'savedJobs' ? <SavedJobDataTable /> : <AppliedJobDataTable />}
            </div>
          </div>
          <Footer />
        </>
      )}
    </>
  )
}
