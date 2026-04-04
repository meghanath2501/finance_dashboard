import { useStore } from '../store/useStore'

export default function Insights() {
  const transactions = useStore((s) => s.transactions)

  if (!transactions || transactions.length === 0) {
    return (
      <div className="mt-6 text-gray-500 dark:text-gray-300">
        No data available for insights
      </div>
    )
  }

  const months = transactions
    .map((t) => t.date?.slice(0, 7))
    .filter(Boolean)

  if (months.length === 0) return null

  const latestMonth = months.sort().pop()

  const prevDate = new Date(latestMonth + '-01')
  prevDate.setMonth(prevDate.getMonth() - 1)
  const prevMonth = prevDate.toISOString().slice(0, 7)

  let currentIncome = 0
  let currentExpense = 0
  let prevIncome = 0
  let prevExpense = 0

  transactions.forEach((t) => {
    if (!t.date) return

    const month = t.date.slice(0, 7)

    if (month === latestMonth) {
      if (t.type === 'income') currentIncome += t.amount
      else currentExpense += t.amount
    }

    if (month === prevMonth) {
      if (t.type === 'income') prevIncome += t.amount
      else prevExpense += t.amount
    }
  })

  const incomeDiff = currentIncome - prevIncome
  const expenseDiff = currentExpense - prevExpense

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow mt-6">
      <h3 className="text-gray-900 dark:text-white font-semibold mb-3">
        Monthly Insights
      </h3>

      <div className="space-y-2 text-gray-700 dark:text-gray-300">
        <p>Current Income: ₹{currentIncome}</p>
        <p>Previous Income: ₹{prevIncome}</p>

        <p>
          Income Change:{' '}
          <span className={incomeDiff >= 0 ? 'text-green-500' : 'text-red-500'}>
            ₹{incomeDiff}
          </span>
        </p>

        <p>
          Expense Change:{' '}
          <span className={expenseDiff <= 0 ? 'text-green-500' : 'text-red-500'}>
            ₹{expenseDiff}
          </span>
        </p>
      </div>
    </div>
  )
}