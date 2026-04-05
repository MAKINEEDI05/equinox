import React from 'react';

interface DeleteModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteModal({ isOpen, onConfirm, onCancel }: DeleteModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[4px]" onClick={onCancel} />
      <div className="relative w-full max-w-[400px] bg-[var(--bg-surface)] rounded-[24px] p-6 shadow-modal animate-in zoom-in-95 duration-200 border border-[var(--border-color)]">
        <h2 className="text-[20px] font-[600] text-[var(--text-primary)] mb-2">Delete Transaction</h2>
        <p className="text-[14px] text-[var(--text-secondary)] mb-6">
          Are you sure you want to delete this transaction? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-5 py-2.5 rounded-[10px] text-[14px] font-[600] text-[var(--text-secondary)] border border-[var(--border-color)] hover:bg-[var(--bg-surface-hover)] transition-smooth"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-[10px] text-[14px] font-[600] text-white bg-[var(--expense)] shadow-sm hover:brightness-110 hover:-translate-y-[1px] active:translate-y-0 transition-smooth"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
