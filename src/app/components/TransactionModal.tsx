import React from 'react';
import { X, Calendar, ChevronDown } from 'lucide-react';
import type { TransactionType } from '../types';
import { categoryFormOptions } from '../data/mockData';

interface TransactionModalProps {
  isOpen: boolean;
  editingId: string | null;
  desc: string;
  amount: string;
  type: TransactionType;
  category: string;
  date: string;
  formError: string;
  onDescChange: (value: string) => void;
  onAmountChange: (value: string) => void;
  onTypeChange: (value: TransactionType) => void;
  onCategoryChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onSave: () => void;
  onClose: () => void;
}

export function TransactionModal({
  isOpen, editingId,
  desc, amount, type, category, date, formError,
  onDescChange, onAmountChange, onTypeChange, onCategoryChange, onDateChange,
  onSave, onClose,
}: TransactionModalProps) {
  if (!isOpen) return null;

  const clearError = () => {}; // errors are cleared by parent on field change

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[4px]" onClick={onClose} />
      <div className="relative w-full max-w-[520px] bg-[var(--bg-surface)] rounded-[24px] p-6 md:p-8 shadow-modal animate-in zoom-in-95 duration-200 border border-[var(--border-color)]">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[20px] font-[600] text-[var(--text-primary)]">
            {editingId ? 'Edit Transaction' : 'Add New Transaction'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] rounded-full transition-smooth"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Fields */}
        <div className="flex flex-col gap-5">

          {/* Description */}
          <fieldset className="flex flex-col gap-1">
            <label className="text-[13px] font-[500] text-[var(--text-secondary)] ml-1">Description</label>
            <input
              type="text"
              value={desc}
              onChange={(e) => onDescChange(e.target.value)}
              placeholder="e.g. Grocery Shopping"
              className="w-full bg-[var(--bg-glass)] border border-[var(--border-color)] rounded-[10px] px-4 h-[48px] text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(129,140,248,0.15)] transition-smooth"
            />
          </fieldset>

          {/* Amount */}
          <fieldset className="flex flex-col gap-1">
            <label className="text-[13px] font-[500] text-[var(--text-secondary)] ml-1">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] font-[500]">$</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => onAmountChange(e.target.value)}
                placeholder="0.00"
                className="w-full bg-[var(--bg-glass)] border border-[var(--border-color)] rounded-[10px] pl-8 pr-4 h-[48px] text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(129,140,248,0.15)] transition-smooth font-mono-amounts"
              />
            </div>
          </fieldset>

          {/* Type Toggle */}
          <fieldset className="flex flex-col gap-1">
            <label className="text-[13px] font-[500] text-[var(--text-secondary)] ml-1">Type</label>
            <div className="flex p-1 bg-[var(--bg-glass)] border border-[var(--border-color)] rounded-[10px]">
              <button
                onClick={() => onTypeChange('Income')}
                className={`flex-1 py-2 text-[14px] font-[500] rounded-[8px] transition-smooth ${
                  type === 'Income' ? 'bg-[var(--income)] text-white shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Income
              </button>
              <button
                onClick={() => onTypeChange('Expense')}
                className={`flex-1 py-2 text-[14px] font-[500] rounded-[8px] transition-smooth ${
                  type === 'Expense' ? 'bg-[var(--expense)] text-white shadow-sm' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Expense
              </button>
            </div>
          </fieldset>

          {/* Category */}
          <fieldset className="flex flex-col gap-1">
            <label className="text-[13px] font-[500] text-[var(--text-secondary)] ml-1">Category</label>
            <div className="relative">
              <select
                value={category}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="w-full appearance-none bg-[var(--bg-glass)] border border-[var(--border-color)] rounded-[10px] px-4 pr-10 h-[48px] text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(129,140,248,0.15)] transition-smooth hover:border-[var(--text-muted)] cursor-pointer [color-scheme:dark]"
              >
                <option value="" disabled>Select a category...</option>
                {categoryFormOptions.map(opt => (
                  <option key={opt.value} value={opt.value} className="bg-[var(--bg-surface)] text-[var(--text-primary)] py-2">
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
            </div>
          </fieldset>

          {/* Date */}
          <fieldset className="flex flex-col gap-1">
            <label className="text-[13px] font-[500] text-[var(--text-secondary)] ml-1">Date</label>
            <div className="relative">
              <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
              <input
                type="date"
                value={date}
                onChange={(e) => onDateChange(e.target.value)}
                className="w-full bg-[var(--bg-glass)] border border-[var(--border-color)] rounded-[10px] pl-10 pr-4 h-[48px] text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(129,140,248,0.15)] transition-smooth hover:border-[var(--text-muted)] cursor-pointer [color-scheme:dark]"
              />
            </div>
          </fieldset>
        </div>

        {/* Error */}
        {formError && (
          <div className="mt-5 p-3 bg-[var(--expense-bg)] border border-[rgba(251,113,133,0.2)] rounded-[10px] text-[13px] font-[500] text-[var(--expense)]">
            {formError}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-[var(--border-color)]">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-[10px] text-[14px] font-[600] text-[var(--text-secondary)] border border-[var(--border-color)] hover:bg-[var(--bg-surface-hover)] transition-smooth"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="px-5 py-2.5 rounded-[10px] text-[14px] font-[600] text-white bg-[var(--accent)] shadow-sm hover:brightness-110 hover:-translate-y-[1px] active:translate-y-0 transition-smooth"
          >
            {editingId ? 'Save Changes' : 'Save Transaction'}
          </button>
        </div>

      </div>
    </div>
  );
}
