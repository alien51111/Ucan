import React from 'react';
import { MapPin, Clock, MoreVertical } from 'lucide-react';
import { JobListing } from '../../types';
import { useApplicationsStore } from '../../store/applicationsStore';

interface JobCardProps {
  job: JobListing;
  index: number;
  canApply: boolean;
  typeLabel: string;
  newLabel: string;
  applicantsLabel: string;
  applyLabel: string;
  appliedLabel: string;
  onSelect: (job: JobListing) => void;
  onApply: (job: JobListing) => void;
  onCompanyClick: (companyName: string) => void;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  index,
  canApply,
  typeLabel,
  newLabel,
  applicantsLabel,
  applyLabel,
  appliedLabel,
  onSelect,
  onApply,
  onCompanyClick,
}) => {
  const hasApplied = useApplicationsStore((s) => s.hasApplied(job.id));

  return (
    <div
      className="bg-white dark:bg-slate-900/60 border border-slate-202 dark:border-slate-800 hover:border-cyan-500/50 p-6 rounded-2xl transition-all hover:shadow-lg dark:hover:shadow-[0_4px_20px_rgba(6,182,212,0.1)] group opacity-0 animate-fade-up-item cursor-pointer"
      style={{ animationDelay: `${0.4 + index * 0.1}s` }}
    >
      <div
        className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4"
        onClick={() => onSelect(job)}
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 font-bold text-lg">
            {job.company.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors brand-font">
              {job.title}
              {index < 2 && (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300 text-[10px] font-black">
                  {newLabel}
                </span>
              )}
              {hasApplied && (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 text-[10px] font-black">
                  {appliedLabel}
                </span>
              )}
            </h3>
            <p
              className="text-slate-500 dark:text-slate-400 text-sm font-medium hover:underline cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onCompanyClick(job.company);
              }}
            >
              {job.company}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-xs font-bold rounded-full border border-cyan-20d dark:border-cyan-800">
              {typeLabel}
            </span>
            <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-bold rounded-full border border-purple-200 dark:border-purple-800">
              {job.salary}
            </span>
          </div>
          <button className="p-1 opacity-0 group-hover:opacity-100 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
            <MoreVertical size={16} className="text-slate-400" />
          </button>
        </div>
      </div>

      <p
        className="text-slate-600 dark:text-slate-300 text-sm mb-6 leading-relaxed font-medium"
        onClick={() => onSelect(job)}
      >
        {job.description}
      </p>

      <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex gap-4" onClick={() => onSelect(job)}>
          <span className="flex items-center gap-1">
            <MapPin size={14} /> {job.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={14} /> {job.posted}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold flex items-center gap-1">
            👥 12 {applicantsLabel}
          </span>
          {canApply &&
            (hasApplied ? (
              <span className="text-green-600 dark:text-green-400 font-bold text-xs">
                {appliedLabel}
              </span>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onApply(job);
                }}
                className="text-slate-900 dark:text-white font-bold hover:underline flex items-center gap-1 group/btn cursor-pointer"
              >
                {applyLabel}
                <span className="text-cyan-500 transform group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1 transition-transform">
                  →
                </span>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};
