import React, { useState, useMemo } from 'react';
import { Search, Plus } from 'lucide-react';
import { JobListing, UserRole, ViewState } from '../types';
import { useTranslationStore } from '../store/translationStore';
import { useApplicationsStore } from '../store/applicationsStore';
import { AddJobPanel } from './jobs/AddJobPanel';
import { JobDetailPanel } from './jobs/JobDetailPanel';
import { JobCard } from './jobs/JobCard';
import { JobStatsBar } from './jobs/JobStatsBar';

interface JobsProps {
  onApply?: (job: JobListing) => void;
  userRole: UserRole;
  setView: (view: ViewState) => void;
  setSelectedCompanyId: (id: string | null) => void;
}

const Jobs: React.FC<JobsProps> = ({ userRole, setView, setSelectedCompanyId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);
  const [isAddPanelOpen, setIsAddPanelOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [openApplyOnDetail, setOpenApplyOnDetail] = useState(false);

  const handleCompanyClick = (_companyName: string) => {
    const companyId = 'comp-001';
    setSelectedCompanyId(companyId);
    setView(ViewState.COMPANY_PAGE);
  };

  const mockJobsLocalized = useMemo((): JobListing[] => {
    return [
      {
        id: '1',
        title: lang === 'ar' ? 'مدير خدمات وضيافة أقدم' : 'Senior Catering Manager',
        company: lang === 'ar' ? 'مجموعة دجلة للضيافة' : 'Dijlah Catering',
        companyId: 'comp-001',
        location: lang === 'ar' ? 'بغداد، العراق' : 'Baghdad, IQ',
        salary: lang === 'ar' ? '٢,٥٠٠$ / شهرياً' : '$2,500/mo',
        type: 'Full-time',
        posted: lang === 'ar' ? 'منذ يومين' : '2 days ago',
        description:
          lang === 'ar'
            ? 'الإشراف على عمليات التجهيز الغذائي والضيافة واسعة المدى للفعاليات والمؤتمرات.'
            : 'Oversee large-scale catering operations.',
      },
      {
        id: '2',
        title: lang === 'ar' ? 'مساعد قانوني ومراجع عقود' : 'Legal Assistant',
        company: lang === 'ar' ? 'شركة المنصور للمحاماة والاستشارات' : 'Al-Mansour Law',
        companyId: 'comp-002',
        location: lang === 'ar' ? 'بغداد، العراق' : 'Baghdad, IQ',
        salary: lang === 'ar' ? '١,٢٠٠$ / شهرياً' : '$1,200/mo',
        type: 'Full-time',
        posted: lang === 'ar' ? 'منذ يوم واحد' : '1 day ago',
        description:
          lang === 'ar'
            ? 'تقديم الدعم والمراجعة القانونية للعقود التجارية والاجتماعات الاستشارية.'
            : 'Assist with contract reviews and client meetings.',
      },
      {
        id: '3',
        title: lang === 'ar' ? 'رئيس طهاة تنفيذي' : 'Head Chef',
        company: lang === 'ar' ? 'أفراح الملوكية للأعراس والخدمات' : 'Royal Weddings',
        companyId: 'comp-003',
        location: lang === 'ar' ? 'أربيل، العراق' : 'Erbil, IQ',
        salary: lang === 'ar' ? '٣,٠٠٠$ / شهرياً' : '$3,000/mo',
        type: 'Contract',
        posted: lang === 'ar' ? 'منذ ٥ ساعات' : '5 hours ago',
        description:
          lang === 'ar'
            ? 'إدارة مطابخ الفندق والإشراف على طاقم الطهي وتصميم قوائم الطعام الشرقية والغربية والفاخرة.'
            : 'Lead kitchen staff for high-end events.',
      },
      {
        id: '4',
        title: lang === 'ar' ? 'منسق عام العمليات واللوجستيات' : 'Logistics Coordinator',
        company: lang === 'ar' ? 'البرق السريع للنقل والتوريد' : 'Express Logistics',
        companyId: 'comp-004',
        location: lang === 'ar' ? 'البصرة، العراق' : 'Basra, IQ',
        salary: lang === 'ar' ? '١,٨٠٠$ / شهرياً' : '$1,800/mo',
        type: 'Full-time',
        posted: lang === 'ar' ? 'منذ ٣ أيام' : '3 days ago',
        description:
          lang === 'ar'
            ? 'إدارة أوقات وجداول أساطيل النقل البحري والبري ومتابعة التخليص الجمركي في الميناء.'
            : 'Manage fleet schedules.',
      },
    ];
  }, [lang]);

  const filtered = useMemo(() => {
    return mockJobsLocalized.filter((j) => {
      const matchesSearch =
        j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        j.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'All' || j.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, filterType, mockJobsLocalized]);

  const canPost = userRole === 'COMPANY';
  const canApply = userRole === 'JOB_HUNTER' || userRole === 'FREELANCER';

  const typeLabels: Record<string, string> = {
    All: lang === 'ar' ? 'جميع الوظائف' : 'All',
    'Full-time': lang === 'ar' ? 'دوام كامل' : 'Full-time',
    Contract: lang === 'ar' ? 'عقد مؤقت' : 'Contract',
    Freelance: lang === 'ar' ? 'عمل حر' : 'Freelance',
  };

  const handleCardApply = (job: JobListing) => {
    const alreadyApplied = useApplicationsStore.getState().hasApplied(job.id);
    if (alreadyApplied) return;
    setSelectedJob(job);
    setOpenApplyOnDetail(true);
  };

  const handleCloseDetail = () => {
    setSelectedJob(null);
    setOpenApplyOnDetail(false);
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-5xl mx-auto min-h-screen text-start">
      <JobStatsBar />

      <div className="glass-panel p-2 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-2 mb-8 shadow-sm opacity-0 animate-fade-up-3">
        <div className="flex-1 relative">
          <Search
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 rtl:left-auto rtl:right-4"
            size={18}
          />
          <input
            type="text"
            placeholder={t('البحث عن المسمى الوظيفي أو الشركة...', 'Search by job title or company...')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-12 bg-transparent pl-12 rtl:pl-4 rtl:pr-12 pr-4 outline-none text-slate-900 dark:text-white placeholder-slate-500"
          />
        </div>
        <div className="flex gap-2 p-1">
          <span className="self-center font-bold text-sm text-slate-600 dark:text-slate-400 px-2">
            {t('ترتيب حسب:', 'Sort by:')}
          </span>
          {['All', 'Full-time', 'Contract', 'Freelance'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                filterType === type
                  ? 'bg-cyan-600 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {typeLabels[type] || type}
            </button>
          ))}
        </div>
      </div>

      {canPost && (
        <div className="mb-8 flex justify-end animate-fade-up-item">
          <button
            onClick={() => setIsAddPanelOpen(true)}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:shadow-cyan-500/25 transition-all transform hover:-translate-y-1 cursor-pointer"
          >
            <Plus size={20} />
            <span>{t('إعلان وظيفة شاغرة جديدة', 'Post a New Job')}</span>
          </button>
        </div>
      )}

      <div className="space-y-4">
        {filtered.map((job, index) => (
          <JobCard
            key={job.id}
            job={job}
            index={index}
            canApply={canApply}
            typeLabel={typeLabels[job.type] || job.type}
            newLabel={t('جديد', 'New')}
            applicantsLabel={t('متقدماً', 'Applicants')}
            applyLabel={t('تقديم الآن', 'APPLY NOW')}
            appliedLabel={t('✓ تم التقديم', '✓ Applied')}
            onSelect={setSelectedJob}
            onApply={handleCardApply}
            onCompanyClick={handleCompanyClick}
          />
        ))}

        <AddJobPanel
          isOpen={isAddPanelOpen}
          onClose={() => setIsAddPanelOpen(false)}
          onPublish={() => {
            setIsAddPanelOpen(false);
          }}
        />
        <JobDetailPanel
          isOpen={!!selectedJob}
          job={selectedJob}
          onClose={handleCloseDetail}
          setView={setView}
          setSelectedCompanyId={setSelectedCompanyId}
          userRole={userRole}
          initialApplyOpen={openApplyOnDetail}
          onApplyOpenChange={(open) => setOpenApplyOnDetail(open)}
        />

        {filtered.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-8 animate-fade-in">
            <p className="text-2xl font-bold text-slate-400 mb-2">
              {lang === 'ar'
                ? 'عذراً، لم تظهر أي فرص برأس بحثك لليوم.'
                : 'No opportunities found matching your criteria.'}
            </p>
            <p className="text-sm text-slate-500">
              {lang === 'ar'
                ? 'جرب البحث عن مسميات أخرى أو إعادة تعيين عوامل التصفية.'
                : 'Try scanning other labels or reset filter variables.'}
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up-3 { animation: fadeUp 0.8s ease-out 0.6s forwards; }
        .animate-fade-up-item { animation: fadeUp 0.6s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default Jobs;
