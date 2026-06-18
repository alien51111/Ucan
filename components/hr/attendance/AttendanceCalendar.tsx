import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Layers, Dot, Sparkles, CheckCircle, Clock } from 'lucide-react';
import { Employee, LeaveRequest } from '../../../types/hr';

interface AttendanceCalendarProps {
  employees: Employee[];
  leaveRequests: LeaveRequest[];
  onApproveLeave: (leaveId: string) => void;
  onDenyLeave: (leaveId: string) => void;
}

export const AttendanceCalendar: React.FC<AttendanceCalendarProps> = ({
  employees,
  leaveRequests,
  onApproveLeave,
  onDenyLeave,
}) => {
  const [selectedDay, setSelectedDay] = useState<number | null>(15); // June 15, 2026 selected by default

  // June 2026 parameters: 30 days, June 1st is Monday
  const totalDays = 30;
  const startingOffset = 0; // Monday starts at column offset 0

  // Weekday headings
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Helper checks if a given day falls in any approved leave request duration
  const getLeavesForDay = (day: number) => {
    const dateStr = `2026-06-${day.toString().padStart(2, '0')}`;
    return leaveRequests.filter(req => {
      // Dates range check
      return req.startDate <= dateStr && req.endDate >= dateStr && req.status === 'approved';
    });
  };

  // Helper to resolve employee by ID
  const getEmployee = (empId: string) => {
    return employees.find(e => e.id === empId);
  };

  // Daily agenda computed for selected cell
  const selectedDateStr = `2026-06-${selectedDay?.toString().padStart(2, '0')}`;
  const agendaLeaves = leaveRequests.filter(req => {
    if (!selectedDay) return false;
    return req.startDate <= selectedDateStr && req.endDate >= selectedDateStr;
  });

  return (
    <div id="attendance-calendar-workspace" className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
      
      {/* 1. Monthly Calendar Grid Block */}
      <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-cyan-100 dark:bg-cyan-950/30 text-cyan-600 dark:text-cyan-400 rounded-lg">
              <CalendarIcon size={16} />
            </div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
              Attendance Roster: June 2026
            </h3>
          </div>
          <div className="flex items-center gap-1 text-slate-550">
            <span className="text-xs font-bold font-mono">JUNE 2026</span>
          </div>
        </div>

        {/* Legend */}
        <div className="flex gap-4 text-[10px] font-bold text-slate-500 uppercase py-1 border-b border-slate-100 dark:border-slate-855 select-none md:flex hidden">
          <span className="flex items-center gap-0.5"><Dot className="text-emerald-500 scale-150" /> Present Duties</span>
          <span className="flex items-center gap-0.5"><Dot className="text-orange-500 scale-150" /> Approved Absences</span>
          <span className="flex items-center gap-0.5">&bull; Click cell for Daily Agenda</span>
        </div>

        {/* Desktop grid layout */}
        <div className="space-y-1">
          {/* Weekday heading columns */}
          <div className="grid grid-cols-7 text-center text-[10px] text-slate-400 uppercase font-bold py-1">
            {weekDays.map(day => (
              <div key={day}>{day}</div>
            ))}
          </div>

          {/* June Cells */}
          <div className="grid grid-cols-7 gap-1">
            {/* June 2026 starts Monday (offset = 0), so no empty leading blocks required */}
            {Array.from({ length: totalDays }).map((_, idx) => {
              const day = idx + 1;
              const leaves = getLeavesForDay(day);
              const isSelected = selectedDay === day;

              return (
                <div
                  key={day}
                  id={`calendar-day-${day}`}
                  onClick={() => setSelectedDay(day)}
                  className={`min-h-[64px] p-2 rounded-xl border transition-all cursor-pointer select-none flex flex-col justify-between ${
                    isSelected
                      ? 'border-cyan-500 bg-cyan-500/5 ring-1 ring-cyan-500/20'
                      : 'border-slate-150 dark:border-slate-850 bg-slate-50/35 dark:bg-slate-900/40 hover:bg-slate-100/50 dark:hover:bg-slate-850/50'
                  }`}
                >
                  <span className={`text-[11px] font-mono font-bold ${
                    isSelected ? 'text-cyan-500' : 'text-slate-500 dark:text-slate-450'
                  }`}>
                    {day}
                  </span>

                  {/* Absences Indicators */}
                  <div className="flex flex-wrap gap-0.5 mt-1 overflow-hidden max-h-[30px]">
                    {leaves.slice(0, 3).map((leave, i) => {
                      const emp = getEmployee(leave.employeeId);
                      const initials = emp ? emp.name.substring(0, 2).toUpperCase() : '??';

                      return (
                        <span
                          key={i}
                          className="px-1 py-0.5 rounded text-[8px] font-sans font-extrabold uppercase bg-orange-100 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/40 text-orange-700 dark:text-orange-400 shrink-0"
                          title={`${emp?.name} - On Approved Leave (${leave.type})`}
                        >
                          {initials}
                        </span>
                      );
                    })}
                    {leaves.length > 3 && (
                      <span className="text-[7px] text-orange-500 font-bold self-end">+{leaves.length - 3}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* 2. Side Panel - Daily Agenda View (Combines with Mobile View Collapse requirements) */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between">
        <div className="space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-850 pb-2">
            <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-extrabold uppercase tracking-widest pl-0.5">
              Agenda Schedule View
            </span>
            <h4 className="font-bold text-sm text-slate-800 dark:text-white uppercase tracking-wider mt-1">
              Actions for June {selectedDay}, 2026
            </h4>
          </div>

          <div className="space-y-3 max-h-[350px] overflow-y-auto scrollbar-thin">
            {agendaLeaves.length > 0 ? (
              agendaLeaves.map((leave, i) => {
                const emp = getEmployee(leave.employeeId);

                return (
                  <div 
                    key={leave.id}
                    className="p-3 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-805 rounded-xl text-left space-y-2 select-none"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                          {emp ? emp.name : 'Unknown Employee'}
                        </p>
                        <p className="text-[10px] text-slate-500">{emp ? emp.title : 'Staff ID: ' + leave.employeeId}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                        leave.status === 'approved'
                          ? 'bg-emerald-150 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                          : leave.status === 'denied'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
                      }`}>
                        {leave.status}
                      </span>
                    </div>

                    <div className="text-[10px] bg-white dark:bg-slate-905 p-2 rounded-lg border border-slate-100 dark:border-slate-800 tracking-wide font-sans leading-normal">
                      <p className="font-bold text-slate-650 uppercase text-[8px] text-orange-550">Reason: {leave.type}</p>
                      <p className="text-slate-500 mt-1">{leave.reason}</p>
                    </div>

                    {/* Pending approvals triggers inside the agenda box */}
                    {leave.status === 'pending' && (
                      <div className="flex items-center gap-1.5 justify-end pt-1">
                        <button
                          onClick={() => onApproveLeave(leave.id)}
                          className="px-2 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-[9px] uppercase tracking-wider"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => onDenyLeave(leave.id)}
                          className="px-2 py-1 bg-red-950/20 text-red-500 hover:bg-red-900/10 border border-red-900/30 rounded text-[9px] uppercase tracking-wider"
                        >
                          Deny
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="py-12 text-center text-slate-400 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 p-6 leading-normal font-sans">
                <Clock size={20} className="mx-auto mb-2 text-slate-300" />
                <p className="font-bold text-slate-500 text-xs">All Staff Active Duty</p>
                <p className="text-[10px] text-slate-400 mt-1">No off-duty absences or pending leaves assigned to this date block.</p>
              </div>
            )}
          </div>
        </div>

        {/* Small footer note */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-850 text-[10px] text-slate-550/80 font-sans mt-4 italic">
          &bull; Leaves are governed by domestic Iraqi labor-law quotas.
        </div>
      </div>

    </div>
  );
};
