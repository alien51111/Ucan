import React, { useState, useMemo } from 'react';
import { Search, MapPin, Clock, Briefcase, Plus } from 'lucide-react';
import { JobListing, UserRole, ViewState } from '../types';
import { useHRStore } from '../store/hrStore';
import { useTranslationStore } from '../store/translationStore';

interface JobsProps {
  onApply: (job: JobListing) => void;
  userRole: UserRole;
  setView?: (view: ViewState) => void;
}

const Jobs: React.FC<JobsProps> = ({ onApply, userRole, setView }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const { lang } = useTranslationStore();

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

  const canPost = userRole === 'COMPANY' || userRole === 'BUSINESS_OWNER';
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
      <div className="relative w-full h-64 md:h-80 rounded-3xl overflow-hidden mb-10 shadow-2xl animate-header-reveal group border border-slate-200 dark:border-slate-800">
        <img 
          src="https://media.pixverse.ai/pixverse%2Ft2i%2Fori%2F0165df5a-b05a-445e-821c-913d1e3e4fdb.jpg" 
          alt="Career Opportunities" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/50 transition-opacity duration-500 group-hover:bg-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-4 brand-font text-white drop-shadow-xl tracking-tight opacity-0 animate-fade-up-1">
            {canPost ? (
              lang === 'ar' ? <>استقطاب <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">الكفاءات والمواهب</span></> : <>TALENT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">ACQUISITION</span></>
            ) : (
              lang === 'ar' ? <>الفرص <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">والمهن الواعدة</span></> : <>CAREER <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">OPPORTUNITIES</span></>
            )}
          </h2>
          <p className="text-slate-200 text-lg md:text-xl font-medium max-w-2xl drop-shadow-md opacity-0 animate-fade-up-2">
            {canPost 
              ? (lang === 'ar' ? "ابحث عن نخبة الكفاءات والخريجين المتميزين لتسريع أعمال منشأتكم الكبرى." : "Find the best professionals in Iraq to build your vision.")
              : (lang === 'ar' ? "استكشف وبادر بالتقديم على أفضل الفرص الوظيفية في القطاع الخاص العراقي المتنامي بنشاط." : "Find your next role in Iraq's growing private sector.")
            }
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="glass-panel p-2 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-2 mb-8 shadow-sm opacity-0 animate-fade-up-3">
        <div className="flex-1 relative">
           <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 rtl:left-auto rtl:right-4" size={18} />
           <input 
             type="text" 
             placeholder={lang === 'ar' ? "البحث عن المسمى الوظيفي أو الشركة..." : "Search job title or company..."} 
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full h-12 bg-transparent pl-12 rtl:pl-4 rtl:pr-12 pr-4 outline-none text-slate-900 dark:text-white placeholder-slate-500"
           />
        </div>
        <div className="flex gap-2 overflow-x-auto md:overflow-visible p-1 md:p-0">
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
          <button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:shadow-cyan-500/25 transition-all transform hover:-translate-y-1 cursor-pointer">
            <Plus size={20} /> 
            <span>{lang === 'ar' ? 'إعلان وظيفة شاغرة جديدة' : 'POST NEW POSITION'}</span>
          </button>
        </div>
      )}

      {/* Listings */}
      <div className="space-y-4">
        {filtered.map((job, index) => (
          <div key={job.id} 
               className="bg-white dark:bg-slate-900/60 border border-slate-202 dark:border-slate-800 hover:border-cyan-500/50 p-6 rounded-2xl transition-all hover:shadow-lg dark:hover:shadow-[0_4px_20px_rgba(6,182,212,0.1)] group opacity-0 animate-fade-up-item"
               style={{ animationDelay: `${0.4 + (index * 0.1)}s` }}
          >
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 font-bold text-lg">
                    {job.company.substring(0,2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors brand-font">{job.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{job.company}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-xs font-bold rounded-full border border-cyan-20d dark:border-cyan-800">
                    {typeLabels[job.type] || job.type}
                  </span>
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs font-bold rounded-full border border-purple-200 dark:border-purple-800">
                    {job.salary}
                  </span>
                </div>
             </div>
             
             <p className="text-slate-600 dark:text-slate-300 text-sm mb-6 leading-relaxed font-medium">
               {job.description}
             </p>

             <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex gap-4">
                  <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {job.posted}</span>
                </div>
                {canApply && (
                  <button 
                    onClick={() => onApply(job)}
                    className="text-slate-900 dark:text-white font-bold hover:underline flex items-center gap-1 group/btn cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'التقديم الآن' : 'APPLY NOW'}</span>
                    <span className="text-cyan-500 transform group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1 transition-transform">→</span>
                  </button>
                )}
                {canPost && (
                  <button 
                    onClick={() => {
                      if (setView) {
                        useHRStore.getState().setPreselectedJobId(job.id);
                        setView(ViewState.HR_SYSTEM);
                      }
                    }}
                    className="text-slate-500 hover:text-cyan-600 font-bold text-sm cursor-pointer"
                  >
                    {lang === 'ar' ? 'عرض المتقدمين للوظيفة' : 'VIEW APPLICANTS'}
                  </button>
                )}
             </div>
          </div>
        ))}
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
