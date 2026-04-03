# 💰 Zorvyn Finance Dashboard

A modern, feature-rich personal finance dashboard built with React, TypeScript, and Tailwind CSS. Track your income, expenses, and gain valuable insights into your spending patterns with beautiful visualizations and an intuitive interface.

![Finance Dashboard](public/opengraph.jpg)

## ✨ Features

### 📊 Dashboard Overview
- **Real-time Balance Tracking** - Monitor your total balance, income, and expenses at a glance
- **Interactive Charts** - Visualize your financial trends with beautiful line and pie charts
- **Recent Transactions** - Quick access to your latest financial activities
- **Monthly Trends** - Track balance changes over the last 6 months

### 💳 Transaction Management
- **Complete CRUD Operations** - Add, edit, and delete transactions (admin role)
- **Advanced Filtering** - Filter by type (income/expense), category, and search terms
- **Smart Sorting** - Sort by date, amount, or description in ascending/descending order
- **Category Organization** - 10 predefined categories including Food & Dining, Shopping, Transport, Entertainment, Health, Bills & Utilities, Salary, Freelance, Investment, and Other

### 📈 Financial Insights
- **Spending Analysis** - Identify your top spending categories
- **Savings Rate Calculator** - Track your savings percentage with smart recommendations
- **Month-over-Month Comparison** - Compare income and expenses across months
- **Visual Breakdowns** - Interactive bar charts showing spending by category
- **Trend Indicators** - See if your finances are improving or need attention

### 🎨 Modern UI/UX
- **Dark Theme** - Easy on the eyes with a sleek dark interface
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations** - Polished transitions and interactions
- **Accessible Components** - Built with Radix UI primitives for accessibility
- **Role-based Access** - Admin and viewer roles with appropriate permissions

## 🚀 Tech Stack

- **Frontend Framework:** React 18.3.1
- **Language:** TypeScript
- **Build Tool:** Vite 6.0.11
- **Styling:** Tailwind CSS 4.0.0
- **UI Components:** Radix UI
- **Charts:** Recharts 2.15.2
- **Routing:** Wouter 3.3.5
- **Icons:** Lucide React
- **Form Handling:** React Hook Form + Zod validation
- **State Management:** React Context API

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/Gagansoni485/zorvyn-dashboard.git
cd zorvyn-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run serve` - Preview production build locally
- `npm run typecheck` - Run TypeScript type checking

## 📁 Project Structure

```
finance-dashboard/
├── public/
│   ├── favicon.svg
│   └── opengraph.jpg
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components (55 components)
│   │   ├── BalanceTrendChart.tsx
│   │   ├── Layout.tsx
│   │   ├── RecentTransactions.tsx
│   │   ├── SpendingPieChart.tsx
│   │   ├── SummaryCards.tsx
│   │   └── TransactionModal.tsx
│   ├── context/
│   │   └── AppContext.tsx   # Global state management
│   ├── data/
│   │   └── mockData.ts      # Sample transaction data
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── lib/
│   │   └── utils.ts         # Utility functions
│   ├── pages/
│   │   ├── Dashboard.tsx    # Main dashboard view
│   │   ├── Insights.tsx     # Financial insights page
│   │   ├── Transactions.tsx # Transaction management
│   │   └── not-found.tsx    # 404 page
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── components.json
```

## 🎯 Key Components

### Dashboard
The main landing page displaying:
- Summary cards with total balance, income, and expenses
- 6-month balance trend line chart
- Spending breakdown pie chart
- Recent transactions list

### Transactions
Full transaction management interface with:
- Search functionality
- Type and category filters
- Sortable columns
- Add/Edit/Delete operations (admin only)
- Responsive table layout

### Insights
Advanced analytics page featuring:
- Top spending category identification
- Savings rate calculation with recommendations
- Income and expense trend analysis
- Month-over-month comparison table
- Category spending bar chart

## 🔐 Role-Based Access

The dashboard supports two user roles:

- **Admin** - Full access to create, edit, and delete transactions
- **Viewer** - Read-only access to view dashboard and insights

Toggle between roles using the role switcher in the navigation bar.

## 🎨 Customization

### Adding New Categories
Edit `src/data/mockData.ts` to add new transaction categories:

```typescript
export type TransactionCategory =
  | "Food & Dining"
  | "Your New Category"
  // ... other categories
```

### Modifying Theme
The project uses Tailwind CSS with CSS variables. Customize colors in `src/index.css`:

```css
:root {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... other variables */
}
```

## 📊 Sample Data

The dashboard comes with 25 sample transactions spanning April 2024, including:
- Monthly salary and bonus payments
- Freelance income
- Various expense categories
- Investment returns

Replace mock data in `src/data/mockData.ts` with your own data or connect to a backend API.

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder, ready to deploy to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Gagan Soni**
- GitHub: [@Gagansoni485](https://github.com/Gagansoni485)

## 🙏 Acknowledgments

- [Radix UI](https://www.radix-ui.com/) for accessible component primitives
- [Recharts](https://recharts.org/) for beautiful chart components
- [Lucide](https://lucide.dev/) for the icon set
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

---

⭐ If you find this project helpful, please consider giving it a star on GitHub!
