import React, { useState } from 'react';
import {
  ChevronDown, Utensils, MonitorSmartphone, Sparkles,
  ArrowUpRight, ArrowDownRight, Home, Plane
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, AreaChart, Area, ReferenceLine
} from 'recharts';
import { monthlyData } from '../data/mockData';
import type { PeriodData, TopExpense, InsightItem } from '../types';

// ─── Period Data ────────────────────────────────────────────

const periodDataMap: Record<string, PeriodData> = {
  'March 2026': {
    highestCategory: { name: 'Food & Dining', amount: 1245.80, percentage: 32, icon: <Utensils size={24} />, color: 'var(--chart-4)' },
    largeExpense: { name: 'Electronics — MacBook Pro', amount: 1299.00, date: 'Mar 2, 2026', icon: <MonitorSmartphone size={24} />, color: 'var(--expense)' },
    thisMonth: { percentage: 54.2, trend: 'up', trendValue: '5.4%' },
    expenses: [
      { id: 1, desc: 'MacBook Pro', category: 'Shopping', amount: 1299.00, color: 'var(--chart-6)' },
      { id: 2, desc: 'Apartment Rent', category: 'Bills', amount: 1200.00, color: 'var(--chart-7)' },
      { id: 3, desc: 'Grocery Shopping', category: 'Food', amount: 285.50, color: 'var(--chart-4)' },
      { id: 4, desc: 'Car Insurance', category: 'Transport', amount: 185.00, color: 'var(--chart-5)' },
      { id: 5, desc: 'Electric Bill', category: 'Bills', amount: 124.30, color: 'var(--chart-7)' },
    ],
    insights: [
      { id: 1, icon: '📊', text: <>Your <span className="text-[var(--text-primary)] font-[500]">Food & Dining</span> spending increased <span className="text-[var(--expense)] font-[500]">23%</span> compared to your 3-month average.</> },
      { id: 2, icon: '💰', text: <>You saved <span className="text-[var(--income)] font-[500]">$4,563</span> this month — your best month in 6 months!</> },
      { id: 3, icon: '📉', text: <>Transport costs dropped <span className="text-[var(--income)] font-[500]">15%</span> — great job optimizing commute expenses.</> },
    ],
  },
  'February 2026': {
    highestCategory: { name: 'Housing', amount: 1450.00, percentage: 41, icon: <Home size={24} />, color: 'var(--chart-7)' },
    largeExpense: { name: 'Car Maintenance', amount: 450.00, date: 'Feb 14, 2026', icon: <MonitorSmartphone size={24} />, color: 'var(--expense)' },
    thisMonth: { percentage: 48.1, trend: 'down', trendValue: '2.1%' },
    expenses: [
      { id: 1, desc: 'Apartment Rent', category: 'Bills', amount: 1200.00, color: 'var(--chart-7)' },
      { id: 2, desc: 'Car Repairs', category: 'Transport', amount: 450.00, color: 'var(--chart-5)' },
      { id: 3, desc: 'Grocery Shopping', category: 'Food', amount: 310.20, color: 'var(--chart-4)' },
      { id: 4, desc: 'Heating Bill', category: 'Bills', amount: 195.00, color: 'var(--chart-7)' },
      { id: 5, desc: 'Internet', category: 'Bills', amount: 89.99, color: 'var(--chart-6)' },
    ],
    insights: [
      { id: 1, icon: '📊', text: <>Your <span className="text-[var(--text-primary)] font-[500]">Housing</span> costs were stable compared to last month.</> },
      { id: 2, icon: '⚠️', text: <>Unexpected <span className="text-[var(--expense)] font-[500]">Car Maintenance</span> affected your savings rate.</> },
      { id: 3, icon: '💡', text: <>Consider reviewing your utility providers to lower your <span className="text-[var(--text-primary)] font-[500]">Heating Bill</span>.</> },
    ],
  },
  'January 2026': {
    highestCategory: { name: 'Travel', amount: 850.00, percentage: 28, icon: <Plane size={24} />, color: 'var(--chart-5)' },
    largeExpense: { name: 'New Year Trip', amount: 850.00, date: 'Jan 5, 2026', icon: <Plane size={24} />, color: 'var(--expense)' },
    thisMonth: { percentage: 61.5, trend: 'up', trendValue: '12.4%' },
    expenses: [
      { id: 1, desc: 'Apartment Rent', category: 'Bills', amount: 1200.00, color: 'var(--chart-7)' },
      { id: 2, desc: 'Flight Tickets', category: 'Travel', amount: 850.00, color: 'var(--chart-5)' },
      { id: 3, desc: 'New Clothes', category: 'Shopping', amount: 420.00, color: 'var(--chart-6)' },
      { id: 4, desc: 'Grocery Shopping', category: 'Food', amount: 290.00, color: 'var(--chart-4)' },
      { id: 5, desc: 'Gym Membership', category: 'Health', amount: 150.00, color: 'var(--chart-7)' },
    ],
    insights: [
      { id: 1, icon: '✈️', text: <>Travel expenses made up a significant portion of your spending.</> },
      { id: 2, icon: '💰', text: <>Despite the trip, you still saved <span className="text-[var(--income)] font-[500]">$3,700</span>.</> },
      { id: 3, icon: '📈', text: <>Shopping costs were <span className="text-[var(--expense)] font-[500]">higher</span> than usual due to holiday sales.</> },
    ],
  },
};

