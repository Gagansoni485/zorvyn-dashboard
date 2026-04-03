import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Lightbulb,
  Sun,
  Moon,
  User,
  ChevronDown,
  Wallet,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { ReactNode } from "react";

const NAV_ITEMS = [
  { path: "/",             label: "Dashboard",    icon: LayoutDashboard },
  { path: "/transactions", label: "Transactions", icon: ArrowLeftRight  },
  { path: "/insights",     label: "Insights",     icon: Lightbulb       },
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { role, setRole, isDark, toggleDark } = useApp();

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-sidebar border-r border-sidebar-border shrink-0">
        {/* Brand */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Wallet className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-sidebar-foreground tracking-tight">FinanceIQ</span>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 px-3 py-4 flex-1">
          {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
            const active = location === path;
            return (
              <Link
                key={path}
                href={path}
                data-testid={`nav-${label.toLowerCase()}`}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Role selector */}
        <div className="px-3 pb-4 border-t border-sidebar-border pt-4">
          <p className="text-xs text-sidebar-foreground/50 uppercase tracking-wider mb-2 px-3">Role</p>
          <div className="flex flex-col gap-1">
            {(["admin", "viewer"] as const).map((r) => (
              <button
                key={r}
                data-testid={`role-btn-${r}`}
                onClick={() => setRole(r)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                  role === r
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    : "text-sidebar-foreground/60 hover:bg-sidebar-accent/60"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                {r.charAt(0).toUpperCase() + r.slice(1)}
                {role === r && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-14 flex items-center justify-between px-4 md:px-6 border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
          {/* Mobile brand */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <Wallet className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-bold text-base text-foreground">FinanceIQ</span>
          </div>

          {/* Mobile nav */}
          <div className="flex md:hidden items-center gap-1">
            {NAV_ITEMS.map(({ path, icon: Icon }) => (
              <Link
                key={path}
                href={path}
                className={`p-2 rounded-lg transition-colors ${location === path ? "text-primary" : "text-muted-foreground"}`}
              >
                <Icon className="w-4 h-4" />
              </Link>
            ))}
          </div>

          <div className="hidden md:block" />

          <div className="flex items-center gap-2">
            {/* Role dropdown – desktop */}
            <div className="hidden md:flex items-center gap-1.5 bg-secondary text-secondary-foreground rounded-lg px-3 py-1.5 text-sm">
              <User className="w-3.5 h-3.5" />
              <select
                data-testid="role-select"
                value={role}
                onChange={(e) => setRole(e.target.value as "admin" | "viewer")}
                className="bg-transparent border-none outline-none text-sm cursor-pointer pr-1"
              >
                <option value="admin">Admin</option>
                <option value="viewer">Viewer</option>
              </select>
              <ChevronDown className="w-3 h-3 opacity-50" />
            </div>

            {/* Dark mode toggle */}
            <button
              data-testid="toggle-dark"
              onClick={toggleDark}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
