import { useState } from 'react'
import { useStore } from '../store/useStore'
import TransactionModal from './TransactionModal'
import { motion } from 'framer-motion'

<motion.tr
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  className="..."
></motion.tr>

export default function Transactions() {
  const { transactions, deleteTransaction, role } = useStore()

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(false)
  const [editData, setEditData] = useState(null)

  const filtered = transactions
    .filter((t) =>
      t.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter((t) => (filter === 'all' ? true : t.type === filter))

  const handleExport = () => {
    const csv = [
      ['Date', 'Category', 'Amount', 'Type'],
      ...transactions.map((t) => [
        t.date,
        t.category,
        t.amount,
        t.type,
      ]),
    ]

    const blob = new Blob(
      [csv.map((row) => row.join(',')).join('\n')],
      { type: 'text/csv' }
    )

    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'transactions.csv'
    a.click()
  }

  return (
    <div className="mt-8">

      {/* Top Actions */}
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">

        {/* Left: Add Button */}
        {role === 'admin' && (
          <button
            onClick={() => {
              setEditData(null)
              setOpen(true)
            }}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Add Transaction
          </button>
        )}

        {/* Right: Export */}
        <button
          onClick={handleExport}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Export CSV
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-4 mb-4 flex-wrap">
        <input
          type="text"
          placeholder="Search category..."
          className="p-2 rounded-lg border 
          bg-white text-black 
          dark:bg-gray-800 dark:text-white dark:border-gray-600"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="p-2 rounded-lg border 
          bg-white text-black 
          dark:bg-gray-800 dark:text-white dark:border-gray-600"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white">
            <tr>
              <th className="p-3">Date</th>
              <th className="p-3">Category</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Type</th>
              {role === 'admin' && <th className="p-3">Actions</th>}
            </tr>
          </thead>

          <tbody>
            {filtered.map((t) => (
              <tr
                key={t.id}
                className="border-t dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <td className="p-3">{t.date}</td>
                <td className="p-3">{t.category}</td>
                <td className="p-3">₹{t.amount}</td>
                <td className="p-3 capitalize">{t.type}</td>

                {role === 'admin' && (
                  <td className="p-3 flex gap-2">
                    {/* Edit */}
                    <button
                      className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
                      onClick={() => {
                        setEditData(t)
                        setOpen(true)
                      }}
                    >
                      Edit
                    </button>

                    {/* Delete */}
                    <button
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                      onClick={() => deleteTransaction(t.id)}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="text-center p-4 text-gray-500 dark:text-gray-300"
                >
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <TransactionModal
        isOpen={open}
        onClose={() => setOpen(false)}
        editData={editData}
      />
    </div>
  )
}