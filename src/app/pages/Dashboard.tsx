import React, { useState, useEffect, useRef } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowUpCircle,
  ArrowDownCircle,
  PiggyBank,
  ChevronDown,
  LucideIcon
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import {
  balanceData, spendingData, recentTransactions,
  chartPeriodLabels, dropdownLabels
} from '../data/mockData';

// ─── Summary Card ──────────────────────────────────────────

interface SummaryCardProps {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: LucideIcon;
  borderClass: string;
  iconClass: string;
}

function SummaryCard({ title, value, trend, trendUp, icon: Icon, borderClass, iconClass }: SummaryCardProps) {
  return (
    <div className={`bg-glass p-4 md:p-6 rounded-[16px] border border-[var(--border-color)] shadow-card hover:shadow-card-hover transition-smooth hover:-translate-y-[2px] relative overflow-hidden group border-l-4 ${borderClass}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-[11px] font-[500] tracking-[0.05em] uppercase text-[var(--text-secondary)] mb-1">{title}</p>
          <h3 className="text-[22px] md:text-[28px] font-[700] font-mono-amounts text-[var(--text-primary)]">{value}</h3>
        </div>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${iconClass}`}>
          <Icon
            size={20}
            className={iconClass.includes('text-white') ? '' : '[html:not(.dark)_&]:brightness-[0.65] [html:not(.dark)_&]:saturate-150'}
          />
        </div>
      </div>
      <div className="flex items-center gap-1">
        {trendUp ? (
          <TrendingUp size={14} className="text-[var(--income)]" />
        ) : (
          <TrendingDown size={14} className="text-[var(--income)]" />
        )}
        <span className="text-[13px] font-[500] text-[var(--income)]">{trend}</span>
      </div>
    </div>
  );
}

// ─── Period Dropdown ────────────────────────────────────────

interface PeriodDropdownProps {
  chartPeriod: string;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (period: string) => void;
  containerRef: React.RefObject<HTMLDivElement>;
}

const periods = ['6M', '3M', '1M'] as const;

