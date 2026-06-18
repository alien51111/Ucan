import React from 'react';
import { Eye, EyeOff, LayoutList } from 'lucide-react';
import { Candidate } from '../../../types/hr';
import { CandidateCard } from './CandidateCard';

interface KanbanColumnProps {
  id: Candidate['stage'];
  title: string;
  count: number;
  candidates: Candidate[];
  onMoveStage: (candidateId: string, nextStage: Candidate['stage']) => void;
  onCandidateClick: (candidate: Candidate) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  selectedCandidateIds: string[];
  onToggleCandidateSelect: (candidateId: string) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  id,
  title,
  count,
  candidates,
  onMoveStage,
  onCandidateClick,
  collapsed = false,
  onToggleCollapse,
  selectedCandidateIds,
  onToggleCandidateSelect,
}) => {
  // Column colors based on pipeline stages
  const getStageHeaderStyles = () => {
    switch (id) {
      case 'applied':
        return 'border-t-slate-400 dark:border-t-slate-700 bg-slate-50/20';
      case 'screening':
        return 'border-t-purple-500 bg-purple-500/5';
      case 'interview':
        return 'border-t-amber-500 bg-amber-500/5';
      case 'offer':
        return 'border-t-pink-500 bg-pink-500/5';
      case 'hired':
        return 'border-t-emerald-500 bg-emerald-505/5';
      case 'rejected':
        return 'border-t-red-500 bg-red-500/5';
      default:
        return 'border-t-cyan-500 bg-cyan-500/5';
    }
  };

  const getStageTextStyles = () => {
    switch (id) {
      case 'applied': return 'text-slate-700 dark:text-slate-350';
      case 'screening': return 'text-purple-600 dark:text-purple-400';
      case 'interview': return 'text-amber-600 dark:text-amber-400';
      case 'offer': return 'text-pink-600 dark:text-pink-400';
      case 'hired': return 'text-emerald-600 dark:text-emerald-400';
      case 'rejected': return 'text-red-500 dark:text-red-400';
      default: return 'text-slate-900 dark:text-white';
    }
  };

  const getBadgeBgStyles = () => {
    switch (id) {
      case 'applied': return 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-450';
      case 'screening': return 'bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400';
      case 'interview': return 'bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400';
      case 'offer': return 'bg-pink-100 dark:bg-pink-950/40 text-pink-700 dark:text-pink-400';
      case 'hired': return 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400';
      case 'rejected': return 'bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-400';
      default: return 'bg-cyan-100 text-cyan-700';
    }
  };

  // If column is collapsed, render minimal vertical strip
  if (collapsed) {
    return (
      <div 
        id={`column-collapsed-${id}`}
        onClick={onToggleCollapse}
        className="w-14 min-h-[450px] bg-slate-100/55 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800/85 rounded-2xl flex flex-col items-center justify-between py-6 transition-all cursor-pointer hover:bg-slate-200/40 dark:hover:bg-slate-800/60 grow-0 shrink-0"
        title="Click to expand this stage column"
      >
        <span className={`text-[10px] uppercase font-black tracking-widest text-slate-400 select-none [writing-mode:vertical-lr] rotate-180 flex items-center gap-1`}>
          <LayoutList size={10} />
          {title} ({count})
        </span>
        <button 
          onClick={(e) => { e.stopPropagation(); onToggleCollapse?.(); }}
          className="p-1 px-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-755 text-slate-500 rounded border border-slate-205 dark:border-slate-700"
          title="Expand column"
        >
          <Eye size={12} />
        </button>
      </div>
    );
  }

  return (
    <div 
      id={`column-${id}`}
      className={`w-72 flex-shrink-0 flex flex-col bg-slate-100/40 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-850 rounded-2xl border-t-[3px] shadow-sm select-none ${getStageHeaderStyles()}`}
    >
      {/* Column Header */}
      <div className="p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-850">
        <div className="flex items-center gap-2">
          <h3 className={`font-bold text-xs uppercase tracking-wider ${getStageTextStyles()}`}>
            {title}
          </h3>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getBadgeBgStyles()}`}>
            {count}
          </span>
        </div>

        {onToggleCollapse && (
          <button 
            type="button"
            onClick={onToggleCollapse}
            className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all"
            title="Collapse column view"
          >
            <EyeOff size={14} />
          </button>
        )}
      </div>

      {/* Cards Scrollable Body */}
      <div className="p-3 flex-1 overflow-y-auto space-y-3 min-h-[400px] max-h-[550px] scrollbar-thin">
        {candidates.length > 0 ? (
          candidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              onClick={() => onCandidateClick(candidate)}
              onMoveStage={onMoveStage}
              isSelected={selectedCandidateIds.includes(candidate.id)}
              onSelectToggle={() => onToggleCandidateSelect(candidate.id)}
            />
          ))
        ) : (
          <div className="h-full flex flex-col items-center justify-center p-6 text-center text-slate-400 dark:text-slate-600 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl leading-normal text-xs bg-white/20 dark:bg-black/5 py-12">
            <LayoutList size={24} className="mb-2 opacity-30" />
            <p className="font-medium text-slate-400">Empty Stage</p>
            <p className="text-[10px] text-slate-500 mt-1">No applicants in process.</p>
          </div>
        )}
      </div>
    </div>
  );
};
