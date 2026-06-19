import React from 'react';
import { X, MapPin, Calendar, Clock, Users } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';
import { ViewState } from '../../types';

interface JobDetailPanelProps {
  job: any | null;
  isOpen: boolean;
  onClose: () => void;
  setView: (view: ViewState) => void;
  setSelectedCompanyId: (id: string | null) => void;
}

export const JobDetailPanel: React.FC<JobDetailPanelProps> = ({ job, isOpen, onClose, setView, setSelectedCompanyId }) => {
  const { lang, t } = useTranslationStore();
  if (!isOpen || !job) return null;

  const t_str = (ar: string, en: string) => lang === 'ar' ? ar : en;

  const handleVisitCompany = () => {
    // Assuming companyId mapping
    setSelectedCompanyId('comp-001');
    setView(ViewState.COMPANY_PAGE);
  };

  return (
    <div className="fixed inset-0 z-[100] flex rtl:flex-row-reverse" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[600px] h-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="bg-slate-900 p-8 text-white">
          <button className="absolute top-4 rtl:left-4 ltr:right-4 p-2 rounded-full hover:bg-white/10" onClick={onClose}>
            <X size={24} />
          </button>
          <div className="flex items-center gap-4 mb-4">
             <div className="w-16 h-16 rounded-full bg-cyan-700 flex items-center justify-center font-black text-2xl">{job.company.substring(0,2).toUpperCase()}</div>
             <div>
                <h1 className="text-2xl font-black">{job.title}</h1>
                <p className="text-cyan-400 font-bold">{job.company}</p>
             </div>
          </div>
          <div className="flex flex-wrap gap-2 text-sm font-bold">
            <span className="px-3 py-1 bg-white/10 rounded-full">{job.type}</span>
            <span className="px-3 py-1 bg-white/10 rounded-full">{job.salary}</span>
            <span className="px-3 py-1 bg-white/10 rounded-full flex items-center gap-1"><MapPin size={14}/>{job.location}</span>
          </div>
        </div>
        
        {/* Stats bar */}
        <div className="flex justify-between p-6 border-b border-slate-100 dark:border-slate-800 text-sm font-bold text-slate-500">
          <span>{t_str("عدد المتقدمين", "Applicants")}: 12</span>
          <span>{t_str("تاريخ النشر", "Posted")}: {job.posted}</span>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          <h2 className="text-xl font-bold">{t_str("الوصف الوظيفي", "Job Description")}</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{job.description}</p>
        </div>

        {/* Action Bar */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800">
           <button className="w-full py-4 bg-cyan-600 text-white rounded-xl font-black text-lg">
             {t_str("تقديم الآن", "Apply Now")}
           </button>
           <button onClick={handleVisitCompany} className="w-full py-4 mt-2 bg-slate-100 rounded-xl font-bold text-slate-700">
             {t_str("زيارة صفحة الشركة", "Visit Company Page")}
           </button>
           <p className="text-center text-xs text-slate-500 mt-3">
             {t_str("سهل التقديم عبر يوكان · ملفك الشخصي جاهز", "Easy apply via UCAN · Your profile is ready")}
           </p>
        </div>
      </div>
    </div>
  );
};
