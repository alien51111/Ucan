import React from 'react';
import { UserX, UserCheck, ShieldClose } from 'lucide-react';

interface BulkActionBarProps {
  selectedCount: number;
  onBulkReject: () => void;
  onBulkAdvance: () => void;
  onClearSelection: () => void;
}

export const BulkActionBar: React.FC<BulkActionBarProps> = ({
  selectedCount,
  onBulkReject,
  onBulkAdvance,
  onClearSelection,
}) => {
  if (selectedCount === 0) return null;

  return (
    <div 
      id="bulk-action-bar"
      className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-slate-900/95 dark:bg-slate-950 text-white px-6 py-4 rounded-full shadow-2xl border border-cyan-500/30 flex items-center gap-6 animate-fade-in backdrop-blur-md"
    >
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center font-black text-xs">
          {selectedCount}
        </span>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Selected for bulk action
        </span>
      </div>

      <div className="h-4 w-[1px] bg-slate-800" />

      <div className="flex items-center gap-3">
        <button
          onClick={onBulkAdvance}
          className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all active:scale-95 shadow-md"
        >
          <UserCheck size={14} />
          Advance Stage
        </button>

        <button
          onClick={onBulkReject}
          className="px-4 py-2 bg-red-950/40 text-red-400 hover:bg-red-900/30 border border-red-900/50 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all active:scale-95"
        >
          <UserX size={14} />
          Reject
        </button>

        <button
          onClick={onClearSelection}
          className="text-xs text-slate-450 hover:text-white underline px-2 py-1 transition-all"
        >
          Deselect All
        </button>
      </div>
    </div>
  );
};
