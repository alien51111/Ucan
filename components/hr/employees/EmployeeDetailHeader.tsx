import React from 'react';
import { Calendar, Building, ShieldAlert, ArrowLeft } from 'lucide-react';
import { Employee } from '../../../types/hr';

interface EmployeeDetailHeaderProps {
  employee: Employee;
  onBack: () => void;
}

export const EmployeeDetailHeader: React.FC<EmployeeDetailHeaderProps> = ({
  employee,
  onBack,
}) => {
  const getStatusLabel = () => {
    switch (employee.status) {
      case 'active': return 'Active Staff';
      case 'on_leave': return 'On Leave';
      case 'inactive': return 'Inactive Staff';
      default: return 'Active Staff';
    }
  };

  const getStatusStyle = () => {
    switch (employee.status) {
      case 'active':
        return 'bg-emerald-500 text-white shadow-emerald-500/25 ring-emerald-500/10';
      case 'on_leave':
        return 'bg-orange-500 text-white shadow-orange-500/25 ring-orange-500/10';
      case 'inactive':
        return 'bg-slate-400 text-white ring-slate-400/10';
      default:
        return 'bg-cyan-500 text-white';
    }
  };

  return (
    <div id={`employee-detail-${employee.id}`} className="space-y-6 animate-fade-in text-left">
      {/* Back button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-1.5 text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 font-bold text-xs uppercase tracking-wider transition-colors"
      >
        <ArrowLeft size={16} /> Back to Directory
      </button>

      {/* Visual Header Banner block matching the profile preview template */}
      <div className="rounded-2xl border border-slate-250 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
        
        {/* Banner strip */}
        <div className="h-36 bg-gradient-to-r from-slate-950 via-cyan-950 to-indigo-950 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(6,182,212,0.1),transparent)] pointer-events-none" />
          <div className="absolute bottom-2 right-4 text-[9px] font-mono tracking-widest text-cyan-400/40 select-none">
            UCAN ENTERPRISE WORKFORCE ID: {employee.id.toUpperCase()}
          </div>
        </div>

        {/* Info Rows */}
        <div className="px-6 pb-6 relative">
          <div className="absolute -top-12 left-6">
            <div className="relative w-24 h-24 rounded-full border-4 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-950 overflow-hidden shadow-lg select-none">
              {employee.photoUrl ? (
                <img 
                  src={employee.photoUrl} 
                  alt={employee.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-bold text-slate-400 bg-slate-100 uppercase text-2xl">
                  {employee.name.charAt(0)}
                </div>
              )}
            </div>
          </div>

          <div className="pt-16 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="brand-font text-2xl font-black text-slate-900 dark:text-white uppercase tracking-wider">
                  {employee.name}
                </h3>
                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${getStatusStyle()}`}>
                  {getStatusLabel()}
                </span>
              </div>
              
              <p className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-400 uppercase tracking-widest mt-1">
                {employee.title}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-400 dark:text-slate-500 mt-4">
                <span className="flex items-center gap-1">
                  <Building size={14} className="text-cyan-500 shrink-0" />
                  {employee.department}
                </span>

                <span className="flex items-center gap-1 font-mono">
                  <Calendar size={14} className="text-rose-500 shrink-0" />
                  Hired: {employee.startDate} &bull; {employee.employmentType}
                </span>
              </div>
            </div>

            {/* Direct report label */}
            {employee.manager && (
              <div className="p-3 bg-slate-50 dark:bg-slate-950/60 border border-slate-150 dark:border-slate-800 rounded-xl text-xs text-slate-600 dark:text-slate-400 min-w-[200px]">
                <p className="text-[10px] text-cyan-600 dark:text-cyan-400 font-extrabold uppercase tracking-widest mb-1">
                  Immediate supervisor
                </p>
                <p className="font-bold text-slate-800 dark:text-white uppercase tracking-wide">
                  {employee.manager}
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
