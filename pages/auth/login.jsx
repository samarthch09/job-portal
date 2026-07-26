import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import Link from 'next/link'
import Router from 'next/router'
import { login_me } from '@/Services/auth'
import Cookies from 'js-cookie'
import { useDispatch } from 'react-redux'
import { setUserData } from '@/Utils/UserSlice'
import AuthLayout from '@/components/AuthLayout'
import { Input } from '@/components/ui/Field'
import Button from '@/components/ui/Button'

export default function Login() {
  const dispatch = useDispatch()

  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!formData.email) nextErrors.email = 'Email is required'
    if (!formData.password) nextErrors.password = 'Password is required'
    setError(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    const res = await login_me(formData)
    setSubmitting(false)

    if (res?.success) {
      Cookies.set('token', res?.finalData?.token)
      localStorage.setItem('user', JSON.stringify(res?.finalData?.user))
      dispatch(setUserData(res?.finalData?.user))
      toast.success('Welcome back!')
      Router.push('/')
    } else {
      toast.error(res?.message || 'Something went wrong. Please try again.')
    }
  }

  useEffect(() => {
    if (Cookies.get('token')) Router.push('/')
  }, [])

  return (
    <AuthLayout title="Sign in to your account" subtitle="Pick up right where you left off.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="email"
          label="Email address"
          type="email"
          placeholder="name@company.com"
          error={error.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <Input
          id="password"
          label="Password"
          type="password"
          placeholder="••••••••"
          error={error.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-gray-500">
            <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-400" />
            Remember me
          </label>
          <Link href="/auth/forget-password" className="text-sm font-semibold text-brand-600 hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full" loading={submitting}>
          Sign in
        </Button>
        <p className="text-center text-sm font-light text-gray-500">
          Don&apos;t have an account?{' '}
          <Link href="/auth/register" className="font-semibold text-brand-600 hover:underline">
            Sign up
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
