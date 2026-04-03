import { useState, useEffect } from "react";
import { X } from "lucide-react";
import type { Transaction, TransactionCategory, TransactionType } from "@/data/mockData";

const CATEGORIES: TransactionCategory[] = [
  "Food & Dining",
  "Shopping",
  "Transport",
  "Entertainment",
  "Health",
  "Bills & Utilities",
  "Salary",
  "Freelance",
  "Investment",
  "Other",
];

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (t: Omit<Transaction, "id">) => void;
  initial?: Transaction | null;
}

export function TransactionModal({ open, onClose, onSave, initial }: Props) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<TransactionCategory>("Food & Dining");
  const [type, setType] = useState<TransactionType>("expense");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  useEffect(() => {
    if (initial) {
      setDescription(initial.description);
      setAmount(String(initial.amount));
      setCategory(initial.category);
      setType(initial.type);
      setDate(initial.date);
    } else {
      setDescription("");
      setAmount("");
      setCategory("Food & Dining");
      setType("expense");
      setDate(new Date().toISOString().slice(0, 10));
    }
  }, [initial, open]);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!description.trim() || !amount || isNaN(Number(amount))) return;
    onSave({
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      type,
      date,
    });
    onClose();
  }

  const inputCls =
    "w-full bg-background border border-input rounded-lg px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-card-border rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-foreground">
            {initial ? "Edit Transaction" : "Add Transaction"}
          </h2>
          <button
            data-testid="modal-close"
            onClick={onClose}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Type toggle */}
          <div className="flex gap-2 p-1 bg-secondary rounded-lg">
            {(["expense", "income"] as TransactionType[]).map((t) => (
              <button
                key={t}
                type="button"
                data-testid={`type-btn-${t}`}
                onClick={() => setType(t)}
                className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${
                  type === t
                    ? t === "expense"
                      ? "bg-rose-500 text-white shadow-sm"
                      : "bg-emerald-500 text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs text-muted-foreground mb-1.5 font-medium">Description</label>
            <input
              data-testid="input-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Coffee Shop"
              className={inputCls}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5 font-medium">Amount ($)</label>
              <input
                data-testid="input-amount"
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className={inputCls}
                required
              />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1.5 font-medium">Date</label>
              <input
                data-testid="input-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputCls}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-muted-foreground mb-1.5 font-medium">Category</label>
            <select
              data-testid="select-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as TransactionCategory)}
              className={inputCls}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              Cancel
            </button>
            <button
              data-testid="btn-save-transaction"
              type="submit"
              className="flex-1 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {initial ? "Save Changes" : "Add Transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
