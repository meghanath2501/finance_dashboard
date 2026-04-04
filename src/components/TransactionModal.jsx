import { useState, useEffect } from 'react'
import { useStore } from '../store/useStore'
import { motion } from 'framer-motion'
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  className="fixed inset-0 bg-black/50 flex items-center justify-center"
>
</motion.div>


export default function TransactionModal({ isOpen, onClose, editData }) {
  const { addTransaction, updateTransaction } = useStore()

  const [form, setForm] = useState({
    date: '',
    category: '',
    amount: '',
    type: 'expense',
  })

  useEffect(() => {
    if (editData) setForm(editData)
  }, [editData])

  if (!isOpen) return null

  const handleSubmit = () => {
    if (!form.date || !form.category || !form.amount) return

    if (editData) {
      updateTransaction(form)
    } else {
      addTransaction(form)
    }

    onClose()
    setForm({ date: '', category: '', amount: '', type: 'expense' })
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl w-96 shadow-lg">

        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
          {editData ? 'Edit Transaction' : 'Add Transaction'}
        </h2>

        <div className="flex flex-col gap-3">
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="p-2 rounded border bg-white text-black dark:bg-gray-700 dark:text-white"
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="p-2 rounded border bg-white text-black dark:bg-gray-700 dark:text-white"
          />

          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })}
            className="p-2 rounded border bg-white text-black dark:bg-gray-700 dark:text-white"
          />

          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="p-2 rounded border bg-white text-black dark:bg-gray-700 dark:text-white"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-3 py-1 bg-gray-300 dark:bg-gray-600 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            Save
          </button>
        </div>

      </div>
    </div>
  )
} 