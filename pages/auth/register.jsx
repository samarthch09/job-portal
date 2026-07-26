import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { toast } from 'react-toastify'
import { register_me } from '@/Services/auth'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie'
import AuthLayout from '@/components/AuthLayout'
import { Input } from '@/components/ui/Field'
import Button from '@/components/ui/Button'

export default function Register() {
  const router = useRouter()

  useEffect(() => {
    if (Cookies.get('token')) router.push('/')
  }, [router])

  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!formData.name) nextErrors.name = 'Name is required'
    if (!formData.email) nextErrors.email = 'Email is required'
    if (!formData.password) nextErrors.password = 'Password is required'
    else if (formData.password.length < 6) nextErrors.password = 'Password must be at least 6 characters'
    setError(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    const data = await register_me(formData)
    setSubmitting(false)

    if (data?.success) {
      toast.success(data.message)
      setTimeout(() => router.push('/auth/login'), 1500)
    } else {
      toast.error(data?.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="Takes less than a minute.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="name"
          label="Full name"
          type="text"
          placeholder="Jane Doe"
          error={error.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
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
        <Button type="submit" className="w-full" loading={submitting}>
          Sign up
        </Button>
        <p className="text-center text-sm font-light text-gray-500">
          Already have an account?{' '}
          <Link href="/auth/login" className="font-semibold text-brand-600 hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
