export type TransactionCategory =
  | "Food & Dining"
  | "Shopping"
  | "Transport"
  | "Entertainment"
  | "Health"
  | "Bills & Utilities"
  | "Salary"
  | "Freelance"
  | "Investment"
  | "Other";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
}

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "t1",  date: "2024-04-01", description: "Monthly Salary",        amount: 5200,   category: "Salary",           type: "income"  },
  { id: "t2",  date: "2024-04-02", description: "Grocery Store",         amount: 87.45,  category: "Food & Dining",    type: "expense" },
  { id: "t3",  date: "2024-04-03", description: "Uber Ride",             amount: 14.20,  category: "Transport",        type: "expense" },
  { id: "t4",  date: "2024-04-04", description: "Netflix Subscription",  amount: 15.99,  category: "Entertainment",    type: "expense" },
  { id: "t5",  date: "2024-04-05", description: "Freelance Project",     amount: 800,    category: "Freelance",        type: "income"  },
  { id: "t6",  date: "2024-04-06", description: "Electricity Bill",      amount: 95.00,  category: "Bills & Utilities",type: "expense" },
  { id: "t7",  date: "2024-04-07", description: "Restaurant Dinner",     amount: 64.00,  category: "Food & Dining",    type: "expense" },
  { id: "t8",  date: "2024-04-08", description: "Online Shopping",       amount: 130.00, category: "Shopping",         type: "expense" },
  { id: "t9",  date: "2024-04-10", description: "Gym Membership",        amount: 45.00,  category: "Health",           type: "expense" },
  { id: "t10", date: "2024-04-11", description: "Investment Return",     amount: 320.00, category: "Investment",       type: "income"  },
  { id: "t11", date: "2024-04-12", description: "Coffee Shop",           amount: 12.50,  category: "Food & Dining",    type: "expense" },
  { id: "t12", date: "2024-04-13", description: "Bus Pass",              amount: 30.00,  category: "Transport",        type: "expense" },
  { id: "t13", date: "2024-04-14", description: "Clothing Store",        amount: 210.00, category: "Shopping",         type: "expense" },
  { id: "t14", date: "2024-04-15", description: "Internet Bill",         amount: 60.00,  category: "Bills & Utilities",type: "expense" },
  { id: "t15", date: "2024-04-16", description: "Concert Ticket",        amount: 75.00,  category: "Entertainment",    type: "expense" },
  { id: "t16", date: "2024-04-17", description: "Doctor Visit",          amount: 50.00,  category: "Health",           type: "expense" },
  { id: "t17", date: "2024-04-18", description: "Bonus Payment",         amount: 1000,   category: "Salary",           type: "income"  },
  { id: "t18", date: "2024-04-19", description: "Amazon Purchase",       amount: 55.99,  category: "Shopping",         type: "expense" },
  { id: "t19", date: "2024-04-20", description: "Pizza Delivery",        amount: 32.00,  category: "Food & Dining",    type: "expense" },
  { id: "t20", date: "2024-04-22", description: "Parking Fee",           amount: 10.00,  category: "Transport",        type: "expense" },
  { id: "t21", date: "2024-04-23", description: "Streaming Music",       amount: 9.99,   category: "Entertainment",    type: "expense" },
  { id: "t22", date: "2024-04-24", description: "Freelance Invoice",     amount: 450,    category: "Freelance",        type: "income"  },
  { id: "t23", date: "2024-04-25", description: "Water Bill",            amount: 35.00,  category: "Bills & Utilities",type: "expense" },
  { id: "t24", date: "2024-04-26", description: "Pharmacy",              amount: 22.50,  category: "Health",           type: "expense" },
  { id: "t25", date: "2024-04-28", description: "Tech Gadget",           amount: 199.00, category: "Shopping",         type: "expense" },
];

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
}

export const MONTHLY_DATA: MonthlyData[] = [
  { month: "Nov", income: 5500,  expenses: 3200 },
  { month: "Dec", income: 6100,  expenses: 4100 },
  { month: "Jan", income: 5400,  expenses: 3500 },
  { month: "Feb", income: 5800,  expenses: 3700 },
  { month: "Mar", income: 6200,  expenses: 3900 },
  { month: "Apr", income: 7770,  expenses: 1248.62 },
];

export function getSpendingByCategory(transactions: Transaction[]) {
  const map: Record<string, number> = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }))
    .sort((a, b) => b.value - a.value);
}

export function getSummary(transactions: Transaction[]) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  return {
    totalBalance: parseFloat((income - expenses).toFixed(2)),
    totalIncome: parseFloat(income.toFixed(2)),
    totalExpenses: parseFloat(expenses.toFixed(2)),
  };
}
