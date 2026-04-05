import type { BalanceDataPoint, SpendingCategory, RecentTransaction, Transaction, MonthlyData } from '../types';

// ─── Dashboard Data ────────────────────────────────────────

export const balanceData: Record<string, BalanceDataPoint[]> = {
  '6M': [
    { month: 'Oct', value: 18450 },
    { month: 'Nov', value: 19200 },
    { month: 'Dec', value: 21340.50 },
    { month: 'Jan', value: 22100 },
    { month: 'Feb', value: 23800 },
    { month: 'Mar', value: 24563.80 },
  ],
  '3M': [
    { month: 'Jan', value: 22100 },
    { month: 'Feb', value: 23800 },
    { month: 'Mar', value: 24563.80 },
  ],
  '1M': [
    { month: 'Week 1', value: 23800 },
    { month: 'Week 2', value: 23950 },
    { month: 'Week 3', value: 24200 },
    { month: 'Week 4', value: 24563.80 },
  ],
};

export const spendingData: SpendingCategory[] = [
  { name: 'Food & Dining', value: 1245, color: 'var(--chart-4)' },
  { name: 'Transport', value: 680, color: 'var(--chart-5)' },
  { name: 'Shopping', value: 520, color: 'var(--chart-6)' },
  { name: 'Bills & Utilities', value: 485, color: 'var(--chart-7)' },
  { name: 'Entertainment', value: 390, color: 'var(--chart-8)' },
  { name: 'Health', value: 536, color: 'var(--chart-9)' },
];

export const recentTransactions: RecentTransaction[] = [
  { id: 1, desc: 'Grocery Shopping', category: 'Food', date: 'Mar 15, 2026', amount: -85.50, color: 'var(--chart-4)' },
  { id: 2, desc: 'Salary Deposit', category: 'Income', date: 'Mar 14, 2026', amount: 4200.00, color: 'var(--chart-2)' },
  { id: 3, desc: 'Electric Bill', category: 'Bills', date: 'Mar 12, 2026', amount: -124.30, color: 'var(--chart-7)' },
  { id: 4, desc: 'Uber Ride', category: 'Transport', date: 'Mar 10, 2026', amount: -24.50, color: 'var(--chart-5)' },
  { id: 5, desc: 'Netflix Subscription', category: 'Entertainment', date: 'Mar 08, 2026', amount: -15.99, color: 'var(--chart-8)' },
];

export const chartPeriodLabels: Record<string, string> = {
  '6M': 'Oct 2025 – Mar 2026',
  '3M': 'Jan 2026 – Mar 2026',
  '1M': 'March 2026',
};

export const dropdownLabels: Record<string, string> = {
  '6M': 'Last 6 Months',
  '3M': 'Last 3 Months',
  '1M': 'Last Month',
};

// ─── Transactions Data ─────────────────────────────────────

export function generateMockTransactions(): Transaction[] {
  return Array.from({ length: 64 }).map((_, i) => {
    const d = new Date(2026, 3, 5);
    d.setDate(d.getDate() - i);
    return {
      id: `tx-${i}`,
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      desc: i % 3 === 0 ? 'Grocery Shopping at Whole Foods' : i % 3 === 1 ? 'Salary Deposit' : 'Uber Ride',
      category: i % 3 === 0 ? 'Food' : i % 3 === 1 ? 'Income' : 'Transport',
      type: (i % 3 === 1 ? 'Income' : 'Expense') as Transaction['type'],
      amount: i % 3 === 1 ? 4200.00 : i % 3 === 0 ? -85.50 : -24.50,
      catColor: i % 3 === 0 ? 'var(--warning)' : i % 3 === 1 ? 'var(--income)' : 'var(--chart-5)',
    };
  });
}

export const ITEMS_PER_PAGE = 10;

export const categoryOptions = ['All Categories', 'Food', 'Transport', 'Income', 'Shopping'];
export const dateOptions = ['Date Range', 'Today', 'This Week', 'This Month', 'This Year'];
export const sortOptions = ['Sort by: Date', 'Sort by: Amount (High)', 'Sort by: Amount (Low)'];

export const categoryFormOptions = [
  { value: 'Food & Dining', label: 'Food & Dining' },
  { value: 'Transport', label: 'Transport' },
  { value: 'Shopping', label: 'Shopping' },
  { value: 'Bills & Utilities', label: 'Bills & Utilities' },
  { value: 'Income', label: 'Income' },
];

// ─── Insights Data ─────────────────────────────────────────

export const monthlyData: MonthlyData[] = [
  { month: 'Oct', income: 6800, expense: 4200, savings: 2600 },
  { month: 'Nov', income: 7100, expense: 4800, savings: 2300 },
  { month: 'Dec', income: 8400, expense: 5900, savings: 2500 },
  { month: 'Jan', income: 7800, expense: 4100, savings: 3700 },
  { month: 'Feb', income: 8200, expense: 4600, savings: 3600 },
  { month: 'Mar', income: 8420, expense: 3856, savings: 4564 },
];
