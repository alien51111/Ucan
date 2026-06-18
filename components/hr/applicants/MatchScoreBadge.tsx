import React from 'react';
import { Sparkles } from 'lucide-react';

interface MatchScoreBadgeProps {
  score: number;
}

export const MatchScoreBadge: React.FC<MatchScoreBadgeProps> = ({ score }) => {
  const getBadgeStyles = () => {
    if (score >= 85) {
      return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-250 dark:border-emerald-800/60';
    } else if (score >= 70) {
      return 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-400 border-cyan-250 dark:border-cyan-800/60';
    } else if (score >= 50) {
      return 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border-amber-250 dark:border-amber-800/60';
    } else {
      return 'bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-450 border-slate-205 dark:border-slate-800';
    }
  };

  return (
    <div 
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border ${getBadgeStyles()}`}
      title="Dynamic skill match percentage with job requirements"
    >
      <Sparkles size={11} className="shrink-0" />
      <span>{score}% Match</span>
    </div>
  );
};
