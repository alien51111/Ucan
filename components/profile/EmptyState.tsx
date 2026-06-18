import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-slate-50 dark:bg-slate-900/40 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 transition-colors">
      <div className="w-12 h-12 rounded-full bg-cyan-100 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-4 border border-cyan-200 dark:border-cyan-800/50">
        <Icon size={24} className="animate-pulse" />
      </div>
      <h3 className="brand-font text-lg font-bold text-slate-800 dark:text-slate-100 mb-1 uppercase tracking-wide">
        {title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-white shadow-md active:scale-95 transition-all flex items-center gap-2 border border-cyan-400"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
