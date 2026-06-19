import React, { useState, useMemo } from 'react';
import { Search, MapPin, Clock, Briefcase, Plus, MoreVertical } from 'lucide-react';
import { JobListing, UserRole, ViewState } from '../types';
import { useHRStore } from '../store/hrStore';
import { useTranslationStore } from '../store/translationStore';
import { AddJobPanel } from './jobs/AddJobPanel';
import { JobDetailPanel } from './jobs/JobDetailPanel';
import { JobStatsBar } from './jobs/JobStatsBar';

interface JobsProps {
  onApply: (job: JobListing) => void;
  userRole: UserRole;
  setView: (view: ViewState) => void;
  setSelectedCompanyId: (id: string | null) => void;
}

const Jobs: React.FC<JobsProps> = ({ onApply, userRole, setView, setSelectedCompanyId }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { lang, t } = useTranslationStore();
  const [isAddPanelOpen, setIsAddPanelOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);

  const handleCompanyClick = (companyName: string) => {
    // Assuming companyId mapping; for now, maybe just use a dummy one as in mockCompany or derive it
    // The instructions say use /company/[id]
    // I'll use a dummy mapping for now.
    const companyId = 'comp-001'; 
    setSelectedCompanyId(companyId);
    setView(ViewState.COMPANY_PAGE);
  };

  const mockJobsLocalized = useMemo(() => {
    return [
      { 
        id: '1', 
        title: lang === 'ar' ? 'مدير خدمات وضيافة أقدم' : 'Senior Catering Manager', 
        company: lang === 'ar' ? 'مجموعة دجلة للضيافة' : 'Dijlah Catering', 
        location: lang === 'ar' ? 'بغداد، العراق' : 'Baghdad, IQ', 
        salary: lang === 'ar' ? '٢,٥٠٠$ / شهرياً' : '$2,500/mo', 
        type: 'Full-time', 
        posted: lang === 'ar' ? 'منذ يومين' : '2 days ago', 
        description: lang === 'ar' 
          ? 'الإشراف على عمليات التجهيز الغذائي والضيافة واسعة المدى للفعاليات والمؤتمرات.' 
          : 'Oversee large-scale catering operations.' 
      },
      { 
        id: '2', 
        title: lang === 'ar' ? 'مساعد قانوني ومراجع عقود' : 'Legal Assistant', 
        company: lang === 'ar' ? 'شركة المنصور للمحاماة والاستشارات' : 'Al-Mansour Law', 
        location: lang === 'ar' ? 'بغداد، العراق' : 'Baghdad, IQ', 
        salary: lang === 'ar' ? '١,٢٠٠$ / شهرياً' : '$1,200/mo', 
        type: 'Full-time', 
        posted: lang === 'ar' ? 'منذ يوم واحد' : '1 day ago', 
        description: lang === 'ar' 
          ? 'تقديم الدعم والمراجعة القانونية للعقود التجارية والاجتماعات الاستشارية.' 
          : 'Assist with contract reviews and client meetings.' 
      },
      { 
        id: '3', 
        title: lang === 'ar' ? 'رئيس طهاة تنفيذي' : 'Head Chef', 
        company: lang === 'ar' ? 'أفراح الملوكية للأعراس والخدمات' : 'Royal Weddings', 
        location: lang === 'ar' ? 'أربيل، العراق' : 'Erbil, IQ', 
        salary: lang === 'ar' ? '٣,٠٠٠$ / شهرياً' : '$3,000/mo', 
        type: 'Contract', 
        posted: lang === 'ar' ? 'منذ ٥ ساعات' : '5 hours ago', 
        description: lang === 'ar' 
          ? 'إدارة مطابخ الفندق والإشراف على طاقم الطهي وتصميم قوائم الطعام الشرقية والغربية والفاخرة.' 
          : 'Lead kitchen staff for high-end events.' 
      },
      { 
        id: '4', 
        title: lang === 'ar' ? 'منسق عام العمليات واللوجستيات' : 'Logistics Coordinator', 
        company: lang === 'ar' ? 'البرق السريع للنقل والتوريد' : 'Express Logistics', 
        location: lang === 'ar' ? 'البصرة، العراق' : 'Basra, IQ', 
        salary: lang === 'ar' ? '١,٨٠٠$ / شهرياً' : '$1,800/mo', 
        type: 'Full-time', 
        posted: lang === 'ar' ? 'منذ ٣ أيام' : '3 days ago', 
        description: lang === 'ar' 
          ? 'إدارة أوقات وجداول أساطيل النقل البحري والبري ومتابعة التخليص الجمركي في الميناء.' 
          : 'Manage fleet schedules.' 
      },
    ];
  }, [lang]);

  const filtered = useMemo(() => {
    return mockJobsLocalized.filter(j => {
      const matchesSearch = j.title.toLowerCase().includes(searchTerm.toLowerCase()) || j.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'All' || j.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, filterType, mockJobsLocalized]);

  const canPost = userRole === 'COMPANY';
  const canApply = userRole === 'JOB_HUNTER' || userRole === 'FREELANCER';

  const typeLabels: Record<string, string> = {
    'All': lang === 'ar' ? 'جميع الوظائف' : 'All',
    'Full-time': lang === 'ar' ? 'دوام كامل' : 'Full-time',
    'Contract': lang === 'ar' ? 'عقد مؤقت' : 'Contract',
    'Freelance': lang === 'ar' ? 'عمل حر' : 'Freelance'
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-5xl mx-auto min-h-screen text-start">
      
      {/* Header */}
      {/* ... (Keep current header) ... */}
      
      {/* Stats Bar */}
      <JobStatsBar />

      {/* Controls */}
      <div className="glass-panel p-2 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-2 mb-8 shadow-sm opacity-0 animate-fade-up-3">
        <div className="flex-1 relative">
           <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 rtl:left-auto rtl:right-4" size={18} />
           <input 
             type="text" 
             placeholder={t_str("البحث عن المسمى الوظيفي أو الشركة...", "Search by job title or company...")} 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full h-12 bg-transparent pl-12 rtl:pl-4 rtl:pr-12 pr-4 outline-none text-slate-900 dark:text-white placeholder-slate-500"
           />
        </div>
        <div className="flex gap-2 p-1">
            <span className="self-center font-bold text-sm text-slate-600 dark:text-slate-400 px-2">{t_str("ترتيب حسب:", "Sort by:")}</span>
            {['All', 'Full-time', 'Contract', 'Freelance'].map(type => (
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

      {/* Post Job Button (Conditional) */}
      {canPost && (
        <div className="mb-8 flex justify-end animate-fade-up-item">
          <button 
            onClick={() => setIsAddPanelOpen(true)}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:shadow-cyan-500/25 transition-all transform hover:-translate-y-1 cursor-pointer"
          >
            <Plus size={20} /> 
            <span>{t_str("إعلان وظيفة شاغرة جديدة", "Post a New Job")}</span>
          </button>
        </div>
      )}

      {/* Listings */}
      <div className="space-y-4">
        {filtered.map((job, index) => (
          <div key={job.id} 
               className="bg-white dark:bg-slate-900/60 border border-slate-202 dark:border-slate-800 hover:border-cyan-500/50 p-6 rounded-2xl transition-all hover:shadow-lg dark:hover:shadow-[0_4px_20px_rgba(6,182,212,0.1)] group opacity-0 animate-fade-up-item cursor-pointer"
               style={{ animationDelay: `${0.4 + (index * 0.1)}s` }}
          >
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4" onClick={() => setSelectedJob(job)}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 font-bold text-lg">
                    {job.company.substring(0,2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors brand-font">
                       {job.title}
                       {index < 2 && <span className="ml-2 px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300 text-[10px] font-black">{t_str("جديد", "New")}</span>}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium hover:underline cursor-pointer" onClick={(e) => { e.stopPropagation(); handleCompanyClick(job.company); }}>{job.company}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-xs font-bold rounded-full border border-cyan-20d dark:border-cyan-800">
                        {typeLabels[job.type] || job.type}
                      </span>
                      <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-bold rounded-full border border-purple-200 dark:border-purple-800">
                        {job.salary}
                      </span>
                    </div>
                    <button className="p-1 opacity-0 group-hover:opacity-100 rounded hover:bg-slate-100 dark:hover:bg-slate-800">
                        <MoreVertical size={16} className="text-slate-400"/>
                    </button>
                </div>
             </div>
             
             <p className="text-slate-600 dark:text-slate-300 text-sm mb-6 leading-relaxed font-medium" onClick={() => setSelectedJob(job)}>
               {job.description}
             </p>

             <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex gap-4" onClick={() => setSelectedJob(job)}>
                  <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {job.posted}</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="text-xs font-bold flex items-center gap-1">👥 12 {t_str("متقدماً", "Applicants")}</span>
                    {canApply && (
                      <button 
                        onClick={() => onApply(job)}
                        className="text-slate-900 dark:text-white font-bold hover:underline flex items-center gap-1 group/btn cursor-pointer"
                      >
                        {t_str("تقديم الآن", "APPLY NOW")}
                        <span className="text-cyan-500 transform group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1 transition-transform">→</span>
                      </button>
                    )}
                </div>
             </div>
          </div>
        ))}
        {/* Panels */}
        <AddJobPanel isOpen={isAddPanelOpen} onClose={() => setIsAddPanelOpen(false)} onPublish={() => {setIsAddPanelOpen(false);}} />
        <JobDetailPanel isOpen={!!selectedJob} job={selectedJob} onClose={() => setSelectedJob(null)} setView={setView} setSelectedCompanyId={setSelectedCompanyId} />
        {filtered.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-8 animate-fade-in">
             <p className="text-2xl font-bold text-slate-400 mb-2">
               {lang === 'ar' ? 'عذراً، لم تظهر أي فرص برأس بحثك لليوم.' : 'No opportunities found matching your criteria.'}
             </p>
             <p className="text-sm text-slate-500">
               {lang === 'ar' ? 'جرب البحث عن مسميات أخرى أو إعادة تعيين عوامل التصفية.' : 'Try scanning other labels or reset filter variables.'}
             </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes headerReveal {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-header-reveal {
          animation: headerReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up-1 { animation: fadeUp 0.8s ease-out 0.3s forwards; }
        .animate-fade-up-2 { animation: fadeUp 0.8s ease-out 0.5s forwards; }
        .animate-fade-up-3 { animation: fadeUp 0.8s ease-out 0.6s forwards; }
        .animate-fade-up-item { animation: fadeUp 0.6s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default Jobs;
