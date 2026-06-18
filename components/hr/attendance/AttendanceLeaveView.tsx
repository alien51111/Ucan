import React from 'react';
import { Layers, AlertCircle, Sparkles, Filter, CheckCircle2, ShieldClose, Hourglass } from 'lucide-react';
import { Employee, LeaveRequest } from '../../../types/hr';
import { AttendanceCalendar } from './AttendanceCalendar';

interface AttendanceLeaveViewProps {
  employees: Employee[];
  leaveRequests: LeaveRequest[];
  onApproveLeave: (leaveId: string) => void;
  onDenyLeave: (leaveId: string) => void;
}

export const AttendanceLeaveView: React.FC<AttendanceLeaveViewProps> = ({
  employees,
  leaveRequests,
  onApproveLeave,
  onDenyLeave,
}) => {
  // Sorting: Pending first, then by date desc
  const sortedQueue = [...leaveRequests].sort((a, b) => {
    if (a.status === 'pending' && b.status !== 'pending') return -1;
    if (a.status !== 'pending' && b.status === 'pending') return 1;
    return b.startDate.localeCompare(a.startDate);
  });

  const getEmployeeName = (empId: string) => {
    const emp = employees.find(e => e.id === empId);
    return emp ? emp.name : 'Unknown Employee';
  };

  const getEmployeeTitle = (empId: string) => {
    const emp = employees.find(e => e.id === empId);
    return emp ? emp.title : 'Staff ID: ' + empId;
  };

  return (
    <div id="attendance-leave-view-root" className="space-y-8 animate-fade-in text-left">
      
      {/* 1. Month Calendar Section (Standard June 2026 Grid Workspace) */}
      <div>
        <AttendanceCalendar
          employees={employees}
          leaveRequests={leaveRequests}
          onApproveLeave={onApproveLeave}
          onDenyLeave={onDenyLeave}
        />
      </div>

      {/* 2. Leave Requests Queue Table Block */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900 shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-850 justify-between flex-wrap">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-amber-500/10 text-amber-605 rounded-lg">
              <Hourglass size={16} />
            </div>
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
              General Leave Requests Queue
            </h3>
          </div>
          <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 px-2.5 py-1 rounded font-mono uppercase">
            Total Requests: {leaveRequests.length}
          </span>
        </div>

        {/* Requests Table */}
        {sortedQueue.length > 0 ? (
          <div className="overflow-x-auto text-[13px]">
            <table className="w-full text-left border-collapse select-none">
              <thead>
                <tr className="text-[10px] text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-850 font-extrabold">
                  <th className="py-2.5 pl-4">Staff Applicant</th>
                  <th className="py-2.5">Leave Type</th>
                  <th className="py-2.5">Calendar Range</th>
                  <th className="py-2.5">Reason Details</th>
                  <th className="py-2.5">Filing Status</th>
                  <th className="py-2.5 text-right pr-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-850/60 font-medium text-xs">
                {sortedQueue.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                    <td className="py-3.5 pl-4">
                      <div>
                        <p className="font-bold text-slate-905 dark:text-white uppercase tracking-wide">
                          {getEmployeeName(item.employeeId)}
                        </p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{getEmployeeTitle(item.employeeId)}</p>
                      </div>
                    </td>
                    <td className="py-3.5 font-bold uppercase text-cyan-600 dark:text-cyan-400 text-[10px] tracking-wider">
                      {item.type}
                    </td>
                    <td className="py-3.5 font-mono text-slate-500">
                      {item.startDate} to {item.endDate}
                    </td>
                    <td className="py-3.5 text-slate-650 dark:text-slate-400 max-w-[280px] truncate" title={item.reason}>
                      {item.reason}
                    </td>
                    <td className="py-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                        item.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                          : item.status === 'denied'
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
                          : 'bg-amber-100 text-amber-705 dark:bg-amber-950/40 dark:text-amber-400'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right pr-4">
                      {item.status === 'pending' ? (
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => onApproveLeave(item.id)}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider shadow-sm transition-all active:scale-95"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => onDenyLeave(item.id)}
                            className="text-red-400 h-fit bg-red-950/20 hover:bg-red-900/10 border border-red-900/30 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-all"
                          >
                            Deny
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-mono italic">Indexed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center p-12 border border-dashed border-slate-205 dark:border-slate-800 rounded-xl text-slate-500">
            <p className="font-bold">Queue is Clean</p>
            <p className="text-[10px] text-slate-400 mt-1">No pending or historical leave request entries on file.</p>
          </div>
        )}
      </div>

    </div>
  );
};
