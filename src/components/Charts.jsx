import { useStore } from '../store/useStore'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
} from 'recharts'

export default function Charts() {
  const transactions = useStore((s) => s.transactions)

  // ✅ Safety check
  if (!transactions || transactions.length === 0) {
    return (
      <div className="mt-6 text-gray-500 dark:text-gray-300">
        No data available for charts
      </div>
    )
  }

  // 📈 Monthly aggregation (FIXED)
  const monthlyMap = {}

  transactions.forEach((t) => {
    if (!t.date) return

    const month = t.date.slice(0, 7)

    if (!monthlyMap[month]) {
      monthlyMap[month] = {
        month,
        income: 0,
        expense: 0,
      }
    }

    if (t.type === 'income') {
      monthlyMap[month].income += t.amount
    } else {
      monthlyMap[month].expense += t.amount
    }
  })

  const lineData = Object.values(monthlyMap).sort((a, b) =>
    a.month.localeCompare(b.month)
  )

  // 🥧 Category breakdown
  const categoryMap = {}

  transactions.forEach((t) => {
    if (t.type === 'expense') {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount
    }
  })

  const pieData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }))

  const COLORS = ['#22c55e', '#ef4444', '#3b82f6', '#f59e0b']

  return (
    <div className="grid md:grid-cols-2 gap-6 mt-6">

      {/* 📈 LINE CHART */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
        <h3 className="text-gray-900 dark:text-white mb-2">
          Monthly Trend
        </h3>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lineData}>
            <XAxis dataKey="month" stroke="#888" />
            <YAxis />
            <Tooltip />
            <Legend />

            <Line
              type="monotone"
              dataKey="income"
              stroke="#22c55e"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#ef4444"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 🥧 PIE CHART */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
        <h3 className="text-gray-900 dark:text-white mb-2">
          Spending Breakdown
        </h3>

        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={80}
            >
              {pieData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}