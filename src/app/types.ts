import type React from 'react';

export type Role = 'Viewer' | 'Admin';
export type Theme = 'light' | 'dark';
export type TransactionType = 'Income' | 'Expense';

export interface Transaction {
  id: string;
  date: string;
  desc: string;
  category: string;
  type: TransactionType;
  amount: number;
  catColor: string;
}

export interface BalanceDataPoint {
  month: string;
  value: number;
}

export interface SpendingCategory {
  name: string;
  value: number;
  color: string;
}

export interface RecentTransaction {
  id: number;
  desc: string;
  category: string;
  date: string;
  amount: number;
  color: string;
}

export interface MonthlyData {
  month: string;
  income: number;
  expense: number;
  savings: number;
}

export interface InsightItem {
  id: number;
  icon: string;
  text: React.ReactNode;
}

export interface TopExpense {
  id: number;
  desc: string;
  category: string;
  amount: number;
  color: string;
}

export interface PeriodData {
  highestCategory: {
    name: string;
    amount: number;
    percentage: number;
    icon: React.ReactNode;
    color: string;
  };
  largeExpense: {
    name: string;
    amount: number;
    date: string;
    icon: React.ReactNode;
    color: string;
  };
  thisMonth: {
    percentage: number;
    trend: 'up' | 'down';
    trendValue: string;
  };
  expenses: TopExpense[];
  insights: InsightItem[];
}
