import { forget_password } from '@/Services/auth'
import { useRouter } from 'next/router'
import React, { useState } from 'react'
import { toast } from 'react-toastify'
import AuthLayout from '@/components/AuthLayout'
import { Input } from '@/components/ui/Field'
import Button from '@/components/ui/Button'

export default function ForgetPassword() {
  const router = useRouter()

  const [formData, setFormData] = useState({ email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!formData.email) nextErrors.email = 'Email is required'
    if (!formData.password) nextErrors.password = 'New password is required'
    if (!formData.confirmPassword) nextErrors.confirmPassword = 'Please confirm your new password'
    if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match'
    }
    setError(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    const res = await forget_password(formData)
    setSubmitting(false)

    if (res?.success) {
      toast.success(res.message)
      setTimeout(() => router.push('/auth/login'), 1200)
    } else {
      toast.error(res?.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <AuthLayout title="Reset your password" subtitle="Choose a new password for your account.">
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
          label="New password"
          type="password"
          placeholder="••••••••"
          error={error.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        />
        <Input
          id="confirm-password"
          label="Confirm password"
          type="password"
          placeholder="••••••••"
          error={error.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
        />
        <Button type="submit" className="w-full" loading={submitting}>
          Reset password
        </Button>
      </form>
    </AuthLayout>
  )
}
