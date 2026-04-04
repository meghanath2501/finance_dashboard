import { useStore } from '../store/useStore'
import { Sun, Moon } from 'lucide-react'
import {motion} from 'framer-motion'
<motion.div
  initial={{ y: -20, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
></motion.div>

export default function Header() {
  const { darkMode, toggleDark, role, setRole } = useStore()

  return (
    <div className="flex justify-between items-center mb-6">

      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        Finance Dashboard
      </h1>

      <div className="flex items-center gap-3">

        {/* Role Switch */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="p-2 rounded-lg border 
          bg-white text-black 
          dark:bg-gray-800 dark:text-white dark:border-gray-600"
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDark}
          className="w-12 h-12 flex items-center justify-center rounded-full 
          bg-gray-200 dark:bg-gray-700 
          shadow-md hover:shadow-lg hover:scale-110 transition"
        >
          {darkMode ? (
            <Sun className="text-yellow-400" size={20} />
          ) : (
            <Moon className="text-gray-800" size={20} />
          )}
        </button>

      </div>
    </div>
  )
}