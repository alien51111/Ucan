import React, { useState } from 'react';
import { X, Download, FileText, CheckCircle2 } from 'lucide-react';
import { Course } from '../../types/training';
import { useTrainingStore } from '../../store/trainingProgressStore';
import { useProfileDraftStore } from '../../store/profileDraftStore';
import { useTranslationStore } from '../../store/translationStore';

interface CertificateModalProps {
  course: Course;
  onClose: () => void;
}

const CertificateModal: React.FC<CertificateModalProps> = ({ course, onClose }) => {
  const [added, setAdded] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const { enrollments } = useTrainingStore();
  const { t, localize, lang } = useTranslationStore();
  const enrollment = enrollments[course.id];

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => {
        setDownloaded(false);
    }, 3000);
  };

  const handleAddToCV = () => {
    const titleText = typeof course.title === 'string' ? course.title : (course.title[lang] || course.title['en'] || '');
    useProfileDraftStore.getState().addCertification({
      name: titleText,
      issuer: "UCAN Academy",
      year: new Date().getFullYear(),
      verifiedViaAcademy: true
    });
    setAdded(true);
    setTimeout(() => {
        setAdded(false);
    }, 3000);
  };

  if (!enrollment?.completedDate) return null;

  const dateStr = new Date(enrollment.completedDate).toLocaleDateString(lang === 'ar' ? 'ar-IQ' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const localizedTitle = localize(course.title);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 text-start">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl relative z-10 flex flex-col md:flex-row overflow-hidden border border-slate-200 dark:border-slate-800 animate-slide-up ">
         
         <button onClick={onClose} className="absolute top-4 right-4 rtl:right-auto rtl:left-4 z-20 p-2 bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 rounded-full text-slate-800 dark:text-white transition-colors">
            <X size={20} />
         </button>

         {/* Certificate Visual Part */}
         <div className="flex-1 bg-amber-50 dark:bg-amber-900/20 p-10 flex flex-col items-center justify-center text-center relative overflow-hidden border-r dark:border-r-0 border-slate-200 dark:border-slate-800">
            {/* Background patterns */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#d97706 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            <div className="relative z-10 w-40 h-40 rounded-full border-4 border-amber-400 bg-white dark:bg-slate-900 flex items-center justify-center shadow-2xl mb-8 flex-col">
               <div className="absolute inset-1 border border-amber-200 rounded-full"></div>
               <AwardIcon />
               <span className="text-[10px] font-bold text-slate-400 brand-font mt-2 uppercase tracking-widest">{lang === 'ar' ? 'سجل يوكان' : 'UCAN'}</span>
            </div>

            <h4 className="text-amber-800 dark:text-amber-400 font-bold uppercase tracking-[0.2em] text-sm mb-4">
              {lang === 'ar' ? 'شهادة إنجاز معتمدة' : 'Certificate of Completion'}
            </h4>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 leading-tight">{localizedTitle}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 max-w-[250px]">
              {lang === 'ar' ? (
                <>ممنوحة بكل فخر لـ <strong className="text-slate-900 dark:text-white">Sample Learner</strong></>
              ) : (
                <>Successfully completed by <strong className="text-slate-900 dark:text-white">Sample Learner</strong></>
              )}
            </p>
            <p className="text-xs text-slate-500 font-mono tracking-wider">{dateStr}</p>
         </div>

         {/* Actions Part */}
         <div className="w-full md:w-64 p-8 flex flex-col justify-center gap-4 bg-white dark:bg-slate-900">
            <button 
              onClick={handleDownload}
              disabled={downloaded}
              className={`w-full py-3 px-4 rounded-xl border-2 font-bold transition-colors flex items-center justify-center gap-2
                ${downloaded 
                  ? 'border-emerald-500 text-emerald-500 dark:border-emerald-400 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              {downloaded ? (
                <>
                  <CheckCircle2 size={18} />
                  {lang === 'ar' ? 'تم التنزيل بنجاح' : 'Downloaded!'}
                </>
              ) : (
                <>
                  <Download size={18} />
                  {lang === 'ar' ? 'تحميل كـ PDF' : 'Download PDF'}
                </>
              )}
            </button>
            <button 
              onClick={handleAddToCV}
              disabled={added}
              className={`w-full py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2
                ${added 
                   ? 'bg-emerald-500 text-white cursor-default' 
                   : 'bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/20'}`}
            >
              {added ? (
                <>
                  <CheckCircle2 size={18} />
                  {lang === 'ar' ? 'تمت الإضافة للسيرة' : 'Added to CV'}
                </>
              ) : (
                <>
                  <FileText size={18} />
                  {lang === 'ar' ? 'إضافة إلى سيرتي الذاتية' : 'Add to My CV'}
                </>
              )}
            </button>
            <p className="text-xs text-slate-500 text-center mt-4">
              {lang === 'ar' 
                ? 'إضافة الشهادة إلى السيرة يبرز مهاراتك المحترفة أمام كبار الشركات والمدراء ويزيد قبولك.'
                : 'Adding to CV features this certificate on your public profile and boosts your matching score.'}
            </p>
         </div>
      </div>
    </div>
  );
};

const AwardIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500">
        <circle cx="12" cy="8" r="6"></circle>
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
    </svg>
)

export default CertificateModal;
