import { SummaryCards } from "@/components/SummaryCards";
import { BalanceTrendChart } from "@/components/BalanceTrendChart";
import { SpendingPieChart } from "@/components/SpendingPieChart";
import { RecentTransactions } from "@/components/RecentTransactions";
import { useApp } from "@/context/AppContext";

export default function Dashboard() {
  const { transactions } = useApp();

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Your financial overview for April 2024</p>
      </div>

      <SummaryCards transactions={transactions} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <BalanceTrendChart />
        </div>
        <div className="lg:col-span-1">
          <SpendingPieChart transactions={transactions} />
        </div>
      </div>

      <RecentTransactions transactions={transactions} />
    </div>
  );
}
