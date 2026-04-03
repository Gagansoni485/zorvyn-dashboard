import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import type { Transaction } from "@/data/mockData";

const CATEGORY_COLORS: Record<string, string> = {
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

export function RecentTransactions({ transactions }: { transactions: Transaction[] }) {
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6);

  if (recent.length === 0) {
    return (
      <div className="bg-card border border-card-border rounded-xl p-6 flex items-center justify-center h-48">
        <p className="text-muted-foreground text-sm">No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-card-border rounded-xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-foreground">Recent Transactions</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Latest activity</p>
        </div>
      </div>
      <div className="flex flex-col divide-y divide-border">
        {recent.map((tx) => (
          <div key={tx.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                tx.type === "income" ? "bg-emerald-500/15" : "bg-rose-500/15"
              }`}
            >
              {tx.type === "income"
                ? <ArrowDownLeft className="w-4 h-4 text-emerald-400" />
                : <ArrowUpRight className="w-4 h-4 text-rose-400" />
              }
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{tx.description}</p>
              <span className={`inline-block text-xs px-1.5 py-0.5 rounded-md mt-0.5 ${CATEGORY_COLORS[tx.category] || "bg-muted text-muted-foreground"}`}>
                {tx.category}
              </span>
            </div>
            <div className="text-right shrink-0">
              <p className={`text-sm font-semibold ${tx.type === "income" ? "text-emerald-400" : "text-rose-400"}`}>
                {tx.type === "income" ? "+" : "-"}{fmt(tx.amount)}
              </p>
              <p className="text-xs text-muted-foreground">{tx.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
