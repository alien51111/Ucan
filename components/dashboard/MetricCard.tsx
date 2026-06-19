import React from "react";
import { ArrowUpRight, ChevronRight, LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  change?: string;
  icon: LucideIcon;
  colorClass: string;
  onClick?: () => void;
  context?: string;
  actionLabel?: string;
  positiveChange?: boolean;
  hideChange?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  colorClass,
  onClick,
  context,
  actionLabel,
  positiveChange,
  hideChange,
}) => {
  const isPositive =
    positiveChange ??
    (change?.includes("+") ||
      change?.includes("High") ||
      change?.includes("Good") ||
      false);

  return (
  <div
    onClick={onClick}
    className={`glass-panel p-6 rounded-2xl relative overflow-hidden group hover:bg-slate-50 dark:hover:bg-white/5 transition-all flex flex-col justify-between h-full border border-slate-200 dark:border-slate-800 ${onClick ? "cursor-pointer hover:border-[#22B8C4]/50" : ""}`}
  >
    <div className="flex justify-between items-start mb-4">
      <div
        className={`p-3 rounded-xl ${colorClass.replace("text-", "bg-").replace("500", "100")} dark:bg-opacity-20`}
      >
        <Icon size={24} className={colorClass} />
      </div>
      {!hideChange && change && (
        <div
          className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${isPositive ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"}`}
        >
          {change.includes("+") || positiveChange ? (
            <ArrowUpRight size={12} className="mr-1" />
          ) : null}
          {change}
        </div>
      )}
    </div>

    <div>
      <h3 className="text-3xl font-black text-slate-800 dark:text-white mb-1">
        {value}
      </h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">
        {title}
      </p>
      {context && (
        <p className="text-[10px] text-slate-400 mt-2 italic border-t border-slate-100 dark:border-slate-700 pt-2">
          {context}
        </p>
      )}
    </div>

    {actionLabel && (
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
        <button
          className={`text-[10px] font-black uppercase tracking-widest ${colorClass} hover:opacity-80 transition-opacity flex items-center gap-1`}
        >
          {actionLabel} <ChevronRight size={12} />
        </button>
      </div>
    )}

    {onClick && (
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight size={20} className="text-[#22B8C4]" />
      </div>
    )}
  </div>
  );
};
