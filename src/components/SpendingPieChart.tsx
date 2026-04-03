import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { Transaction } from "@/data/mockData";
import { getSpendingByCategory } from "@/data/mockData";

const COLORS = ["#7c3aed", "#10b981", "#3b82f6", "#f59e0b", "#f43f5e", "#8b5cf6", "#06b6d4"];

const TOOLTIP_STYLE = {
  background: "#1a1f2e",
  border: "1px solid #2a3148",
  borderRadius: "8px",
  fontSize: "12px",
  color: "#e2e8f0",
  boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
  padding: "8px 12px",
};

const TOOLTIP_LABEL_STYLE = { color: "#e2e8f0", fontWeight: 600, marginBottom: 2 };
const TOOLTIP_ITEM_STYLE  = { color: "#a0aec0" };

export function SpendingPieChart({ transactions }: { transactions: Transaction[] }) {
  const data = getSpendingByCategory(transactions);

  if (data.length === 0) {
    return (
      <div className="bg-card border border-card-border rounded-xl p-5 flex items-center justify-center h-48">
        <p className="text-muted-foreground text-sm">No expense data</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-card-border rounded-xl p-5">
      <div className="mb-4">
        <h3 className="font-semibold text-foreground">Spending Breakdown</h3>
        <p className="text-xs text-muted-foreground mt-0.5">By category</p>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="42%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
            nameKey="name"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            labelStyle={TOOLTIP_LABEL_STYLE}
            itemStyle={TOOLTIP_ITEM_STYLE}
            formatter={(v: number, name: string) => [`$${v.toFixed(2)}`, name]}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ fontSize: 11, color: "#94a3b8" }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
