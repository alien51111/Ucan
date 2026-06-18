import React, { useState } from 'react';
import { Search, Grid, List, UserPlus, ChevronDown } from 'lucide-react';
import { Candidate, Employee } from '../../../types/hr';
import { EmployeeCard } from './EmployeeCard';
import { AddEmployeeModal } from './AddEmployeeModal';
import { useTranslationStore } from '../../../store/translationStore';

interface EmployeeDirectoryListProps {
  employees: Employee[];
  hiredCandidates: Candidate[];
  onSelectEmployee: (emp: Employee) => void;
  onAddNewEmployee: (employee: Omit<Employee, 'id'>, candidateToRemoveId?: string) => void;
}

export const EmployeeDirectoryList: React.FC<EmployeeDirectoryListProps> = ({
  employees,
  hiredCandidates,
  onSelectEmployee,
  onAddNewEmployee,
}) => {
  const [searchName, setSearchName] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const { lang, t } = useTranslationStore();

  // Departments List
  const departments = [
    { value: 'all', label: lang === 'ar' ? 'جميع الأقسام' : 'ALL DEPARTMENTS' },
    { value: 'Operations', label: lang === 'ar' ? 'العمليات' : 'Operations' },
    { value: 'Sales & Pipeline', label: lang === 'ar' ? 'المبيعات وخط الأنابيب' : 'Sales & Pipeline' },
    { value: 'Catering B2B', label: lang === 'ar' ? 'التموين (للشركات)' : 'Catering B2B' },
    { value: 'Culinary B2B', label: lang === 'ar' ? 'الطهي (للشركات)' : 'Culinary B2B' },
    { value: 'Supply Chain & Logistics', label: lang === 'ar' ? 'سلسلة التوريد والخدمات اللوجستية' : 'Supply Chain & Logistics' },
    { value: 'People Operations', label: lang === 'ar' ? 'عمليات الأفراد' : 'People Operations' },
  ];

  const statuses = [
    { value: 'all', label: lang === 'ar' ? 'جميع حالات العمل' : 'ALL WORK STATUSES' },
    { value: 'active', label: lang === 'ar' ? 'حالة نشطة' : 'Active Status' },
    { value: 'on_leave', label: lang === 'ar' ? 'في إجازة' : 'On Leave Status' },
    { value: 'inactive', label: lang === 'ar' ? 'متقاعد' : 'Retired Status' },
  ];

  // Filtering Logical Node
  const filteredEmployees = employees.filter((emp) => {
    if (searchName && !emp.name.toLowerCase().includes(searchName.toLowerCase())) return false;
    if (selectedDept !== 'all' && emp.department !== selectedDept) return false;
    if (selectedStatus !== 'all' && emp.status !== selectedStatus) return false;
    return true;
  });

  return (
    <div id="employee-directory-list-root" className="space-y-6 animate-fade-in text-start font-sans">
      
      {/* Search and Filters Hub */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 flex flex-col md:flex-row flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2 items-center w-full md:w-auto">
          {/* Text Search Input */}
          <div className="relative w-full sm:w-[220px]">
            <Search size={14} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              placeholder={lang === 'ar' ? 'البحث عن موظف...' : 'Search employee roster name...'}
              className="pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-800 text-xs font-semibold rounded-lg text-slate-705 dark:text-slate-300 outline-none w-full"
            />
          </div>

          {/* Department Filter Selector */}
          <div className="relative w-full sm:w-[170px]">
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full text-xs font-bold pl-3 pr-8 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-slate-700 dark:text-slate-350 outline-none appearance-none"
            >
              {departments.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>

          {/* Status Filter Selector */}
          <div className="relative w-full sm:w-[150px]">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full text-xs font-bold pl-3 pr-8 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-slate-700 dark:text-slate-350 outline-none appearance-none"
            >
              {statuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Layout controls and trigger buttons */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          
          {/* Grid/List View Toggler */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-900 text-cyan-600 dark:text-cyan-400 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              <Grid size={15} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md transition-all ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-slate-900 text-cyan-600 dark:text-cyan-400 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              <List size={15} />
            </button>
          </div>

          {/* Add Employee Button Center */}
          <button
            onClick={() => setIsAddOpen(true)}
            className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UserPlus size={14} /> {lang === 'ar' ? 'إضافة موظف' : 'Add Employee'}
          </button>
        </div>
      </div>

      {/* Directory Grid/List Rendering block */}
      {filteredEmployees.length > 0 ? (
        viewMode === 'grid' ? (
          /* Grid View */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEmployees.map((emp) => (
              <EmployeeCard
                key={emp.id}
                employee={emp}
                viewMode="grid"
                onClick={() => onSelectEmployee(emp)}
              />
            ))}
          </div>
        ) : (
          /* List View Structure */
          <div className="overflow-x-auto bg-white dark:bg-slate-900/40 rounded-2xl border border-slate-200 dark:border-slate-800/80 shadow-sm">
            <table className="w-full text-start border-collapse select-none">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/60 text-[10px] text-slate-450 uppercase tracking-widest border-b border-slate-205 dark:border-slate-850">
                  <th className="py-3 pl-4">{lang === 'ar' ? 'تفاصيل الموظف' : 'Employee Details'}</th>
                  <th className="py-3">{lang === 'ar' ? 'القسم' : 'Department'}</th>
                  <th className="py-3">{lang === 'ar' ? 'تاريخ التوظيف' : 'Hire Date'}</th>
                  <th className="py-3">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                  <th className="py-3 pr-4 text-end">{lang === 'ar' ? 'عرض الملف' : 'View Profile'}</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((emp) => (
                  <EmployeeCard
                    key={emp.id}
                    employee={emp}
                    viewMode="list"
                    onClick={() => onSelectEmployee(emp)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : (
        <div className="text-center p-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/10 py-16">
          <p className="font-extrabold text-slate-400">{lang === 'ar' ? 'الدليل فارغ' : 'Empty Directory'}</p>
          <p className="text-[10px] text-slate-500 mt-1">{lang === 'ar' ? 'لا يوجد مطابقة للموظفين لشروط الفلترة المحددة.' : 'No employee matches found for the set filter conditions.'}</p>
        </div>
      )}

      {/* Corporate Promotion / Manual Insertion Form Modal Window */}
      <AddEmployeeModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        hiredCandidates={hiredCandidates}
        onAddEmployee={onAddNewEmployee}
      />
    </div>
  );
};
