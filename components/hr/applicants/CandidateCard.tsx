import React from 'react';
import { ChevronRight, Calendar } from 'lucide-react';
import { Candidate } from '../../../types/hr';
import { MatchScoreBadge } from './MatchScoreBadge';

interface CandidateCardProps {
  candidate: Candidate;
  onClick: () => void;
  onMoveStage: (candidateId: string, nextStage: Candidate['stage']) => void;
  isSelected: boolean;
  onSelectToggle: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({
  candidate,
  onClick,
  onMoveStage,
  isSelected,
  onSelectToggle,
}) => {
  const nextStages: Record<Candidate['stage'], Candidate['stage'] | null> = {
    applied: 'screening',
    screening: 'interview',
    interview: 'offer',
    offer: 'hired',
    hired: null,
    rejected: null,
  };

  const nextStageLabel: Record<Candidate['stage'], string> = {
    applied: 'Screen',
    screening: 'Interview',
    interview: 'Offer',
    offer: 'Hire',
    hired: 'Complete',
    rejected: 'Recover',
  };

  const next = nextStages[candidate.stage];

  return (
    <div 
      id={`candidate-card-${candidate.id}`}
      className={`glass-panel p-4 rounded-xl border transition-all cursor-pointer select-none bg-white dark:bg-slate-900 group hover:border-cyan-500/50 hover:shadow-md ${
        isSelected ? 'border-cyan-500 ring-2 ring-cyan-500/20 shadow-cyan-500/10' : 'border-slate-200 dark:border-slate-800'
      }`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2.5 mb-3">
        {/* Selection Checkbox & Profile Photo */}
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onSelectToggle}
            className="w-4 h-4 rounded text-cyan-600 focus:ring-cyan-500 border-slate-300 dark:border-slate-700 dark:bg-slate-800"
          />
          <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-100 dark:border-slate-800 bg-slate-50 shrink-0">
            {candidate.photoUrl ? (
              <img
                src={candidate.photoUrl}
                alt={candidate.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 uppercase text-sm">
                {candidate.name.charAt(0)}
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Match Score Badge */}
        <div onClick={(e) => e.stopPropagation()}>
          <MatchScoreBadge score={candidate.matchScore} />
        </div>
      </div>

      {/* Info Rows */}
      <div className="space-y-1">
        <h4 className="font-bold text-sm text-slate-800 dark:text-white uppercase tracking-wide truncate group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
          {candidate.name}
        </h4>
        <p className="text-xs text-slate-500 truncate" title={candidate.headline}>
          {candidate.headline}
        </p>
        <p className="text-[10px] text-cyan-600 dark:text-cyan-400 font-bold mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
          View CV →
        </p>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 dark:text-slate-500 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/10 p-1.5 rounded-lg">
        <span className="flex items-center gap-1">
          <Calendar size={12} className="text-slate-400 shrink-0" />
          <span>App: {candidate.appliedDate}</span>
        </span>
      </div>

      {/* Button Stage Movement Interactions */}
      {next && (
        <div className="mt-3.5" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => onMoveStage(candidate.id, next)}
            className="w-full py-1.5 px-3 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 hover:bg-cyan-500 dark:bg-slate-800 dark:hover:bg-cyan-500 hover:text-white dark:hover:text-white text-slate-600 dark:text-slate-350 transition-all flex items-center justify-center gap-1 border border-slate-205 dark:border-slate-750 active:scale-95"
            title={`Move to stage: ${next}`}
          >
            {/* Note in code comments: Drag-and-drop movement is currently flagged for future visual pipeline integration. */}
            <span>Move to {nextStageLabel[candidate.stage]}</span>
            <ChevronRight size={12} />
          </button>
        </div>
      )}
    </div>
  );
};
