import React from 'react';
import { Calendar, Percent, Sparkles, Footprints, Clock, PlaneTakeoff } from 'lucide-react';
import { Employee } from '../../../types/hr';

interface AttendanceSummaryWidgetProps {
  employee: Employee;
}

export const AttendanceSummaryWidget: React.FC<AttendanceSummaryWidgetProps> = ({
  employee,
}) => {
  // Compute some mock statistics based on their leave records
  const remainingDays = employee.leaveBalance.total - employee.leaveBalance.used;
  const presentRate = 100 - Math.round((employee.leaveBalance.used / 120) * 100); // Mapped roughly

  return (
    <div id="attendance-summary-widget" className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
      {/* Metric 1: Monthly Attendance Rate */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="p-2 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <Percent size={18} />
          </div>
          <span className="text-[10px] text-emerald-605 bg-emerald-100/50 px-2 py-0.5 rounded font-bold uppercase">
            Excellent
          </span>
        </div>
        <div className="mt-4">
          <h4 className="text-3xl font-black text-slate-900 dark:text-white font-mono">
            {presentRate}%
          </h4>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">
            Present Rate (This Month)
          </p>
          <p className="text-[10px] text-slate-400 mt-2 font-sans italic border-t border-slate-100 dark:border-slate-850 pt-2">
            Standard threshold: 95% minimum
          </p>
        </div>
      </div>

      {/* Metric 2: Leave Days Taken */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="p-2 bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 rounded-xl">
            <PlaneTakeoff size={18} />
          </div>
          <span className="text-[10px] text-slate-500 font-bold uppercase">
            Hired Year
          </span>
        </div>
        <div className="mt-4">
          <h4 className="text-3xl font-black text-slate-900 dark:text-white font-mono">
            {employee.leaveBalance.used} Days
          </h4>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">
            Leave Taken (Year-to-Date)
          </p>
          <p className="text-[10px] text-slate-400 mt-2 font-sans italic border-t border-slate-100 dark:border-slate-850 pt-2 flex items-center gap-1">
            <Sparkles size={10} className="text-amber-500" />
            Includes sick and casual leave
          </p>
        </div>
      </div>

      {/* Metric 3: Remaining Leave Balance */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="p-2 bg-purple-100 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 rounded-xl">
            <Calendar size={18} />
          </div>
          <span className="text-[10px] text-purple-600 font-bold bg-purple-100/50 px-2 py-0.5 rounded uppercase">
            {remainingDays} Left
          </span>
        </div>
        <div className="mt-4">
          <h4 className="text-3xl font-black text-slate-900 dark:text-white font-mono">
            {remainingDays} of {employee.leaveBalance.total}
          </h4>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">
            Annual Balance Days
          </p>
          <p className="text-[10px] text-slate-400 mt-2 font-sans italic border-t border-slate-100 dark:border-slate-850 pt-2">
            Expires end of calendar cycle
          </p>
        </div>
      </div>
    </div>
  );
};
