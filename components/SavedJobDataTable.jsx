import { delete_book_mark_job } from '@/Services/job/bookmark'
import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component'
import { HiOutlineTrash } from 'react-icons/hi'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'
import { Input } from '@/components/ui/Field'
import { tableCustomStyles } from '@/components/ui/dataTableTheme'

export default function SavedJobDataTable() {
  const router = useRouter()
  const bookMarkJobData = useSelector((state) => state.AppliedJob.bookMark)

  const [data, setData] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    setData(bookMarkJobData || [])
  }, [bookMarkJobData])

  const handleDelete = async (id) => {
    const res = await delete_book_mark_job(id)
    if (res?.success) {
      setData((prev) => prev.filter((item) => item?._id !== id))
      toast.success('Removed from saved jobs')
    } else {
      toast.error(res?.message || 'Something went wrong')
    }
  }

  const filteredData = search
    ? data.filter((item) => item?.job?.company?.toUpperCase().includes(search.toUpperCase()))
    : data

  const columns = [
    { name: 'Saved on', selector: (row) => new Date(row?.job?.createdAt).toLocaleDateString('en-GB') },
    { name: 'Company', selector: (row) => row?.job?.company, sortable: true },
    { name: 'Job title', selector: (row) => row?.job?.title },
    { name: 'Salary', selector: (row) => `$${row?.job?.salary}` },
    {
      name: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-2 py-2">
          <Button variant="secondary" size="sm" onClick={() => router.push(`/frontend/jobDetails/${row?.job?._id}`)}>
            View detail
          </Button>
          <Button variant="danger" size="sm" icon={HiOutlineTrash} onClick={() => handleDelete(row?._id)} />
        </div>
      ),
    },
  ]

  return (
    <div className="mx-auto w-full max-w-6xl rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
      <div className="flex flex-col items-start justify-between gap-3 p-2 pb-4 sm:flex-row sm:items-center">
        <h2 className="text-base font-bold text-gray-800">Total saved jobs: {data?.length || 0}</h2>
        <Input id="search-saved" placeholder="Search by company name…" className="sm:w-72" onChange={(e) => setSearch(e.target.value)} />
      </div>
      {data?.length ? (
        <DataTable columns={columns} data={filteredData} pagination persistTableHead customStyles={tableCustomStyles} />
      ) : (
        <EmptyState title="No saved jobs yet" description="Bookmark jobs you're interested in to find them here later." />
      )}
    </div>
  )
}