function PeriodDropdown({ chartPeriod, isOpen, onToggle, onSelect, containerRef }: PeriodDropdownProps) {
  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={onToggle}
        className="flex items-center gap-2 bg-[var(--bg-surface)] border border-[var(--border-color)] px-4 py-2 rounded-full text-[14px] font-[500] text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-smooth w-fit"
      >
        {dropdownLabels[chartPeriod]} <ChevronDown size={16} className="text-[var(--text-secondary)]" />
      </button>
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-40 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-[12px] shadow-lg overflow-hidden z-10">
          {periods.map(period => (
            <button
              key={period}
              className={`w-full text-left px-4 py-2.5 text-[14px] transition-smooth ${
                chartPeriod === period
                  ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)] font-[600]'
                  : 'text-[var(--text-secondary)] font-[500] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]'
              }`}
              onClick={() => onSelect(period)}
            >
              {dropdownLabels[period]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Balance Chart ──────────────────────────────────────────

interface BalanceChartProps {
  chartPeriod: string;
  onPeriodChange: (period: string) => void;
}

function BalanceChart({ chartPeriod, onPeriodChange }: BalanceChartProps) {
  return (
    <section className="flex-1 md:w-[58%] bg-glass p-5 md:p-6 rounded-[16px] border border-[var(--border-color)] shadow-card">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-[18px] font-[600] text-[var(--text-primary)] mb-1">Balance Trend</h2>
          <p className="text-[13px] text-[var(--text-secondary)]">{chartPeriodLabels[chartPeriod]}</p>
        </div>
        <div className="flex items-center bg-[var(--bg-base)] rounded-full p-[2px] border border-[var(--border-color)]">
          {periods.map(period => (
            <button
              key={period}
              onClick={() => onPeriodChange(period)}
              className={`px-3 py-1 text-[13px] font-[500] rounded-full transition-smooth ${
                chartPeriod === period
                  ? 'bg-[var(--accent)] text-white shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>
      <div className="h-[240px] md:h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={balanceData[chartPeriod]} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.2} />
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.5} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--text-secondary)', fontWeight: 500 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--text-secondary)', fontWeight: 500 }} tickFormatter={(v) => `$${v / 1000}k`} />
            <RechartsTooltip
              contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}
              itemStyle={{ color: 'var(--text-primary)', fontWeight: 600, fontFamily: 'JetBrains Mono' }}
              labelStyle={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '4px' }}
              formatter={(value: number) => [`$${value.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, 'Balance']}
            />
            <Area type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" animationDuration={1500} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

// ─── Spending Donut ─────────────────────────────────────────

const totalSpending = spendingData.reduce((acc, curr) => acc + curr.value, 0);

function SpendingDonut() {
  return (
    <section className="w-full md:w-[42%] bg-glass p-5 md:p-6 rounded-[16px] border border-[var(--border-color)] shadow-card">
      <div className="mb-2">
        <h2 className="text-[18px] font-[600] text-[var(--text-primary)] mb-1">Spending Breakdown</h2>
        <p className="text-[13px] text-[var(--text-secondary)]">Mar 2026</p>
      </div>

      <div className="h-[200px] md:h-[220px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={spendingData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value" stroke="none">
              {spendingData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <RechartsTooltip
              contentStyle={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
              itemStyle={{ color: 'var(--text-primary)', fontWeight: 600 }}
              formatter={(value: number, name: string) => [`$${value} (${Math.round((value / totalSpending) * 100)}%)`, name]}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[22px] font-[700] text-[var(--text-primary)] font-mono-amounts">$3,856</span>
          <span className="text-[12px] text-[var(--text-secondary)]">Total Spent</span>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-2 gap-y-3 gap-x-2 overflow-x-auto pb-2">
        {spendingData.map(item => {
          const percent = Math.round((item.value / totalSpending) * 100);
          return (
            <div key={item.name} className="flex items-center gap-2 text-[13px] whitespace-nowrap">
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-[var(--text-primary)] font-[500] truncate flex-1">{item.name}</span>
              <span className="text-[var(--text-secondary)] font-mono-amounts text-[12px]">${item.value}</span>
              <span className="text-[var(--text-muted)] w-8 text-right">{percent}%</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─── Recent Transactions ────────────────────────────────────

function RecentTransactions() {
  return (
    <section className="bg-glass rounded-[16px] border border-[var(--border-color)] shadow-card overflow-hidden">
      <div className="p-5 md:p-6 flex items-center justify-between border-b border-[var(--border-color)]">
        <h2 className="text-[18px] font-[600] text-[var(--text-primary)]">Recent Transactions</h2>
        <a href="/transactions" className="text-[14px] font-[500] text-[var(--accent)] hover:underline flex items-center gap-1">
          View All <span>→</span>
        </a>
      </div>
      <div className="flex flex-col">
        {recentTransactions.map((tx, i) => (
          <div
            key={tx.id}
            className={`flex items-center p-4 hover:bg-[var(--bg-surface-hover)] transition-smooth cursor-pointer ${
              i !== recentTransactions.length - 1 ? 'border-b border-[var(--border-color)]' : ''
            }`}
          >
            <div className="w-9 h-9 rounded-full flex items-center justify-center mr-4 shadow-sm" style={{ backgroundColor: `${tx.color}20`, color: tx.color }}>
              {tx.amount > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-[500] text-[var(--text-primary)] truncate">{tx.desc}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[11px] font-[500] px-2 py-0.5 rounded-[4px] bg-[var(--bg-surface)] border border-[var(--border-color)] text-[var(--text-secondary)]">{tx.category}</span>
                <span className="text-[13px] text-[var(--text-secondary)]">{tx.date}</span>
              </div>
            </div>
            <div className={`text-[15px] font-[600] font-mono-amounts ${tx.amount > 0 ? 'text-[var(--income)]' : 'text-[var(--text-primary)]'}`}>
              {tx.amount > 0 ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Dashboard Page ─────────────────────────────────────────

export function Dashboard() {
  const [chartPeriod, setChartPeriod] = useState('6M');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePeriodSelect = (period: string) => {
    setChartPeriod(period);
    setIsDropdownOpen(false);
  };

  return (
    <div className="w-full max-w-[1360px] mx-auto px-4 md:px-8 py-6 md:py-8 flex flex-col gap-6 md:gap-8 animate-in fade-in duration-300">

      {/* Greeting */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-[600] tracking-[-0.01em] text-[var(--text-primary)] mb-1">
            {(() => {
              const hour = new Date().getHours();
              if (hour < 12) return 'Good morning';
              if (hour < 17) return 'Good afternoon';
              return 'Good evening';
            })()}, Lakshmi Narayana 👋
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)]">Here's your financial overview</p>
        </div>
        <PeriodDropdown
          chartPeriod={chartPeriod}
          isOpen={isDropdownOpen}
          onToggle={() => setIsDropdownOpen(!isDropdownOpen)}
          onSelect={handlePeriodSelect}
          containerRef={dropdownRef}
        />
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
        <SummaryCard title="TOTAL BALANCE" value="$24,563.80" trend="12.5% vs last month" trendUp icon={Wallet} borderClass="border-l-[var(--accent)]" iconClass="bg-[rgba(129,140,248,0.1)] text-[var(--accent)]" />
        <SummaryCard title="INCOME" value="$8,420.00" trend="8.2%" trendUp icon={ArrowUpCircle} borderClass="border-l-[var(--income)]" iconClass="bg-[var(--income-bg)] text-[var(--income)]" />
        <SummaryCard title="EXPENSES" value="$3,856.20" trend="3.1%" trendUp={false} icon={ArrowDownCircle} borderClass="border-l-[var(--expense)]" iconClass="bg-[var(--expense-bg)] text-[var(--expense)]" />
        <SummaryCard title="SAVINGS RATE" value="54.2%" trend="5.4%" trendUp icon={PiggyBank} borderClass="border-l-[var(--warning)]" iconClass="bg-[rgba(251,191,36,0.1)] text-[var(--warning)]" />
      </div>

      {/* Charts */}
      <div className="flex flex-col md:flex-row gap-5">
        <BalanceChart chartPeriod={chartPeriod} onPeriodChange={setChartPeriod} />
        <SpendingDonut />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions />
    </div>
  );
}
