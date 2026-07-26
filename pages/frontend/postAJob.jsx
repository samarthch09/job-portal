import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import Select from 'react-select'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { post_job } from '@/Services/job'
import { useRouter } from 'next/router'
import PageHeader from '@/components/ui/PageHeader'
import { Input, Textarea, Label, ErrorText, selectStyles } from '@/components/ui/Field'
import Button from '@/components/ui/Button'

const JOB_TYPE_OPTIONS = [
  { value: 'fulltime', label: 'Full Time' },
  { value: 'parttime', label: 'Part Time' },
  { value: 'internship', label: 'Internship' },
  { value: 'contract', label: 'Contract' },
]

const REQUIRED_FIELDS = [
  ['title', 'Job title is required'],
  ['salary', 'Salary is required'],
  ['email', 'Contact email is required'],
  ['company', 'Company name is required'],
  ['description', 'Job description is required'],
  ['job_category', 'Job category is required'],
  ['job_type', 'Please select a job type'],
  ['job_experience', 'Experience required is required'],
  ['job_vacancy', 'Number of vacancies is required'],
  ['job_deadline', 'Application deadline is required'],
]

export default function PostAJob() {
  const user = useSelector((state) => state.User.userData)
  const router = useRouter()

  const [formData, setFormData] = useState({
    user: user?._id,
    title: '',
    salary: '',
    email: '',
    company: '',
    description: '',
    job_category: '',
    job_type: '',
    job_experience: '',
    job_vacancy: '',
    job_deadline: '',
  })
  const [error, setError] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const update = (field) => (e) => setFormData({ ...formData, [field]: e.target.value })

  const validate = () => {
    const nextErrors = {}
    REQUIRED_FIELDS.forEach(([field, message]) => {
      if (!formData[field]) nextErrors[field] = message
    })
    setError(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!user?._id) return toast.error('Please login first to post a job')
    if (!validate()) return

    setSubmitting(true)
    const res = await post_job({ ...formData, user: user._id })
    setSubmitting(false)

    if (res?.success) {
      toast.success(res.message)
      setTimeout(() => router.push('/frontend/displayJobs'), 1000)
    } else {
      toast.error(res?.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <>
      <NavBar />
      <div className="w-full pt-20">
        <PageHeader eyebrow="Employers" title="Post a new job" description="Fill in the details below — it takes under two minutes." />
        <div className="flex w-full items-center justify-center px-4 py-10">
          <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-card md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <Input id="title" label="Job title" required placeholder="e.g. Frontend Engineer" error={error.title} onChange={update('title')} />
              <Input id="salary" label="Salary (USD / month)" required type="number" min="0" placeholder="e.g. 2500" error={error.salary} onChange={update('salary')} />
              <Input id="email" label="Contact email" required type="email" placeholder="hiring@company.com" error={error.email} onChange={update('email')} />
              <Input id="company" label="Company" required placeholder="e.g. Acme Inc." error={error.company} onChange={update('company')} />
            </div>

            <Textarea id="description" label="Job description" required rows={5} placeholder="Responsibilities, requirements, benefits…" error={error.description} onChange={update('description')} />

            <div className="grid gap-5 md:grid-cols-2">
              <Input id="jobCategory" label="Job category" required placeholder="e.g. Software, Marketing" error={error.job_category} onChange={update('job_category')} />
              <div>
                <Label required>Job type</Label>
                <Select
                  inputId="jobType"
                  styles={selectStyles}
                  placeholder="Select job type"
                  options={JOB_TYPE_OPTIONS}
                  onChange={(opt) => setFormData({ ...formData, job_type: opt?.value || '' })}
                />
                <ErrorText>{error.job_type}</ErrorText>
              </div>
              <Input id="jobExperience" label="Experience required" required placeholder="e.g. 1-2 years" error={error.job_experience} onChange={update('job_experience')} />
              <Input id="jobVacancy" label="Vacancies" required type="number" min="1" placeholder="e.g. 2" error={error.job_vacancy} onChange={update('job_vacancy')} />
              <Input id="jobDeadline" label="Application deadline" required type="date" error={error.job_deadline} onChange={update('job_deadline')} />
            </div>

            <Button type="submit" className="w-full" size="lg" loading={submitting}>
              Publish job
            </Button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  )
}
