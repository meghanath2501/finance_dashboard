import { useStore } from '../store/useStore'
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
  className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow"
></motion.div>

export default function SummaryCards() {
  const transactions = useStore((s) => s.transactions)

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((a, b) => a + b.amount, 0)

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((a, b) => a + b.amount, 0)

  const balance = income - expense

  return (
    <div className="grid md:grid-cols-3 gap-4 mt-6">
      <Card title="Balance" value={balance} />
      <Card title="Income" value={income} />
      <Card title="Expenses" value={expense} />
    </div>
  )
}

function Card({ title, value }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow hover:shadow-lg transition">
  <p className="text-gray-500 dark:text-gray-300">{title}</p>
  <h2 className="text-2xl font-bold text-black dark:text-white">
    ₹{value}
  </h2>
</div>
  )
}