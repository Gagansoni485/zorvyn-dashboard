import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import type { Transaction } from "@/data/mockData";
import { getSummary } from "@/data/mockData";

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

interface CardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  iconBg: string;
  change?: string;
  changePositive?: boolean;
}

function Card({ title, value, icon, iconBg, change, changePositive }: CardProps) {
  return (
    <div className="bg-card border border-card-border rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground font-medium">{title}</span>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground tracking-tight">{value}</p>
        {change && (
          <p className={`text-xs mt-1 flex items-center gap-1 ${changePositive ? "text-emerald-500" : "text-rose-500"}`}>
            {changePositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {change} from last month
          </p>
        )}
      </div>
    </div>
  );
}

export function SummaryCards({ transactions }: { transactions: Transaction[] }) {
  const { totalBalance, totalIncome, totalExpenses } = getSummary(transactions);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <Card
        title="Total Balance"
        value={fmt(totalBalance)}
        icon={<Wallet className="w-4 h-4 text-violet-400" />}
        iconBg="bg-violet-500/15"
        change="+12.5%"
        changePositive={true}
      />
      <Card
        title="Total Income"
        value={fmt(totalIncome)}
        icon={<TrendingUp className="w-4 h-4 text-emerald-400" />}
        iconBg="bg-emerald-500/15"
        change="+8.2%"
        changePositive={true}
      />
      <Card
        title="Total Expenses"
        value={fmt(totalExpenses)}
        icon={<TrendingDown className="w-4 h-4 text-rose-400" />}
        iconBg="bg-rose-500/15"
        change="+3.1%"
        changePositive={false}
      />
    </div>
  );
}
