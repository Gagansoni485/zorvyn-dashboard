import { useState, useMemo } from "react";
import { Search, Plus, Pencil, Trash2, ArrowUpDown, ArrowDown, ArrowUp } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TransactionModal } from "@/components/TransactionModal";
import type { Transaction, TransactionCategory, TransactionType } from "@/data/mockData";

const CATEGORY_OPTIONS: TransactionCategory[] = [
  "Food & Dining", "Shopping", "Transport", "Entertainment",
  "Health", "Bills & Utilities", "Salary", "Freelance", "Investment", "Other",
];

const CATEGORY_BADGE: Record<string, string> = {
  "Food & Dining":    "bg-orange-500/15 text-orange-400",
  "Shopping":         "bg-blue-500/15 text-blue-400",
  "Transport":        "bg-sky-500/15 text-sky-400",
  "Entertainment":    "bg-purple-500/15 text-purple-400",
  "Health":           "bg-emerald-500/15 text-emerald-400",
  "Bills & Utilities":"bg-yellow-500/15 text-yellow-400",
  "Salary":           "bg-violet-500/15 text-violet-400",
  "Freelance":        "bg-teal-500/15 text-teal-400",
  "Investment":       "bg-cyan-500/15 text-cyan-400",
  "Other":            "bg-gray-500/15 text-gray-400",
};

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

type SortField = "date" | "amount" | "description";
type SortDir   = "asc" | "desc";

export default function Transactions() {
  const { transactions, addTransaction, editTransaction, deleteTransaction, role } = useApp();

  const [search, setSearch]               = useState("");
  const [filterType, setFilterType]       = useState<TransactionType | "all">("all");
  const [filterCategory, setFilterCategory] = useState<TransactionCategory | "all">("all");
  const [sortField, setSortField]         = useState<SortField>("date");
  const [sortDir, setSortDir]             = useState<SortDir>("desc");

  const [modalOpen, setModalOpen]         = useState(false);
  const [editingTx, setEditingTx]         = useState<Transaction | null>(null);

  const filtered = useMemo(() => {
    let list = [...transactions];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q) ||
          t.amount.toString().includes(q)
      );
    }
    if (filterType !== "all")     list = list.filter((t) => t.type === filterType);
    if (filterCategory !== "all") list = list.filter((t) => t.category === filterCategory);

    list.sort((a, b) => {
      let cmp = 0;
      if (sortField === "date")        cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
      else if (sortField === "amount") cmp = a.amount - b.amount;
      else cmp = a.description.localeCompare(b.description);
      return sortDir === "asc" ? cmp : -cmp;
    });

    return list;
  }, [transactions, search, filterType, filterCategory, sortField, sortDir]);

  function handleSort(field: SortField) {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("desc"); }
  }

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field) return <ArrowUpDown className="w-3 h-3 opacity-40" />;
    return sortDir === "asc" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />;
  }

  function openAdd() { setEditingTx(null); setModalOpen(true); }
  function openEdit(tx: Transaction) { setEditingTx(tx); setModalOpen(true); }

  const inputCls =
    "bg-card border border-card-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Transactions</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {filtered.length} transaction{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>
        {role === "admin" && (
          <button
            data-testid="btn-add-transaction"
            onClick={openAdd}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-card border border-card-border rounded-xl p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              data-testid="input-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transactions..."
              className={`${inputCls} pl-9 w-full`}
            />
          </div>

          {/* Type filter */}
          <select
            data-testid="filter-type"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as TransactionType | "all")}
            className={inputCls}
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Category filter */}
          <select
            data-testid="filter-category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as TransactionCategory | "all")}
            className={inputCls}
          >
            <option value="all">All categories</option>
            {CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card border border-card-border rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground text-sm">
            No transactions match your filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="text-left px-4 py-3">
                    <button
                      onClick={() => handleSort("date")}
                      className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Date <SortIcon field="date" />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3">
                    <button
                      onClick={() => handleSort("description")}
                      className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Description <SortIcon field="description" />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Category</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">Type</th>
                  <th className="text-right px-4 py-3">
                    <button
                      onClick={() => handleSort("amount")}
                      className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors ml-auto"
                    >
                      Amount <SortIcon field="amount" />
                    </button>
                  </th>
                  {role === "admin" && (
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx) => (
                  <tr
                    key={tx.id}
                    data-testid={`row-transaction-${tx.id}`}
                    className="border-b border-border/50 hover:bg-secondary/20 transition-colors"
                  >
                    <td className="px-4 py-3 text-muted-foreground text-xs">{tx.date}</td>
                    <td className="px-4 py-3 font-medium text-foreground">{tx.description}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block text-xs px-2 py-0.5 rounded-md font-medium ${CATEGORY_BADGE[tx.category] || ""}`}>
                        {tx.category}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block text-xs px-2 py-0.5 rounded-md font-medium capitalize ${
                        tx.type === "income" ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"
                      }`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className={`px-4 py-3 text-right font-semibold text-sm ${
                      tx.type === "income" ? "text-emerald-400" : "text-rose-400"
                    }`}>
                      {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
                    </td>
                    {role === "admin" && (
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            data-testid={`btn-edit-${tx.id}`}
                            onClick={() => openEdit(tx)}
                            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            data-testid={`btn-delete-${tx.id}`}
                            onClick={() => deleteTransaction(tx.id)}
                            className="p-1.5 rounded-md text-muted-foreground hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <TransactionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={(data) => {
          if (editingTx) editTransaction(editingTx.id, data);
          else addTransaction(data);
        }}
        initial={editingTx}
      />
    </div>
  );
}
