import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useDispatch, useSelector } from 'react-redux'
import Cookies from 'js-cookie'
import { HiBriefcase, HiOutlineLogout, HiOutlineMenu, HiOutlineX } from 'react-icons/hi'
import { setUserData } from '@/Utils/UserSlice'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/frontend/displayJobs', label: 'Find Jobs' },
  { href: '/frontend/postAJob', label: 'Post a Job' },
  { href: '/frontend/postedJob', label: 'My Postings' },
  { href: '/frontend/dashboard', label: 'Dashboard' },
]

function useOutsideClick(callback) {
  const ref = useRef()
  useEffect(() => {
    const handleClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) callback()
    }
    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [callback])
  return ref
}

function Avatar({ name }) {
  const initials = name
    ? name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : '?'
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-brand-600">
      {initials}
    </span>
  )
}

export default function NavBar() {
  const dispatch = useDispatch()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const user = useSelector((state) => state.User.userData)

  useEffect(() => {
    dispatch(setUserData(typeof window !== 'undefined' && localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null))
  }, [dispatch])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    Cookies.remove('token')
    localStorage.removeItem('user')
    router.reload()
  }

  const handleClickOutside = () => setIsOpen(false)
  const ref = useOutsideClick(handleClickOutside)

  const isActive = (href) => (href === '/' ? router.pathname === '/' : router.pathname.startsWith(href))

  return (
    <div
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-brand-700/90 shadow-lg backdrop-blur-md' : 'bg-brand-700'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3 text-white md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white">
            <HiBriefcase className="text-lg" />
          </span>
          <span className="text-lg font-extrabold tracking-wide">
            JOB<span className="text-brand-200">PORTAL</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isActive(link.href) ? 'bg-white/15 text-white' : 'text-brand-100 hover:bg-white/10 hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <div className="flex items-center gap-3">
              <Avatar name={user?.name} />
              <p className="text-sm font-semibold">{user?.name}</p>
              <button
                onClick={handleLogout}
                title="Log out"
                className="flex h-9 w-9 items-center justify-center rounded-full text-brand-100 transition-colors hover:bg-white/10 hover:text-white"
              >
                <HiOutlineLogout className="text-xl" />
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="rounded-lg border border-white/70 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Login
              </Link>
              <Link
                href="/auth/register"
                className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-50"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button className="p-1 text-2xl lg:hidden" onClick={() => setIsOpen((s) => !s)} aria-label="Toggle menu">
          {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      {isOpen && (
        <div ref={ref} className="animate-fade-in-down flex w-full flex-col items-center gap-1 bg-brand-700 px-4 pb-6 lg:hidden">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`w-full rounded-lg px-3 py-2.5 text-center text-sm font-semibold ${
                isActive(link.href) ? 'bg-white/15 text-white' : 'text-brand-100'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex w-full items-center justify-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <Avatar name={user?.name} />
                <p className="text-sm font-semibold">{user?.name}</p>
                <button onClick={handleLogout} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10">
                  <HiOutlineLogout className="text-xl" />
                </button>
              </div>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setIsOpen(false)} className="rounded-lg border border-white/70 px-4 py-2 text-sm font-semibold">
                  Login
                </Link>
                <Link href="/auth/register" onClick={() => setIsOpen(false)} className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-700">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
