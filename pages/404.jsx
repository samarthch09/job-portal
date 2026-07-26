import Link from 'next/link'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import Button from '@/components/ui/Button'
import { HiOutlineEmojiSad } from 'react-icons/hi'

export default function Custom404() {
  return (
    <>
      <NavBar />
      <div className="flex min-h-screen w-full flex-col items-center justify-center gap-4 px-4 pt-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-3xl text-brand-500">
          <HiOutlineEmojiSad />
        </span>
        <h1 className="text-4xl font-extrabold text-gray-900">404</h1>
        <p className="max-w-sm text-sm text-gray-500">
          We couldn&apos;t find the page you&apos;re looking for. It may have moved or no longer exists.
        </p>
        <Link href="/">
          <Button>Back to home</Button>
        </Link>
      </div>
      <Footer />
    </>
  )
}
