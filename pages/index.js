import Intro from '@/components/Intro'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import Head from 'next/head'
import { useDispatch } from 'react-redux'
import { setUserToken, setUserData } from '@/Utils/UserSlice'
import { useEffect } from 'react'
import Cookies from 'js-cookie'
import useSWR from 'swr'
import { get_job } from '@/Services/job'
import { setJobData } from '@/Utils/JobSlice'
import { PageLoader } from '@/components/ui/Loader'

export default function Home() {
  const dispatch = useDispatch()
  const token = Cookies.get('token')

  const { data, isLoading } = useSWR('/getAllJobs', () => get_job(1, 50))

  useEffect(() => {
    if (data) dispatch(setJobData(data?.data))
  }, [data, dispatch])

  useEffect(() => {
    if (token) {
      dispatch(setUserToken(token))
    } else {
      localStorage.removeItem('user')
      dispatch(setUserData(null))
    }
  }, [token, dispatch])

  return (
    <>
      <Head>
        <title>Job Portal | Find Your Dream Job</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta
          name="description"
          content="Search and apply for the latest jobs in your field. Explore opportunities from top companies and make your career dreams come true."
        />
        <meta
          name="keywords"
          content="job portal, job search, career opportunities, employment, job listings, job openings, job vacancies, job postings, hiring, recruitment"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://job-portal-teal.vercel.app/" />
        <meta name="author" content="Abdullah Moiz" />
        <meta property="og:title" content="Find Your Dream Job | Job Portal" />
        <meta name="twitter:title" content="Find Your Dream Job | Job Portal" />
        <meta name="language" content="en-US" />
      </Head>

      {isLoading ? (
        <PageLoader />
      ) : (
        <>
          <NavBar />
          <div className="w-full bg-white text-black">
            <Intro />
          </div>
          <Footer />
        </>
      )}
    </>
  )
}
