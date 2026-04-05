import React from 'react';
import { Search, Calendar, ChevronDown } from 'lucide-react';
import { categoryOptions, dateOptions, sortOptions } from '../data/mockData';

type DropdownId = 'category' | 'date' | 'sort' | 'export' | null;

interface FilterBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filterType: string;
  onFilterTypeChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedDate: string;
  onDateChange: (value: string) => void;
  selectedSort: string;
  onSortChange: (value: string) => void;
  activeDropdown: DropdownId;
  onDropdownToggle: (id: DropdownId) => void;
  containerRef: React.RefObject<HTMLDivElement>;
}

function FilterDropdown({
  label,
  icon,
  options,
  selected,
  isOpen,
  onToggle,
  onSelect,
  width = 'w-48',
}: {
  label?: string;
  icon?: React.ReactNode;
  options: string[];
  selected: string;
  isOpen: boolean;
  onToggle: () => void;
  onSelect: (value: string) => void;
  width?: string;
}) {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 px-3 py-2 rounded-[10px] text-[13px] font-[500] text-[var(--text-secondary)] border border-[var(--border-color)] hover:bg-[var(--bg-surface-hover)] transition-smooth"
      >
        {icon}
        {selected} <ChevronDown size={14} />
      </button>
      {isOpen && (
        <div className={`absolute top-full right-0 mt-2 ${width} bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-[12px] shadow-lg overflow-hidden z-10`}>
          {options.map(option => (
            <button
              key={option}
              onClick={() => onSelect(option)}
              className={`w-full text-left px-4 py-2.5 text-[13px] transition-smooth hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] ${
                selected === option
                  ? 'bg-[var(--bg-surface-hover)] text-[var(--text-primary)] font-[600]'
                  : 'text-[var(--text-secondary)] font-[500]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function FilterBar({
  searchTerm, onSearchChange,
  filterType, onFilterTypeChange,
  selectedCategory, onCategoryChange,
  selectedDate, onDateChange,
  selectedSort, onSortChange,
  activeDropdown, onDropdownToggle,
  containerRef,
}: FilterBarProps) {
  return (
    <div className="bg-[var(--bg-surface)] p-4 rounded-[12px] border border-[var(--border-color)] flex flex-col md:flex-row md:items-center gap-4">
      {/* Search */}
      <div className="relative flex-1 max-w-[280px]">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
        <input
          type="text"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={e => onSearchChange(e.target.value)}
          className="w-full bg-[var(--bg-glass)] border border-[var(--border-color)] rounded-[10px] pl-9 pr-4 py-2 text-[14px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(129,140,248,0.15)] transition-smooth"
        />
      </div>

      {/* Type Pills */}
      <div className="flex items-center bg-[var(--bg-base)] rounded-full p-[2px] border border-[var(--border-color)]">
        {['All', 'Income', 'Expense'].map(type => (
          <button
            key={type}
            onClick={() => onFilterTypeChange(type)}
            className={`px-4 py-[6px] text-[13px] font-[500] rounded-full transition-smooth ${
              filterType === type
                ? 'bg-[var(--accent)] text-white shadow-sm'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Filter Dropdowns */}
      <div className="flex-1 flex justify-end gap-3" ref={containerRef}>
        <FilterDropdown
          options={categoryOptions}
          selected={selectedCategory}
          isOpen={activeDropdown === 'category'}
          onToggle={() => onDropdownToggle(activeDropdown === 'category' ? null : 'category')}
          onSelect={(v) => { onCategoryChange(v); onDropdownToggle(null); }}
        />
        <FilterDropdown
          icon={<Calendar size={14} />}
          options={dateOptions}
          selected={selectedDate}
          isOpen={activeDropdown === 'date'}
          onToggle={() => onDropdownToggle(activeDropdown === 'date' ? null : 'date')}
          onSelect={(v) => { onDateChange(v); onDropdownToggle(null); }}
          width="w-40"
        />
        <FilterDropdown
          options={sortOptions}
          selected={selectedSort}
          isOpen={activeDropdown === 'sort'}
          onToggle={() => onDropdownToggle(activeDropdown === 'sort' ? null : 'sort')}
          onSelect={(v) => { onSortChange(v); onDropdownToggle(null); }}
        />
      </div>
    </div>
  );
}