const periodKeys = Object.keys(periodDataMap);

// ─── Sub-components ─────────────────────────────────────────

function HighlightCard({ label, children, borderColor }: { label: string; children: React.ReactNode; borderColor: string }) {
  return (
    <div className="bg-glass p-5 rounded-[16px] border border-[var(--border-color)] border-l-[3px] shadow-card transition-colors duration-300" style={{ borderLeftColor: borderColor }}>
      <p className="text-[11px] font-[500] uppercase tracking-[0.05em] text-[var(--text-secondary)] mb-4">{label}</p>
      {children}
    </div>
  );
}

function SavingsRing({ percentage, trend, trendValue }: PeriodData['thisMonth']) {
  const dashOffset = 283 * (1 - percentage / 100);
  return (
    <div className="bg-glass p-5 rounded-[16px] border border-[var(--border-color)] border-l-[3px] border-l-[var(--accent)] shadow-card flex flex-col justify-between">
      <p className="text-[11px] font-[500] uppercase tracking-[0.05em] text-[var(--text-secondary)] mb-4">SAVINGS RATE THIS MONTH</p>
      <div className="flex items-center gap-6">
        <div className="relative w-20 h-20 flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--bg-surface)" strokeWidth="10" />
            <circle
              cx="50" cy="50" r="45" fill="none"
              stroke="url(#accent-grad)" strokeWidth="10"
              strokeDasharray="283" strokeDashoffset={dashOffset}
              strokeLinecap="round" className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="accent-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div>
          <p className="text-[32px] font-[700] font-mono-amounts text-[var(--text-primary)] mb-1">{percentage}%</p>
          <div className="flex items-center gap-1">
            {trend === 'up' ? (
              <ArrowUpRight size={14} className="text-[var(--income)]" />
            ) : (
              <ArrowDownRight size={14} className="text-[var(--expense)]" />
            )}
            <span className={`text-[13px] font-[500] ${trend === 'up' ? 'text-[var(--income)]' : 'text-[var(--expense)]'}`}>
              {trendValue} vs last month
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpenseRankItem({ expense, rank }: { expense: TopExpense; rank: number }) {
  return (
    <div className="relative group flex items-center justify-between p-2 -mx-2 rounded-[8px] hover:bg-[rgba(255,255,255,0.02)] transition-smooth overflow-hidden">
      <div
        className="absolute inset-y-0 left-0 bg-[var(--bg-surface-hover)] opacity-50 z-0 rounded-[6px] transition-all duration-500"
        style={{ width: `${(expense.amount / 1300) * 100}%` }}
      />
      <div className="relative z-10 flex items-center gap-3">
        <div className="w-7 h-7 rounded-full bg-[rgba(129,140,248,0.15)] text-[var(--accent)] text-[12px] font-[700] flex items-center justify-center">
          {rank}
        </div>
        <div>
          <p className="text-[14px] font-[500] text-[var(--text-primary)]">{expense.desc}</p>
          <span className="text-[11px] font-[500] px-2 py-0.5 rounded-[4px] mt-1 inline-block" style={{ backgroundColor: `${expense.color}26`, color: expense.color }}>
            {expense.category}
          </span>
        </div>
      </div>
      <div className="relative z-10 text-[15px] font-[600] font-mono-amounts text-[var(--expense)]">
        ${expense.amount.toFixed(2)}
      </div>
    </div>
  );
}

// ─── Chart Config ───────────────────────────────────────────

const axisTickStyle = { fontSize: 11, fill: 'var(--text-secondary)', fontWeight: 500 };
const tooltipStyle = { backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '8px' };

// ─── Insights Page ──────────────────────────────────────────

export function Insights() {
  const [selectedPeriod, setSelectedPeriod] = useState('March 2026');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const data = periodDataMap[selectedPeriod];

  return (
    <div className="w-full max-w-[1360px] mx-auto px-4 md:px-8 py-6 md:py-8 flex flex-col gap-6 md:gap-8 animate-in fade-in duration-300">

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative">
        <div>
          <h1 className="text-[24px] font-[600] tracking-[-0.01em] text-[var(--text-primary)] mb-1">Insights</h1>
          <p className="text-[14px] text-[var(--text-secondary)]">Understand your spending patterns and financial health</p>
        </div>
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 bg-[var(--bg-surface)] border border-[var(--border-color)] px-4 py-2 rounded-[10px] text-[14px] font-[500] text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-smooth w-fit shadow-sm"
          >
            {selectedPeriod} <ChevronDown size={16} className={`text-[var(--text-secondary)] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
          {isDropdownOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-48 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-[12px] shadow-modal z-50 overflow-hidden py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                {periodKeys.map(period => (
                  <button
                    key={period}
                    onClick={() => { setSelectedPeriod(period); setIsDropdownOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-[14px] font-[500] hover:bg-[var(--bg-surface-hover)] transition-smooth ${
                      selectedPeriod === period ? 'text-[var(--accent)] bg-[rgba(129,140,248,0.05)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </header>

      {/* Highlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        <HighlightCard label="HIGHEST CATEGORY" borderColor={data.highestCategory.color}>
          <div className="flex items-start justify-between mb-2">
            <div>
              <h2 className="text-[18px] font-[600] text-[var(--text-primary)] mb-1">{data.highestCategory.name}</h2>
              <p className="text-[28px] font-[700] font-mono-amounts text-[var(--text-primary)]">${data.highestCategory.amount.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300" style={{ backgroundColor: `${data.highestCategory.color}26`, color: data.highestCategory.color }}>
              {data.highestCategory.icon}
            </div>
          </div>
          <div className="mt-4">
            <div className="h-1.5 w-full bg-[var(--bg-surface)] rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-500" style={{ width: `${data.highestCategory.percentage}%`, backgroundColor: data.highestCategory.color }} />
            </div>
            <p className="text-[13px] text-[var(--text-secondary)] mt-2">{data.highestCategory.percentage}% of total spending</p>
          </div>
        </HighlightCard>

        <HighlightCard label="RECENT LARGE EXPENSE" borderColor={data.largeExpense.color}>
          <div className="flex items-start justify-between mb-2">
            <div>
              <h2 className="text-[18px] font-[600] text-[var(--text-primary)] mb-1">{data.largeExpense.name}</h2>
              <p className="text-[28px] font-[700] font-mono-amounts text-[var(--expense)]">${data.largeExpense.amount.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300" style={{ backgroundColor: `${data.largeExpense.color}26`, color: data.largeExpense.color }}>
              {data.largeExpense.icon}
            </div>
          </div>
          <p className="text-[13px] text-[var(--text-secondary)] mt-auto pt-5">{data.largeExpense.date}</p>
        </HighlightCard>

        <SavingsRing {...data.thisMonth} />
      </div>

      {/* Income vs Expenses Chart — Premium Redesign */}
      <section className="bg-glass p-5 md:p-6 rounded-[16px] border border-[var(--border-color)] shadow-card overflow-hidden">
        <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h2 className="text-[18px] font-[600] text-[var(--text-primary)] mb-1">Income vs Expenses</h2>
            <p className="text-[13px] text-[var(--text-secondary)]">6-month comparison · Oct 2025 – Mar 2026</p>
          </div>
          <div className="flex items-center gap-5 text-[13px] font-[500]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ background: 'linear-gradient(135deg, #34d399, #10b981)' }} />
              <span className="text-[var(--text-secondary)]">Income</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ background: 'linear-gradient(135deg, #f87171, #ef4444)' }} />
              <span className="text-[var(--text-secondary)]">Expenses</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ background: 'linear-gradient(135deg, #818cf8, #6366f1)' }} />
              <span className="text-[var(--text-secondary)]">Net Savings</span>
            </div>
          </div>
        </div>

        {/* Summary Pills */}
        <div className="flex flex-wrap gap-3 mb-6">
          {(() => {
            const totalIncome = monthlyData.reduce((s, d) => s + d.income, 0);
            const totalExpense = monthlyData.reduce((s, d) => s + d.expense, 0);
            const totalSavings = monthlyData.reduce((s, d) => s + d.savings, 0);
            return (
              <>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(16,185,129,0.08)] border border-[rgba(16,185,129,0.15)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                  <span className="text-[12px] font-[600] text-[#10b981] font-mono-amounts">
                    ${(totalIncome / 1000).toFixed(1)}k
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">total income</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(239,68,68,0.08)] border border-[rgba(239,68,68,0.15)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
                  <span className="text-[12px] font-[600] text-[#ef4444] font-mono-amounts">
                    ${(totalExpense / 1000).toFixed(1)}k
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">total spent</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(99,102,241,0.08)] border border-[rgba(99,102,241,0.15)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6366f1]" />
                  <span className="text-[12px] font-[600] text-[#6366f1] font-mono-amounts">
                    ${(totalSavings / 1000).toFixed(1)}k
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">net saved</span>
                </div>
              </>
            );
          })()}
        </div>

        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyData}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              barCategoryGap="22%"
              barGap={4}
            >
              <defs>
                {/* Income Gradient */}
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={1} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0.85} />
                </linearGradient>
                {/* Expense Gradient */}
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f87171" stopOpacity={1} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0.85} />
                </linearGradient>
                {/* Savings Gradient */}
                <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a5b4fc" stopOpacity={1} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0.85} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="4 4"
                vertical={false}
                stroke="var(--border-color)"
                opacity={0.3}
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--text-secondary)', fontWeight: 500 }}
                dy={12}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: 'var(--text-muted)', fontWeight: 500 }}
                tickFormatter={(v: number) => `$${v / 1000}k`}
                width={50}
              />
              <Tooltip
                cursor={{ fill: 'rgba(129,140,248,0.06)', radius: 8 }}
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null;
                  return (
                    <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-[14px] px-4 py-3 shadow-modal backdrop-blur-md min-w-[180px]">
                      <p className="text-[13px] font-[600] text-[var(--text-primary)] mb-2.5 pb-2 border-b border-[var(--border-color)]">{label} 2026</p>
                      {payload.map((entry, i: number) => {
                        const icons: Record<string, string> = { income: '↑', expense: '↓', savings: '◆' };
                        const labels: Record<string, string> = { income: 'Income', expense: 'Expenses', savings: 'Savings' };
                        const colors: Record<string, string> = { income: '#10b981', expense: '#ef4444', savings: '#6366f1' };
                        const key = String(entry.dataKey || '');
                        return (
                          <div key={i} className="flex items-center justify-between gap-6 py-1">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colors[key] || entry.color }} />
                              <span className="text-[12px] text-[var(--text-secondary)]">{icons[key]} {labels[key] || key}</span>
                            </div>
                            <span className="text-[13px] font-[600] font-mono-amounts text-[var(--text-primary)]">
                              ${(entry.value || 0).toLocaleString()}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  );
                }}
              />
              <Bar
                dataKey="income"
                fill="url(#incomeGrad)"
                radius={[6, 6, 0, 0]}
                maxBarSize={40}
              />
              <Bar
                dataKey="expense"
                fill="url(#expenseGrad)"
                radius={[6, 6, 0, 0]}
                maxBarSize={40}
              />
              <Bar
                dataKey="savings"
                fill="url(#savingsGrad)"
                radius={[6, 6, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Bottom Row */}
      <div className="flex flex-col md:flex-row gap-5">
        {/* Savings Trend */}
        <section className="flex-1 md:w-[55%] bg-glass p-5 md:p-6 rounded-[16px] border border-[var(--border-color)] shadow-card">
          <div className="mb-6">
            <h2 className="text-[18px] font-[600] text-[var(--text-primary)] mb-1">Monthly Savings</h2>
            <p className="text-[13px] text-[var(--text-secondary)]">Average: $3,210 / mo</p>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="savingsColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={axisTickStyle} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={axisTickStyle} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  itemStyle={{ color: '#6366f1', fontWeight: 600, fontFamily: 'JetBrains Mono' }}
                  labelStyle={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '4px' }}
                  formatter={(value: number) => [`+$${value.toLocaleString()}`, 'Savings']}
                />
                <ReferenceLine y={3210} stroke="var(--text-muted)" strokeDasharray="3 3" />
                <Area type="monotone" dataKey="savings" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#savingsColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Top 5 Expenses */}
        <section className="w-full md:w-[45%] bg-glass p-5 md:p-6 rounded-[16px] border border-[var(--border-color)] shadow-card">
          <h2 className="text-[18px] font-[600] text-[var(--text-primary)] mb-6">Largest Expenses ({selectedPeriod})</h2>
          <div className="flex flex-col gap-4">
            {data.expenses.map((exp, i) => (
              <ExpenseRankItem key={exp.id} expense={exp} rank={i + 1} />
            ))}
          </div>
        </section>
      </div>

      {/* AI Insights Banner */}
      <section className="w-full bg-[rgba(129,140,248,0.03)] p-5 md:p-6 rounded-[16px] border border-[var(--border-color)] border-l-[3px] border-l-[var(--accent)] shadow-card relative overflow-hidden group">
        <div className="absolute inset-0 border-[3px] border-[var(--accent-gradient)] opacity-0 group-hover:opacity-20 animate-pulse pointer-events-none rounded-[16px]" />
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full bg-[var(--accent-gradient)] flex items-center justify-center text-white shadow-sm">
            <Sparkles size={16} />
          </div>
          <h3 className="text-[16px] md:text-[18px] font-[600] text-[var(--text-primary)]">Smart Insights ({selectedPeriod})</h3>
        </div>
        <ul className="flex flex-col gap-3">
          {data.insights.map((insight) => (
            <li key={insight.id} className="flex items-start gap-3">
              <span className="text-[18px] leading-none mt-0.5">{insight.icon}</span>
              <p className="text-[14px] text-[var(--text-secondary)]">{insight.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
