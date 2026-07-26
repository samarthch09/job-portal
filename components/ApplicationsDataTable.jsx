import { change_application_status } from '@/Services/job'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { toast } from 'react-toastify'
import Badge, { statusTone } from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'
import { Input } from '@/components/ui/Field'
import { tableCustomStyles } from '@/components/ui/dataTableTheme'
import { HiOutlineDownload } from 'react-icons/hi'

export default function ApplicationsDataTable({ application }) {
  const router = useRouter()

  const [data, setData] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    setData(application || [])
  }, [application])

  const handleAcceptStatus = async (id) => {
    const res = await change_application_status({ id, status: 'approved' })
    if (res?.success) {
      toast.success('Application approved')
      setData((prev) => prev.map((a) => (a._id === id ? { ...a, status: 'approved' } : a)))
    } else {
      toast.error(res?.message || 'Something went wrong')
    }
  }

  const handleRejectStatus = async (id) => {
    const res = await change_application_status({ id, status: 'rejected' })
    if (res?.success) {
      toast.success('Application rejected')
      setData((prev) => prev.map((a) => (a._id === id ? { ...a, status: 'rejected' } : a)))
    } else {
      toast.error(res?.message || 'Something went wrong')
    }
  }

  const handleDownloadCV = (name) => {
    const link = document.createElement('a')
    link.href = `/uploads/${name}`
    link.download = 'cv.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const filteredData = search
    ? data.filter((item) => item?.user?.name?.toUpperCase().includes(search.toUpperCase()))
    : data

  const columns = [
    { name: 'Name', selector: (row) => row?.user?.name, sortable: true },
    { name: 'Email', selector: (row) => row?.user?.email },
    {
      name: 'Status',
      selector: (row) => row?.status,
      cell: (row) => (
        <Badge tone={statusTone(row?.status)} className="uppercase">
          {row?.status}
        </Badge>
      ),
    },
    {
      name: 'CV',
      cell: (row) => (
        <Button variant="ghost" size="sm" icon={HiOutlineDownload} onClick={() => handleDownloadCV(row?.cv)}>
          Download
        </Button>
      ),
    },
    {
      name: 'Actions',
      minWidth: '320px',
      cell: (row) => (
        <div className="flex items-center gap-2 py-2">
          <Button variant="secondary" size="sm" onClick={() => router.push(`/frontend/applicationDetail/${row?._id}`)}>
            Details
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="!border-emerald-200 !text-emerald-600 hover:!bg-emerald-600 hover:!text-white"
            onClick={() => handleAcceptStatus(row?._id)}
          >
            Approve
          </Button>
          <Button variant="danger" size="sm" onClick={() => handleRejectStatus(row?._id)}>
            Reject
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="w-full max-w-6xl rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
      <div className="flex flex-col items-start justify-between gap-3 p-2 pb-4 sm:flex-row sm:items-center">
        <h2 className="text-base font-bold text-gray-800">Total applications: {data?.length || 0}</h2>
        <Input id="search-applications" placeholder="Search by applicant name…" className="sm:w-72" onChange={(e) => setSearch(e.target.value)} />
      </div>
      {data?.length ? (
        <DataTable columns={columns} data={filteredData} pagination persistTableHead customStyles={tableCustomStyles} />
      ) : (
        <EmptyState title="No applications yet" description="Applications for this job will show up here." />
      )}
    </div>
  )
}
