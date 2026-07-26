import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import { apply_job } from '@/Services/job'
import { useRouter } from 'next/router'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import PageHeader from '@/components/ui/PageHeader'
import { Input, Textarea, Label, ErrorText } from '@/components/ui/Field'
import Button from '@/components/ui/Button'
import { HiOutlineUpload } from 'react-icons/hi'

export default function ApplyJob() {
  const router = useRouter()
  const { id } = router.query
  const activeUser = useSelector((state) => state.User.userData)

  const [formikData, setFormikData] = useState({ name: '', about: '' })
  const [file, setFile] = useState(null)
  const [error, setError] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!formikData.name) nextErrors.name = 'Name is required'
    if (!formikData.about) nextErrors.about = 'Tell us a bit about yourself'
    if (!file) nextErrors.cv = 'Please upload your CV'
    else if (file.type !== 'application/pdf') nextErrors.cv = 'Please upload a PDF file'
    setError(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!activeUser?._id) return toast.error('Please login first')
    if (!id) return toast.error('Please follow the apply process from a job page')
    if (!validate()) return

    const form = new FormData()
    form.append('name', formikData.name)
    form.append('email', activeUser?.email)
    form.append('about', formikData.about)
    form.append('job', id)
    form.append('user', activeUser?._id)
    form.append('cv', file)

    setSubmitting(true)
    const res = await apply_job(form)
    setSubmitting(false)

    if (res?.success) {
      toast.success('Application submitted — redirecting…')
      setTimeout(() => router.push('/'), 1200)
    } else {
      toast.error(res?.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <>
      <NavBar />
      <div className="w-full pt-20">
        <PageHeader eyebrow="Apply" title="Complete your application" description="Just a few details and you're all set." />
        <div className="flex w-full items-center justify-center px-4 py-10">
          <form onSubmit={handleSubmit} className="w-full max-w-xl space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-card md:p-8">
            <Input id="name" label="Full name" required placeholder="Your name" error={error.name} onChange={(e) => setFormikData({ ...formikData, name: e.target.value })} />
            <Input id="email" label="Email" type="email" value={activeUser?.email || ''} disabled />
            <Textarea id="about" label="About you" required rows={4} placeholder="Why are you a great fit for this role?" error={error.about} onChange={(e) => setFormikData({ ...formikData, about: e.target.value })} />

            <div>
              <Label required>Upload CV (PDF)</Label>
              <label
                htmlFor="cv"
                className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 px-4 py-8 text-center transition-colors hover:border-brand-300 hover:bg-brand-50"
              >
                <HiOutlineUpload className="text-2xl text-brand-500" />
                <span className="text-sm font-medium text-gray-600">
                  {file ? file.name : 'Click to upload your CV (PDF only)'}
                </span>
              </label>
              <input id="cv" accept="application/pdf" type="file" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
              <ErrorText>{error.cv}</ErrorText>
            </div>

            <Button type="submit" className="w-full" size="lg" loading={submitting}>
              Submit application
            </Button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  )
}
