import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";
import { TrendingUp, TrendingDown, Award, AlertTriangle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getSpendingByCategory, getSummary, MONTHLY_DATA } from "@/data/mockData";

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

const COLORS = ["#7c3aed", "#10b981", "#3b82f6", "#f59e0b", "#f43f5e", "#8b5cf6", "#06b6d4"];

export default function Insights() {
  const { transactions } = useApp();
  const spending = getSpendingByCategory(transactions);
  const { totalBalance, totalIncome, totalExpenses } = getSummary(transactions);

  const topCategory = spending[0];
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;
  const prevMonth = MONTHLY_DATA[MONTHLY_DATA.length - 2];
  const curMonth  = MONTHLY_DATA[MONTHLY_DATA.length - 1];
  const expenseChange = prevMonth ? ((curMonth.expenses - prevMonth.expenses) / prevMonth.expenses) * 100 : 0;
  const incomeChange  = prevMonth ? ((curMonth.income  - prevMonth.income)  / prevMonth.income)  * 100 : 0;

  const insights = [
    {
      icon: Award,
      color: "text-violet-400",
      bg:    "bg-violet-500/15",
      title: "Top Spending Category",
      value: topCategory ? `${topCategory.name}` : "N/A",
      sub:   topCategory ? `${fmt(topCategory.value)} this month` : "No expenses recorded",
    },
    {
      icon: savingsRate >= 20 ? TrendingUp : AlertTriangle,
      color: savingsRate >= 20 ? "text-emerald-400" : "text-yellow-400",
      bg:    savingsRate >= 20 ? "bg-emerald-500/15" : "bg-yellow-500/15",
      title: "Savings Rate",
      value: `${savingsRate.toFixed(1)}%`,
      sub:   savingsRate >= 20 ? "Great — above 20% target!" : "Try to save at least 20% of income",
    },
    {
      icon: incomeChange >= 0 ? TrendingUp : TrendingDown,
      color: incomeChange >= 0 ? "text-emerald-400" : "text-rose-400",
      bg:    incomeChange >= 0 ? "bg-emerald-500/15" : "bg-rose-500/15",
      title: "Income vs Last Month",
      value: `${incomeChange >= 0 ? "+" : ""}${incomeChange.toFixed(1)}%`,
      sub:   `${fmt(curMonth.income)} this month`,
    },
    {
      icon: expenseChange <= 0 ? TrendingDown : TrendingUp,
      color: expenseChange <= 0 ? "text-emerald-400" : "text-rose-400",
      bg:    expenseChange <= 0 ? "bg-emerald-500/15" : "bg-rose-500/15",
      title: "Expenses vs Last Month",
      value: `${expenseChange >= 0 ? "+" : ""}${expenseChange.toFixed(1)}%`,
      sub:   `${fmt(curMonth.expenses)} this month`,
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Insights</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Understand your financial patterns</p>
      </div>

      {/* Insight cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {insights.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="bg-card border border-card-border rounded-xl p-5 flex flex-col gap-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.bg}`}>
                <Icon className={`w-4 h-4 ${item.color}`} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">{item.title}</p>
                <p className="text-xl font-bold text-foreground mt-0.5">{item.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bar chart: spending by category */}
      <div className="bg-card border border-card-border rounded-xl p-5">
        <div className="mb-4">
          <h3 className="font-semibold text-foreground">Spending by Category</h3>
          <p className="text-xs text-muted-foreground mt-0.5">April 2024 breakdown</p>
        </div>
        {spending.length === 0 ? (
          <div className="h-40 flex items-center justify-center text-sm text-muted-foreground">No expense data</div>
        ) : (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={spending} margin={{ top: 5, right: 5, left: -10, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                axisLine={false}
                tickLine={false}
                angle={-35}
                textAnchor="end"
              />
              <YAxis
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip
                contentStyle={{
                  background: "#1a1f2e",
                  border: "1px solid #2a3148",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "#e2e8f0",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
                  padding: "8px 12px",
                }}
                labelStyle={{ color: "#e2e8f0", fontWeight: 600 }}
                itemStyle={{ color: "#a0aec0" }}
                cursor={{ fill: "rgba(255,255,255,0.04)" }}
                formatter={(v: number) => [`$${v.toFixed(2)}`, "Amount"]}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {spending.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Monthly comparison */}
      <div className="bg-card border border-card-border rounded-xl p-5">
        <div className="mb-4">
          <h3 className="font-semibold text-foreground">Monthly Comparison</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Last 6 months at a glance</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium text-xs">Month</th>
                <th className="text-right py-2 text-muted-foreground font-medium text-xs">Income</th>
                <th className="text-right py-2 text-muted-foreground font-medium text-xs">Expenses</th>
                <th className="text-right py-2 text-muted-foreground font-medium text-xs">Net</th>
              </tr>
            </thead>
            <tbody>
              {MONTHLY_DATA.map((m) => {
                const net = m.income - m.expenses;
                return (
                  <tr key={m.month} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="py-2.5 font-medium text-foreground">{m.month}</td>
                    <td className="py-2.5 text-right text-emerald-400">{fmt(m.income)}</td>
                    <td className="py-2.5 text-right text-rose-400">{fmt(m.expenses)}</td>
                    <td className={`py-2.5 text-right font-semibold ${net >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                      {net >= 0 ? "+" : ""}{fmt(net)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          <span className="text-foreground font-medium">Net balance: </span>
          <span className={totalBalance >= 0 ? "text-emerald-400" : "text-rose-400"}>
            {fmt(totalBalance)}
          </span>
        </p>
      </div>
    </div>
  );
}
