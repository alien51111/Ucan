import React, { useState } from 'react';
import { Eye, Clock, ShieldCheck, Star, AlertCircle, FileText, Upload, Plus, CheckCircle2 } from 'lucide-react';
import { Employee, LeaveRequest, PerformanceReview, ReviewCycle } from '../../../types/hr';
import { EmployeeDetailHeader } from './EmployeeDetailHeader';
import { AttendanceSummaryWidget } from './AttendanceSummaryWidget';

interface EmployeeDetailViewProps {
  employee: Employee;
  leaveRequests: LeaveRequest[];
  reviewCycles: ReviewCycle[];
  onBack: () => void;
  onApproveLeave?: (leaveId: string) => void;
  onDenyLeave?: (leaveId: string) => void;
}

export const EmployeeDetailView: React.FC<EmployeeDetailViewProps> = ({
  employee,
  leaveRequests,
  reviewCycles,
  onBack,
  onApproveLeave,
  onDenyLeave,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'info' | 'attendance' | 'performance' | 'documents'>('info');

  // Uploader drag and drop states
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; size: string; date: string }>>([
    { name: 'Employment_Agreement_Final.pdf', size: '1.4 MB', date: '2025-12-10' },
    { name: 'Iraqi_National_ID_Card.pdf', size: '680 KB', date: '2025-12-10' },
    { name: 'Academic_Degrees_Transcript_Verified.pdf', size: '2.1 MB', date: '2025-12-12' },
  ]);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Filter leave requests for this specific employee
  const employeeLeaveRequests = leaveRequests.filter(l => l.employeeId === employee.id);

  // Extract all historical reviews for this employee across review cycles
  const employeeReviews: Array<{ cycleName: string; rating: number; goalsMet: string; strengths: string; improvements: string; status: string }> = [];
  reviewCycles.forEach(cycle => {
    cycle.reviews.forEach(rev => {
      if (rev.employeeId === employee.id) {
        employeeReviews.push({
          cycleName: cycle.name,
          rating: rev.rating,
          goalsMet: rev.goalsMet,
          strengths: rev.strengths,
          improvements: rev.improvements,
          status: rev.status
        });
      }
    });
  });

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const newFile = {
        name: file.name,
        size: `${Math.round(file.size / 1024)} KB`,
        date: new Date().toISOString().split('T')[0]
      };
      setUploadedFiles(prev => [...prev, newFile]);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    }
  };

  const handleManualUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newFile = {
        name: file.name,
        size: `${Math.round(file.size / 1024)} KB`,
        date: new Date().toISOString().split('T')[0]
      };
      setUploadedFiles(prev => [...prev, newFile]);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    }
  };

  const tabs = [
    { id: 'info' as const, label: 'Employment Info' },
    { id: 'attendance' as const, label: 'Attendance Summary' },
    { id: 'performance' as const, label: 'Performance Reviews' },
    { id: 'documents' as const, label: 'Verified Documents' },
  ];

  return (
    <div id={`employee-detail-${employee.id}`} className="space-y-6 animate-fade-in text-left">
      {/* Header card banner */}
      <EmployeeDetailHeader employee={employee} onBack={onBack} />

      {/* Internal Subtabs Row */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-4 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`pb-3 font-extrabold text-xs uppercase tracking-wider transition-all border-b-2 relative top-[2px] ${
              activeSubTab === tab.id
                ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-350'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Subtab Contents Container */}
      <div className="pt-2">
        {/* TAB 1: EMPLOYMENT METADATA INFO */}
        {activeSubTab === 'info' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            <div className="md:col-span-2 glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-6">
              <h4 className="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-850 pb-2">
                Operational Records & Contact Details
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase">Workplace Location</span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-250">Baghdad Hub Office, Karrada District</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase">Filing Email Address</span>
                  <p className="text-sm font-mono text-cyan-600 dark:text-cyan-405 font-bold">
                    {employee.name.toLowerCase().replace(/\s+/g, '.')}@ucan.iq
                  </p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase">Contact Telephone</span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-250">+964 770 144 5678</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-500 font-extrabold uppercase">Operational Class</span>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-250">B2B Commercial / Full-Time Corporate</p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-950/40 rounded-xl border border-slate-200 dark:border-slate-800/80">
                <h5 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Iraqi National Compliance Checklist
                </h5>
                <ul className="text-xs text-slate-500 dark:text-slate-400 mt-3 space-y-2 font-sans leading-normal">
                  <li className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-450 font-medium">
                    &bull; Unified Iraqi Civil Card (البطاقة الموحدة) - On File & Verified.
                  </li>
                  <li className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-450 font-medium">
                    &bull; Registered with Ministry of Labor & Social Affairs (MOLSA) guidelines.
                  </li>
                  <li className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-450 font-medium">
                    &bull; Verified professional qualifications certified by UCAN Standards Authority.
                  </li>
                </ul>
              </div>
            </div>

            {/* Sidebar quick tasks */}
            <div className="space-y-6">
              <div className="glass-panel p-5 rounded-2xl border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-550 space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white pb-1 border-b border-slate-100 dark:border-slate-850">
                  Quick Actions Panel
                </h4>
                <div className="flex flex-col gap-2 font-sans font-semibold text-xs">
                  <button 
                    onClick={() => alert(`Operational request to edit ${employee.name}'s compensation file logged.`)}
                    className="w-full py-2 text-center bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-755 text-slate-800 dark:text-slate-200 rounded-lg active:scale-95 transition-all text-xs border border-slate-205 dark:border-slate-700"
                  >
                    Adjust Compensation File
                  </button>
                  <button 
                    onClick={() => alert(`Status change notification issued to Operations team.`)}
                    className="w-full py-2 text-center bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-755 text-slate-800 dark:text-slate-200 rounded-lg active:scale-95 transition-all text-xs border border-slate-205 dark:border-slate-700"
                  >
                    Toggle Duty Status
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ATTENDANCE HISTORY & CONTROLS */}
        {activeSubTab === 'attendance' && (
          <div className="space-y-6 animate-fade-in">
            {/* Ratios Metrics */}
            <AttendanceSummaryWidget employee={employee} />

            {/* Leave items roster */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-805 bg-white dark:bg-slate-900 space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-850">
                Registered Leave Requests & Absence History
              </h4>

              {employeeLeaveRequests.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="text-[10px] text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-850">
                        <th className="py-2.5">Leave Category</th>
                        <th className="py-2.5">Requested Dates</th>
                        <th className="py-2.5">Cover Reason Details</th>
                        <th className="py-2.5">Status</th>
                        {(onApproveLeave || onDenyLeave) && <th className="py-2.5 text-right">Actions</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-850/60 text-xs">
                      {employeeLeaveRequests.map(leave => (
                        <tr key={leave.id} className="hover:bg-slate-50/40 dark:hover:bg-slate-900/30">
                          <td className="py-3 font-bold uppercase text-[11px] text-cyan-600 dark:text-cyan-400">
                            {leave.type}
                          </td>
                          <td className="py-3 font-mono text-slate-500">
                            {leave.startDate} to {leave.endDate}
                          </td>
                          <td className="py-3 text-slate-600 dark:text-slate-400 max-w-[280px] truncate" title={leave.reason}>
                            {leave.reason}
                          </td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              leave.status === 'approved'
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                                : leave.status === 'denied'
                                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
                                : 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400'
                            }`}>
                              {leave.status}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            {leave.status === 'pending' && (onApproveLeave || onDenyLeave) && (
                              <div className="flex gap-2 justify-end">
                                <button
                                  onClick={() => onApproveLeave?.(leave.id)}
                                  className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-[10px] font-bold uppercase"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => onDenyLeave?.(leave.id)}
                                  className="px-2.5 py-1 bg-red-950/30 text-red-400 border border-red-900/40 rounded text-[10px] font-bold uppercase hover:bg-red-900/20"
                                >
                                  Deny
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 py-12">
                  <p className="font-bold">No registered leaves</p>
                  <p className="text-[10px] text-slate-400 mt-1">This employee has not filed any leave request entries to date.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PERFORMANCE HISTORIES */}
        {activeSubTab === 'performance' && (
          <div className="space-y-6 animate-fade-in">
            <div className="glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-805 bg-white dark:bg-slate-900 space-y-6">
              <h4 className="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-850">
                Evaluation Threads & Q2 Review Cycles
              </h4>

              {employeeReviews.length > 0 ? (
                <div className="space-y-6">
                  {employeeReviews.map((rev, index) => (
                    <div 
                      key={index}
                      className="p-5 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-950/30 text-left space-y-4"
                    >
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <span className="text-[10px] bg-cyan-100 dark:bg-cyan-950/30 text-cyan-800 dark:text-cyan-400 px-2 py-0.5 rounded font-black uppercase">
                            Cycle: {rev.cycleName}
                          </span>
                          <span className="text-[10px] ml-2 text-slate-450 uppercase font-bold">
                            Review Status: {rev.status}
                          </span>
                        </div>
                        
                        {/* Rating Stars */}
                        <div className="flex gap-0.5 text-amber-500">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star 
                              key={i} 
                              size={15} 
                              fill={i < rev.rating ? 'currentColor' : 'transparent'} 
                              className={i < rev.rating ? 'text-amber-500 animate-zoom-in' : 'text-slate-350'}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-500 font-extrabold uppercase block">Goals Met Summary</span>
                          <p className="text-slate-800 dark:text-slate-300 font-medium leading-relaxed">{rev.goalsMet}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-500 font-extrabold uppercase block">Core Strengths</span>
                          <p className="text-slate-800 dark:text-slate-300 font-medium leading-relaxed">{rev.strengths}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-500 font-extrabold uppercase block">Improvements Area</span>
                          <p className="text-slate-800 dark:text-slate-300 font-medium leading-relaxed">{rev.improvements}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 py-12">
                  <p className="font-bold">No ratings on file</p>
                  <p className="text-[10px] text-slate-400 mt-1">This employee has no active performance review logs for this cycle.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: COMPLIANT DOCUMENTS STORE & SIMULATED FILE DRAG UPLOADER */}
        {activeSubTab === 'documents' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            
            {/* List files */}
            <div className="md:col-span-2 glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-805 bg-white dark:bg-slate-900 space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white pb-2 border-b border-slate-100 dark:border-slate-850">
                Filing Cabinet
              </h4>

              <div className="space-y-2">
                {uploadedFiles.map((file, idx) => (
                  <div 
                    key={idx}
                    className="p-3 bg-slate-50 dark:bg-slate-950/65 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-between hover:border-cyan-500/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-55/6 p-1 bg-indigo-100 dark:bg-indigo-950/30 text-indigo-650 dark:text-indigo-400 rounded-lg shrink-0">
                        <FileText size={16} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[240px] uppercase tracking-wide">
                          {file.name}
                        </p>
                        <p className="text-[10px] text-slate-500 mt-0.5">Uploaded: {file.date} &bull; {file.size}</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => alert(`Initiating secure local sandbox download for file: ${file.name}`)}
                      className="text-[10px] font-bold text-cyan-500 hover:underline px-3 py-1 bg-white dark:bg-slate-900 rounded-full border border-slate-200 dark:border-slate-800"
                    >
                      DOWNLOAD
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated file uploader with drag-and-drop & native hooks */}
            <div className="space-y-4">
              <div 
                id="file-drag-zone"
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                className={`p-6 rounded-2xl border-2 border-dashed text-center flex flex-col items-center justify-center min-h-[220px] transition-all relative ${
                  dragActive 
                    ? 'border-cyan-500 bg-cyan-500/5' 
                    : 'border-slate-350 dark:border-slate-800 hover:border-cyan-500/50 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="p-3 bg-cyan-100 dark:bg-cyan-950/30 text-cyan-600 dark:text-cyan-400 rounded-full mb-3">
                  <Upload size={20} />
                </div>
                
                <h5 className="text-xs font-extrabold uppercase tracking-widest text-slate-800 dark:text-white mb-1">
                  Drag and Drop File
                </h5>
                <p className="text-[10px] text-slate-450 mb-4 max-w-[170px] mx-auto leading-normal">
                  Support PDF, PNG, or DOC documents up to 5MB.
                </p>

                {/* Native input triggers selection */}
                <label className="px-4 py-2 bg-slate-100 dark:bg-slate-805 hover:bg-cyan-500 hover:text-white text-slate-700 dark:text-slate-300 rounded-full text-[10px] font-extrabold uppercase tracking-wider border border-slate-205 dark:border-slate-700 transition-all cursor-pointer">
                  Choose File
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleManualUpload}
                    accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                  />
                </label>

                {uploadSuccess && (
                  <div className="absolute inset-0 bg-white/95 dark:bg-slate-950/95 flex flex-col items-center justify-center p-4 rounded-xl text-center animate-fade-in z-20">
                    <CheckCircle2 className="text-emerald-500 mb-2" size={28} />
                    <p className="text-xs font-bold text-slate-900 dark:text-white uppercase">Upload Complete</p>
                    <p className="text-[10px] text-slate-500 mt-1">Reflecting in cabinet directory logs.</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}
      </div>

    </div>
  );
};
