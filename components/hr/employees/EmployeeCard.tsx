import React from 'react';
import { Calendar, Layers, Eye } from 'lucide-react';
import { Employee } from '../../../types/hr';

interface EmployeeCardProps {
  employee: Employee;
  onClick: () => void;
  viewMode: 'grid' | 'list';
}

export const EmployeeCard: React.FC<EmployeeCardProps> = ({
  employee,
  onClick,
  viewMode,
}) => {
  const getStatusDot = () => {
    switch (employee.status) {
      case 'active':
        return <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-450 animate-pulse" title="Active" />;
      case 'on_leave':
        return <div className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-sm shadow-orange-450" title="On Leave" />;
      case 'inactive':
        return <div className="w-2.5 h-2.5 rounded-full bg-slate-400" title="Inactive" />;
      default:
        return <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />;
    }
  };

  const getStatusLabel = () => {
    switch (employee.status) {
      case 'active': return 'Active';
      case 'on_leave': return 'On Leave';
      case 'inactive': return 'Inactive';
      default: return 'Active';
    }
  };

  // List View Rendering Row
  if (viewMode === 'list') {
    return (
      <tr 
        id={`employee-row-${employee.id}`}
        onClick={onClick}
        className="border-b border-slate-100 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors cursor-pointer text-xs"
      >
        <td className="py-3 pl-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800 shrink-0">
              {employee.photoUrl ? (
                <img src={employee.photoUrl} alt={employee.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400 font-bold uppercase">
                  {employee.name.charAt(0)}
                </div>
              )}
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white uppercase tracking-wide text-[13px]">
                {employee.name}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">{employee.title}</p>
            </div>
          </div>
        </td>
        <td className="py-3">
          <span className="bg-slate-100/80 dark:bg-slate-900 px-2.5 py-1 rounded-lg text-[10px] font-bold text-slate-650 dark:text-slate-400 border border-slate-205 dark:border-slate-800/60 uppercase">
            {employee.department}
          </span>
        </td>
        <td className="py-3 font-mono text-slate-500 dark:text-slate-450">
          {employee.startDate}
        </td>
        <td className="py-3">
          <div className="flex items-center gap-2">
            {getStatusDot()}
            <span className="font-semibold text-slate-705 dark:text-slate-350">{getStatusLabel()}</span>
          </div>
        </td>
        <td className="py-3 pr-4 text-right">
          <button className="p-2 text-slate-400 hover:text-cyan-500 bg-slate-50 dark:bg-slate-900 rounded-full border border-slate-200 dark:border-slate-800 hover:border-cyan-500/30 transition-all">
            <Eye size={14} />
          </button>
        </td>
      </tr>
    );
  }

  // Grid Card View Layout
  return (
    <div 
      id={`employee-card-${employee.id}`}
      onClick={onClick}
      className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-slate-850 hover:border-cyan-500/50 shadow-sm hover:shadow-md hover:-translate-y-0.5 bg-white dark:bg-slate-900 overflow-hidden transition-all group cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-start mb-4">
          <div className="w-14 h-14 rounded-full overflow-hidden border border-slate-20 w-fit shrink-0">
            {employee.photoUrl ? (
              <img src={employee.photoUrl} alt={employee.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-14 h-14 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400 font-bold uppercase text-lg">
                {employee.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-150/45 dark:bg-slate-800/60 rounded-full border border-slate-200 dark:border-slate-800">
            {getStatusDot()}
            <span className="text-[10px] font-bold text-slate-600 dark:text-slate-350 uppercase">
              {getStatusLabel()}
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <h4 className="font-bold text-base text-slate-900 dark:text-white uppercase tracking-wider group-hover:text-cyan-500 transition-colors">
            {employee.name}
          </h4>
          <p className="text-xs text-slate-500 font-medium">
            {employee.title}
          </p>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-850 space-y-2 text-[11px] font-mono select-none">
        <div className="flex justify-between items-center text-slate-500">
          <span className="flex items-center gap-1"><Layers size={12} className="text-slate-400" /> Dept:</span>
          <span className="font-sans font-bold text-slate-700 dark:text-slate-300 max-w-[120px] truncate uppercase text-[9px] bg-slate-100 dark:bg-slate-800 p-1 rounded">
            {employee.department}
          </span>
        </div>
        <div className="flex justify-between items-center text-slate-500">
          <span className="flex items-center gap-1"><Calendar size={12} className="text-slate-400" /> Hired:</span>
          <span className="text-slate-700 dark:text-slate-300 font-bold">{employee.startDate}</span>
        </div>
      </div>
    </div>
  );
};
