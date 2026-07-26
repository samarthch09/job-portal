import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { useSelector } from 'react-redux'
import Badge, { statusTone } from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'
import { Input } from '@/components/ui/Field'
import { tableCustomStyles } from '@/components/ui/dataTableTheme'

export default function AppliedJobDataTable() {
  const router = useRouter()
  const appliedJobData = useSelector((state) => state.AppliedJob.appliedJob)

  const [data, setData] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    setData(appliedJobData || [])
  }, [appliedJobData])

  const filteredData = search
    ? data.filter((item) => item?.job?.company?.toUpperCase().includes(search.toUpperCase()))
    : data

  const columns = [
    { name: 'Applied on', selector: (row) => new Date(row?.job?.createdAt).toLocaleDateString('en-GB') },
    { name: 'Company', selector: (row) => row?.job?.company, sortable: true },
    { name: 'Job title', selector: (row) => row?.job?.title },
    { name: 'Salary', selector: (row) => `$${row?.job?.salary}` },
    {
      name: 'Status',
      cell: (row) => (
        <Badge tone={statusTone(row?.status)} className="uppercase">
          {row?.status}
        </Badge>
      ),
    },
    {
      name: 'Action',
      cell: (row) => (
        <Button variant="secondary" size="sm" onClick={() => router.push(`/frontend/jobDetails/${row?.job?._id}`)}>
          View detail
        </Button>
      ),
    },
  ]

  return (
    <div className="mx-auto w-full max-w-6xl rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
      <div className="flex flex-col items-start justify-between gap-3 p-2 pb-4 sm:flex-row sm:items-center">
        <h2 className="text-base font-bold text-gray-800">Total applied jobs: {data?.length || 0}</h2>
        <Input id="search-applied" placeholder="Search by company name…" className="sm:w-72" onChange={(e) => setSearch(e.target.value)} />
      </div>
      {data?.length ? (
        <DataTable columns={columns} data={filteredData} pagination persistTableHead customStyles={tableCustomStyles} />
      ) : (
        <EmptyState title="You haven't applied to any jobs yet" description="Browse open roles and submit your first application." />
      )}
    </div>
  )
}
