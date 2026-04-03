import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { MOCK_TRANSACTIONS } from "@/data/mockData";
import type { Transaction } from "@/data/mockData";

export type Role = "admin" | "viewer";

interface AppContextValue {
  role: Role;
  setRole: (r: Role) => void;
  transactions: Transaction[];
  setTransactions: (t: Transaction[]) => void;
  addTransaction: (t: Omit<Transaction, "id">) => void;
  editTransaction: (id: string, updated: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  isDark: boolean;
  toggleDark: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("admin");
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const stored = localStorage.getItem("finance_transactions");
      return stored ? JSON.parse(stored) : MOCK_TRANSACTIONS;
    } catch {
      return MOCK_TRANSACTIONS;
    }
  });
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    localStorage.setItem("finance_transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  function toggleDark() {
    setIsDark((prev) => !prev);
  }

  function addTransaction(t: Omit<Transaction, "id">) {
    const newTx: Transaction = { ...t, id: `t${Date.now()}` };
    setTransactions((prev) => [newTx, ...prev]);
  }

  function editTransaction(id: string, updated: Omit<Transaction, "id">) {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...updated, id } : tx))
    );
  }

  function deleteTransaction(id: string) {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  }

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        transactions,
        setTransactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
        isDark,
        toggleDark,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
