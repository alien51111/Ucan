import React, { useState, useEffect } from 'react';
import { HRSystemTabs, HRTab } from './HRSystemTabs';
import { KanbanBoard } from './applicants/KanbanBoard';
import { EmployeeDirectoryList } from './employees/EmployeeDirectoryList';
import { EmployeeDetailView } from './employees/EmployeeDetailView';
import { AttendanceLeaveView } from './attendance/AttendanceLeaveView';
import { PerformanceView } from './performance/PerformanceView';
import { useHRStore } from '../../store/hrStore';
import { Employee } from '../../types/hr';
import { ShieldCheck, Award } from 'lucide-react';

interface HRWorkspaceProps {
  initialSubTab?: HRTab;
}

export const HRWorkspace: React.FC<HRWorkspaceProps> = ({ initialSubTab = 'applicants' }) => {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  // Read State & Actions from useHRStore
  const {
    jobPostings,
    candidates,
    employees,
    leaveRequests,
    reviewCycles,
    preselectedJobIdForATS,
    setPreselectedJobId,
    updateCandidateStage,
    updateBulkStage,
    saveCandidateNotes,
    addEmployee,
    approveLeaveRequest,
    denyLeaveRequest,
    savePerformanceReview,
    activeHRTab: activeTab,
    setActiveHRTab: setActiveTab,
  } = useHRStore();

  useEffect(() => {
    if (initialSubTab) {
      setActiveTab(initialSubTab as 'applicants' | 'employees' | 'attendance' | 'performance');
    }
  }, [initialSubTab, setActiveTab]);

  useEffect(() => {
    const currentPath = window.location.pathname;
    const targetPath = `/company/hr/${activeTab}`;
    if (currentPath.startsWith('/company/hr') && currentPath !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
  }, [activeTab]);

  // Reset selected employee when the tab shifts
  const handleTabChange = (tab: HRTab) => {
    setActiveTab(tab);
    setSelectedEmployee(null);
  };

  return (
    <div id="hr-workspace-panel" className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen text-sans select-none animate-fade-in relative z-10">
      
      {/* 1. Header Area with Iraqi labor laws disclaimer */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] bg-cyan-100 text-cyan-850 dark:bg-cyan-950/40 dark:text-cyan-400 px-2.5 py-1 rounded font-black uppercase tracking-widest flex items-center gap-1">
              <ShieldCheck size={11} />
              UCAN Enterprise Suite
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-black text-slate-905 dark:text-white brand-font uppercase tracking-tight mt-1">
            Corporate <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-indigo-650 dark:from-cyan-400 dark:to-indigo-400">HR Operations</span>
          </h2>
          <p className="text-slate-500 text-sm mt-1 max-w-xl font-medium leading-relaxed">
            Iraqi private sector operational control console. Core ATS pipelines, leave registries, and staff evaluations.
          </p>
        </div>

        {/* Small operational disclaimer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-[10px] text-slate-500 max-w-[280px] leading-normal font-sans text-left md:block hidden">
          Compliance code: IQ-MOLSA 2026. This portal regulates private employment thresholds according to local Labor Law No. 37.
        </div>
      </div>

      {/* 2. Secondary Tab Switcher Bar */}
      <div className="mb-6">
        <HRSystemTabs activeTab={activeTab} onTabChange={handleTabChange} />
      </div>

      {/* 3. Sub-View Orchestration */}
      <div className="space-y-6">
        
        {/* VIEW A: APPLICANTS / ATS KANBAN */}
        {activeTab === 'applicants' && (
          <KanbanBoard
            candidates={candidates}
            jobPostings={jobPostings}
            onUpdateCandidateStage={updateCandidateStage}
            onUpdateBulkStage={updateBulkStage}
            onSaveCandidateNotes={saveCandidateNotes}
            preselectedJobId={preselectedJobIdForATS || undefined}
          />
        )}

        {/* VIEW B: EMPLOYEE DIRECTORY & DETAILS */}
        {activeTab === 'employees' && (
          selectedEmployee ? (
            <EmployeeDetailView
              employee={selectedEmployee}
              leaveRequests={leaveRequests}
              reviewCycles={reviewCycles}
              onBack={() => setSelectedEmployee(null)}
              onApproveLeave={approveLeaveRequest}
              onDenyLeave={denyLeaveRequest}
            />
          ) : (
            <EmployeeDirectoryList
              employees={employees}
              hiredCandidates={candidates.filter(c => c.stage === 'hired')}
              onSelectEmployee={setSelectedEmployee}
              onAddNewEmployee={addEmployee}
            />
          )
        )}

        {/* VIEW C: ATTENDANCE & LEAVE REGISTER */}
        {activeTab === 'attendance' && (
          <AttendanceLeaveView
            employees={employees}
            leaveRequests={leaveRequests}
            onApproveLeave={approveLeaveRequest}
            onDenyLeave={denyLeaveRequest}
          />
        )}

        {/* VIEW D: PERFORMANCE EVALUATION CYCLES */}
        {activeTab === 'performance' && (
          <PerformanceView
            employees={employees}
            reviewCycles={reviewCycles}
            onSavePerformanceReview={savePerformanceReview}
          />
        )}

      </div>

    </div>
  );
};
export default HRWorkspace;
