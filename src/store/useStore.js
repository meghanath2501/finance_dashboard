import { create } from 'zustand'

export const useStore = create((set) => ({
  darkMode: false,
  role: 'admin',

  // ✅ Restore your sample data
  transactions: [
    {
      id: 1,
      date: '2024-04-02',
      category: 'Food',
      amount: 200,
      type: 'expense',
    },
    {
      id: 2,
      date: '2024-04-03',
      category: 'Salary',
      amount: 5000,
      type: 'income',
    },
    {
      id: 3,
      date: '2024-04-04',
      category: 'Shopping',
      amount: 800,
      type: 'expense',
    },
  ],

  toggleDark: () =>
    set((s) => ({ darkMode: !s.darkMode })),

  setRole: (role) => set({ role }),

  addTransaction: (tx) =>
    set((s) => ({
      transactions: [
        ...s.transactions,
        { ...tx, id: Date.now() },
      ],
    })),

  updateTransaction: (updatedTx) =>
    set((s) => ({
      transactions: s.transactions.map((t) =>
        t.id === updatedTx.id ? updatedTx : t
      ),
    })),

  deleteTransaction: (id) =>
    set((s) => ({
      transactions: s.transactions.filter(
        (t) => t.id !== id
      ),
    })),
}))