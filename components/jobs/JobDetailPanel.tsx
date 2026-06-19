import React, { useState } from 'react';
import { X, MapPin } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';
import { useApplicationsStore } from '../../store/applicationsStore';
import { ViewState, JobListing, UserRole } from '../../types';
import { ApplyPanel } from './ApplyPanel';

interface JobDetailPanelProps {
  job: JobListing | null;
  isOpen: boolean;
  onClose: () => void;
  setView: (view: ViewState) => void;
  setSelectedCompanyId: (id: string | null) => void;
  userRole: UserRole;
  initialApplyOpen?: boolean;
  onApplyOpenChange?: (open: boolean) => void;
}

export const JobDetailPanel: React.FC<JobDetailPanelProps> = ({
  job,
  isOpen,
  onClose,
  setView,
  setSelectedCompanyId,
  userRole,
  initialApplyOpen = false,
  onApplyOpenChange,
}) => {
  const { lang } = useTranslationStore();
  const hasApplied = useApplicationsStore((s) => (job ? s.hasApplied(job.id) : false));
  const [isApplyOpen, setIsApplyOpen] = useState(initialApplyOpen);

  React.useEffect(() => {
    if (initialApplyOpen) setIsApplyOpen(true);
  }, [initialApplyOpen, job?.id]);

  const setApplyOpen = (open: boolean) => {
    setIsApplyOpen(open);
    onApplyOpenChange?.(open);
  };

  if (!isOpen || !job) return null;

  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);
  const isCompanyViewer = userRole === 'COMPANY';

  const handleVisitCompany = () => {
    setSelectedCompanyId(job.companyId ?? 'comp-001');
    setView(ViewState.COMPANY_PAGE);
  };

  const handleApplyClick = () => {
    if (hasApplied) return;
    setApplyOpen(true);
  };

  const handleApplyComplete = () => {
    setApplyOpen(false);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 z-[100] flex rtl:flex-row-reverse" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
        <div className="relative w-full max-w-[600px] h-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col">
          <div className="bg-slate-900 p-8 text-white">
            <button
              className="absolute top-4 rtl:left-4 ltr:right-4 p-2 rounded-full hover:bg-white/10"
              onClick={onClose}
            >
              <X size={24} />
            </button>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-cyan-700 flex items-center justify-center font-black text-2xl">
                {job.company.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-black">{job.title}</h1>
                <p className="text-cyan-400 font-bold">{job.company}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-sm font-bold">
              <span className="px-3 py-1 bg-white/10 rounded-full">{job.type}</span>
              <span className="px-3 py-1 bg-white/10 rounded-full">{job.salary}</span>
              <span className="px-3 py-1 bg-white/10 rounded-full flex items-center gap-1">
                <MapPin size={14} />
                {job.location}
              </span>
            </div>
          </div>

          <div className="flex justify-between p-6 border-b border-slate-100 dark:border-slate-800 text-sm font-bold text-slate-500">
            <span>{t('عدد المتقدمين', 'Applicants')}: 12</span>
            <span>{t('تاريخ النشر', 'Posted')}: {job.posted}</span>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            <h2 className="text-xl font-bold">{t('الوصف الوظيفي', 'Job Description')}</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{job.description}</p>
          </div>

          <div className="p-6 border-t border-slate-100 dark:border-slate-800">
            {isCompanyViewer ? (
              // ✓ fix-1 done
              <div className="w-full py-4 px-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-center text-sm font-medium text-slate-600 dark:text-slate-300">
                {t(
                  'أنت تعرض هذه الوظيفة كممثل شركة — لا يمكن التقديم من هذا الحساب.',
                  'You are viewing this job as a company account — applications are not available.'
                )}
              </div>
            ) : (
              <>
                {hasApplied ? (
                  <button
                    disabled
                    className="w-full py-4 bg-slate-200 text-slate-500 rounded-xl font-black text-lg cursor-not-allowed"
                  >
                    {t('✓ تم التقديم', '✓ Applied')}
                  </button>
                ) : (
                  <button
                    onClick={handleApplyClick}
                    className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-black text-lg transition-colors"
                  >
                    {t('تقديم الآن', 'Apply Now')}
                  </button>
                )}
                <button
                  onClick={handleVisitCompany}
                  className="w-full py-4 mt-2 bg-slate-100 rounded-xl font-bold text-slate-700"
                >
                  {t('زيارة صفحة الشركة', 'Visit Company Page')}
                </button>
                <p className="text-center text-xs text-slate-500 mt-3">
                  {t('سهل التقديم عبر يوكان · سيرتك الذاتية جاهزة', 'Easy apply via UCAN · Your CV is ready')}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {isApplyOpen && (
        <ApplyPanel
          job={job}
          isOpen={isApplyOpen}
          onClose={() => setApplyOpen(false)}
          onComplete={handleApplyComplete}
        />
      )}
    </>
  );
};
