import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { MONTHLY_DATA } from "@/data/mockData";

export function BalanceTrendChart() {
  return (
    <div className="bg-card border border-card-border rounded-xl p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-foreground">Balance Trend</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Income vs Expenses — Last 6 months</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={MONTHLY_DATA} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#7c3aed" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#f43f5e" stopOpacity={0.30} />
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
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
            formatter={(v: number) => [`$${v.toLocaleString()}`, ""]}
          />
          <Legend
            wrapperStyle={{ fontSize: "12px", color: "hsl(var(--muted-foreground))" }}
          />
          <Area type="monotone" dataKey="income"   stroke="#7c3aed" strokeWidth={2} fill="url(#incomeGrad)"  name="Income"   dot={{ fill: "#7c3aed", r: 3 }} />
          <Area type="monotone" dataKey="expenses" stroke="#f43f5e" strokeWidth={2} fill="url(#expenseGrad)" name="Expenses" dot={{ fill: "#f43f5e", r: 3 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
