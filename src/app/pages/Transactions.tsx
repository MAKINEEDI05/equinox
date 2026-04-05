import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';
import { Search, Plus, ChevronDown, Edit2, Trash2 } from 'lucide-react';
import { generateMockTransactions, ITEMS_PER_PAGE } from '../data/mockData';
import type { Transaction, TransactionType } from '../types';
import { FilterBar } from '../components/FilterBar';
import { TransactionModal } from '../components/TransactionModal';
import { DeleteModal } from '../components/DeleteModal';

// ─── Helpers ────────────────────────────────────────────────

function filterTransactions(
  transactions: Transaction[],
  filterType: string,
  searchTerm: string,
  selectedCategory: string,
  selectedDate: string,
  selectedSort: string,
): Transaction[] {
  return transactions
    .filter(tx => {
      if (filterType !== 'All' && tx.type !== filterType) return false;
      if (searchTerm && !tx.desc.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      if (selectedCategory !== 'All Categories' && tx.category !== selectedCategory) return false;

      if (selectedDate !== 'Date Range') {
        const txDate = new Date(tx.date);
        const today = new Date(2026, 3, 5);
        txDate.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        if (selectedDate === 'Today' && txDate.getTime() !== today.getTime()) return false;
        if (selectedDate === 'This Week') {
          const startOfWeek = new Date(today);
          startOfWeek.setDate(today.getDate() - (today.getDay() || 7) + 1);
          if (txDate < startOfWeek || txDate > today) return false;
        }
        if (selectedDate === 'This Month' && (txDate.getMonth() !== today.getMonth() || txDate.getFullYear() !== today.getFullYear())) return false;
        if (selectedDate === 'This Year' && txDate.getFullYear() !== today.getFullYear()) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (selectedSort === 'Sort by: Amount (High)') return b.amount - a.amount;
      if (selectedSort === 'Sort by: Amount (Low)') return a.amount - b.amount;
      return 0;
    });
}

function exportData(data: Transaction[], format: 'csv' | 'json') {
  let dataStr: string;
  let mimeType: string;
  let ext: string;

  if (format === 'csv') {
    const headers = ['ID', 'Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = data.map(tx => [tx.id, tx.date, `"${tx.desc}"`, tx.category, tx.type, tx.amount].join(','));
    dataStr = [headers.join(','), ...rows].join('\n');
    mimeType = 'text/csv;charset=utf-8;';
    ext = 'csv';
  } else {
    dataStr = JSON.stringify(data, null, 2);
    mimeType = 'application/json;charset=utf-8;';
    ext = 'json';
  }

  const blob = new Blob([dataStr], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `transactions_export.${ext}`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ─── Pagination ─────────────────────────────────────────────

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

function Pagination({ currentPage, totalPages, totalItems, onPageChange }: PaginationProps) {
  const btnBase = 'w-8 h-8 flex items-center justify-center rounded-[8px] transition-smooth';

  return (
    <nav className="p-4 border-t border-[var(--border-color)] flex items-center justify-between" aria-label="Pagination">
      <span className="text-[13px] text-[var(--text-secondary)]">
        Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, totalItems)} of {totalItems} transactions
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className={`${btnBase} ${currentPage === 1 ? 'text-[var(--text-muted)] cursor-not-allowed' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'}`}
        >
          ←
        </button>

        {Array.from({ length: totalPages }).map((_, i) => {
          const page = i + 1;
          if (page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)) {
            return (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`${btnBase} font-[500] ${
                  currentPage === page
                    ? 'bg-[var(--accent)] text-white shadow-sm'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                }`}
              >
                {page}
              </button>
            );
          }
          if (page === currentPage - 2 || page === currentPage + 2) {
            return <span key={page} className="w-8 h-8 flex items-center justify-center text-[var(--text-muted)]">...</span>;
          }
          return null;
        })}

        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className={`${btnBase} ${currentPage === totalPages ? 'text-[var(--text-muted)] cursor-not-allowed' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'}`}
        >
          →
        </button>
      </div>
    </nav>
  );
}

// ─── Transactions Page ──────────────────────────────────────

export function Transactions() {
  const { role } = useStore();

  // Data
  const [transactions, setTransactions] = useState<Transaction[]>(() => generateMockTransactions());

  // Filters
  const [filterType, setFilterType] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedDate, setSelectedDate] = useState('Date Range');
  const [selectedSort, setSelectedSort] = useState('Sort by: Date');
  const [currentPage, setCurrentPage] = useState(1);

  // Dropdowns
  const [activeDropdown, setActiveDropdown] = useState<'category' | 'date' | 'sort' | 'export' | null>(null);
  const filterDropdownRef = useRef<HTMLDivElement>(null);
  const exportDropdownRef = useRef<HTMLDivElement>(null);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<TransactionType>('Expense');
  const [modalDesc, setModalDesc] = useState('');
  const [modalAmount, setModalAmount] = useState('');
  const [modalCategory, setModalCategory] = useState('');
  const [modalDate, setModalDate] = useState('');
  const [formError, setFormError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Delete state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const isOutsideFilter = filterDropdownRef.current && !filterDropdownRef.current.contains(event.target as Node);
      const isOutsideExport = exportDropdownRef.current && !exportDropdownRef.current.contains(event.target as Node);
      if (isOutsideFilter && isOutsideExport) setActiveDropdown(null);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Reset page on filter change
  useEffect(() => { setCurrentPage(1); }, [filterType, searchTerm, selectedCategory, selectedSort, selectedDate]);

  // Computed
  const filteredAll = filterTransactions(transactions, filterType, searchTerm, selectedCategory, selectedDate, selectedSort);
  const totalPages = Math.max(1, Math.ceil(filteredAll.length / ITEMS_PER_PAGE));
  const pageItems = filteredAll.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // Handlers
  const resetModal = () => {
    setIsModalOpen(false);
    setModalDesc(''); setModalAmount(''); setModalCategory(''); setModalDate('');
    setModalType('Expense'); setFormError(''); setEditingId(null);
  };

  const handleEditClick = (tx: Transaction) => {
    setEditingId(tx.id);
    setModalDesc(tx.desc);
    setModalAmount(Math.abs(tx.amount).toString());
    setModalCategory(tx.category);
    const parsedDate = new Date(tx.date);
    setModalDate(!isNaN(parsedDate.getTime()) ? parsedDate.toISOString().split('T')[0] : '');
    setModalType(tx.type);
    setIsModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (deletingId) setTransactions(prev => prev.filter(t => t.id !== deletingId));
    setIsDeleteModalOpen(false);
    setDeletingId(null);
  };

  const handleSaveTransaction = () => {
    if (!modalDesc || !modalAmount || !modalCategory || !modalDate) {
      setFormError('Please provide all required fields.');
      return;
    }

    let catColor = 'var(--chart-5)';
    if (modalCategory === 'Food & Dining') catColor = 'var(--warning)';
    if (modalType === 'Income') catColor = 'var(--income)';

    const txData: Transaction = {
      id: editingId || `tx-new-${Date.now()}`,
      date: new Date(modalDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      desc: modalDesc,
      category: modalCategory,
      type: modalType,
      amount: modalType === 'Income' ? Math.abs(parseFloat(modalAmount)) : -Math.abs(parseFloat(modalAmount)),
      catColor,
    };

    if (editingId) {
      setTransactions(prev => prev.map(t => t.id === editingId ? txData : t));
    } else {
      setTransactions(prev => [txData, ...prev]);
    }
    resetModal();
  };

  const clearField = (setter: (v: string) => void) => (value: string) => { setter(value); setFormError(''); };

  return (
    <div className="w-full max-w-[1360px] mx-auto px-4 md:px-8 py-6 md:py-8 flex flex-col gap-6 animate-in fade-in duration-300">

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-[24px] font-[600] tracking-[-0.01em] text-[var(--text-primary)]">Transactions</h1>
            {role === 'Viewer' && (
              <span className="flex items-center gap-1 text-[11px] font-[500] uppercase tracking-[0.05em] bg-[var(--bg-surface)] px-2 py-1 rounded-md text-[var(--text-secondary)] border border-[var(--border-color)]">
                👁 View Only Mode
              </span>
            )}
          </div>
          <p className="text-[14px] text-[var(--text-secondary)]">Manage and track all your financial activity</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Export Dropdown */}
          <div className="relative" ref={exportDropdownRef}>
            <button
              onClick={() => setActiveDropdown(activeDropdown === 'export' ? null : 'export')}
              className="flex items-center gap-2 px-4 py-2 rounded-[10px] text-[14px] font-[500] text-[var(--text-primary)] border border-[var(--border-color)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] transition-smooth"
            >
              Export <ChevronDown size={16} />
            </button>
            {activeDropdown === 'export' && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-[12px] shadow-lg overflow-hidden z-10">
                <button onClick={() => { exportData(filteredAll, 'csv'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2.5 text-[13px] font-[500] text-[var(--text-secondary)] transition-smooth hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]">
                  Download as CSV
                </button>
                <button onClick={() => { exportData(filteredAll, 'json'); setActiveDropdown(null); }} className="w-full text-left px-4 py-2.5 text-[13px] font-[500] text-[var(--text-secondary)] transition-smooth hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]">
                  Download as JSON
                </button>
              </div>
            )}
          </div>

          {/* Add Transaction */}
          <button
            disabled={role === 'Viewer'}
            onClick={() => role === 'Admin' && setIsModalOpen(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-[10px] text-[14px] font-[500] transition-smooth ${
              role === 'Admin'
                ? 'bg-accent-gradient text-white shadow-card hover:brightness-110 hover:scale-[1.02]'
                : 'bg-[var(--bg-surface-hover)] text-[var(--text-muted)] cursor-not-allowed'
            }`}
            title={role === 'Viewer' ? 'Admin access required' : ''}
          >
            <Plus size={16} /> Add Transaction
          </button>
        </div>
      </header>

      {/* Filter Bar */}
      <FilterBar
        searchTerm={searchTerm} onSearchChange={setSearchTerm}
        filterType={filterType} onFilterTypeChange={setFilterType}
        selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory}
        selectedDate={selectedDate} onDateChange={setSelectedDate}
        selectedSort={selectedSort} onSortChange={setSelectedSort}
        activeDropdown={activeDropdown} onDropdownToggle={setActiveDropdown}
        containerRef={filterDropdownRef}
      />

      {/* Table */}
      <section className="bg-[var(--bg-glass)] border border-[var(--border-color)] rounded-[16px] shadow-card overflow-hidden">
        {pageItems.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-[var(--bg-surface)] border-b border-[var(--border-color)]">
                  {['Date', 'Description', 'Category', 'Type'].map(col => (
                    <th key={col} className="py-3 px-4 text-[11px] font-[500] uppercase tracking-[0.05em] text-[var(--text-secondary)]">{col}</th>
                  ))}
                  <th className="py-3 px-4 text-[11px] font-[500] uppercase tracking-[0.05em] text-[var(--text-secondary)] text-right">Amount</th>
                  {role === 'Admin' && <th className="py-3 px-4 text-[11px] font-[500] uppercase tracking-[0.05em] text-[var(--text-secondary)] text-right w-24">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {pageItems.map(tx => (
                  <tr key={tx.id} className="border-b border-[var(--border-color)] hover:bg-[rgba(255,255,255,0.02)] transition-smooth group relative">
                    <td className="py-4 px-4 text-[13px] text-[var(--text-secondary)] align-middle">{tx.date}</td>
                    <td className="py-4 px-4 text-[14px] font-[500] text-[var(--text-primary)] align-middle">{tx.desc}</td>
                    <td className="py-4 px-4 align-middle">
                      <span className="inline-flex items-center px-2 py-1 rounded-[6px] text-[12px] font-[500]" style={{ backgroundColor: `${tx.catColor}26`, color: tx.catColor }}>
                        {tx.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 align-middle">
                      <span className={`inline-flex items-center px-2 py-1 rounded-[6px] text-[12px] font-[500] ${tx.type === 'Income' ? 'bg-[var(--income-bg)] text-[var(--income)]' : 'bg-[var(--expense-bg)] text-[var(--expense)]'}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className={`py-4 px-4 text-right text-[15px] font-[600] font-mono-amounts align-middle ${tx.amount > 0 ? 'text-[var(--income)]' : 'text-[var(--expense)]'}`}>
                      {tx.amount > 0 ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                    </td>
                    {role === 'Admin' && (
                      <td className="py-4 px-4 text-right align-middle opacity-0 group-hover:opacity-100 transition-smooth">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEditClick(tx)} className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] rounded-lg hover:bg-[var(--bg-surface)] transition-smooth">
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => { setDeletingId(tx.id); setIsDeleteModalOpen(true); }} className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--expense)] rounded-lg hover:bg-[var(--bg-surface)] transition-smooth">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center h-[240px]">
            <div className="w-16 h-16 bg-[var(--bg-surface)] rounded-full flex items-center justify-center mb-4 border border-[var(--border-color)]">
              <Search className="text-[var(--text-muted)]" size={24} />
            </div>
            <h3 className="text-[18px] font-[600] text-[var(--text-primary)] mb-2">No transactions found</h3>
            <p className="text-[14px] text-[var(--text-secondary)] mb-6">Try adjusting your filters or add a new transaction</p>
            <button
              onClick={() => { setFilterType('All'); setSearchTerm(''); setSelectedCategory('All Categories'); setSelectedDate('Date Range'); setSelectedSort('Sort by: Date'); }}
              className="px-4 py-2 border border-[var(--border-color)] rounded-[10px] text-[14px] font-[500] text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] transition-smooth"
            >
              Clear Filters
            </button>
          </div>
        )}

        {pageItems.length > 0 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} totalItems={filteredAll.length} onPageChange={setCurrentPage} />
        )}
      </section>

      {/* Modals */}
      <DeleteModal
        isOpen={isDeleteModalOpen}
        onConfirm={handleDeleteConfirm}
        onCancel={() => { setIsDeleteModalOpen(false); setDeletingId(null); }}
      />

      <TransactionModal
        isOpen={isModalOpen}
        editingId={editingId}
        desc={modalDesc} amount={modalAmount} type={modalType} category={modalCategory} date={modalDate}
        formError={formError}
        onDescChange={clearField(setModalDesc)}
        onAmountChange={clearField(setModalAmount)}
        onTypeChange={setModalType}
        onCategoryChange={clearField(setModalCategory)}
        onDateChange={clearField(setModalDate)}
        onSave={handleSaveTransaction}
        onClose={resetModal}
      />
    </div>
  );
}
