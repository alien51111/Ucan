import React from 'react';
import { Users, UserSquare2, CalendarClock, Award } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';

export type HRTab = 'applicants' | 'employees' | 'attendance' | 'performance';

interface HRSystemTabsProps {
  activeTab: HRTab;
  onTabChange: (tab: HRTab) => void;
}

export const HRSystemTabs: React.FC<HRSystemTabsProps> = ({ activeTab, onTabChange }) => {
  const { lang, t } = useTranslationStore();
  const tabs = [
    { id: 'applicants' as const, label: lang === 'ar' ? 'المتقدمون' : 'Applicants', icon: Users },
    { id: 'employees' as const, label: lang === 'ar' ? 'الموظفون' : 'Employees', icon: UserSquare2 },
    { id: 'attendance' as const, label: lang === 'ar' ? 'الحضور' : 'Attendance', icon: CalendarClock },
    { id: 'performance' as const, label: lang === 'ar' ? 'الأداء' : 'Performance', icon: Award },
  ];

  return (
    <div id="hr-system-tabbar" className="flex overflow-x-auto pb-2 gap-2 border-b border-slate-200 dark:border-slate-800">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          id={`hr-tab-${tab.id}`}
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-2 px-5 py-3 rounded-t-xl font-bold text-sm transition-all relative top-[1px] ${
            activeTab === tab.id
              ? 'bg-white dark:bg-slate-900 border-x border-t border-slate-200 dark:border-slate-800 text-cyan-500 dark:text-cyan-400 font-sans'
              : 'text-slate-550 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100/40 dark:hover:bg-slate-900/30'
          }`}
        >
          <tab.icon size={16} className={activeTab === tab.id ? 'text-cyan-500 dark:text-cyan-400' : 'text-slate-400'} />
          <span className="tracking-wide">{tab.label}</span>
        </button>
      ))}
    </div>
  );
};
