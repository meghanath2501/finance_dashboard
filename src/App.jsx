import { useStore } from './store/useStore'
import Header from './components/Header'
import SummaryCards from './components/SummaryCards'
import Transactions from './components/Transactions'
import Insights from './components/Insights'
import Charts from './components/Charts'

export default function App() {
  const darkMode = useStore((s) => s.darkMode)

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900 space-y-6">
        <Header />
        <SummaryCards />
        <Transactions />
        <Insights />
        <Charts />
      </div>
    </div>
  )
}