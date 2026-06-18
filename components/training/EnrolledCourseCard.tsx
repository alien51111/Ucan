import React from 'react';
import { Course } from '../../types/training';
import { CheckCircle2, PlayCircle, Award } from 'lucide-react';
import { useTrainingStore } from '../../store/trainingProgressStore';
import { useTranslationStore } from '../../store/translationStore';

interface EnrolledCourseCardProps {
  course: Course;
  onClick: (id: string) => void;
  onViewCertificate: (course: Course) => void;
}

const EnrolledCourseCard: React.FC<EnrolledCourseCardProps> = ({ course, onClick, onViewCertificate }) => {
  const { getCourseProgress } = useTrainingStore();
  const { t, localize, lang } = useTranslationStore();
  const progress = getCourseProgress(course.id);

  const localizedTitle = localize(course.title);
  const localizedDescription = localize(course.description);
  
  const catKey = `academy.categories.${course.category}`;
  const localizedCategory = t(catKey) !== catKey ? t(catKey) : course.category;
  
  return (
    <div className="flex flex-col md:flex-row bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 text-start">
      <div className="md:w-64 h-48 md:h-auto shrink-0 relative cursor-pointer" onClick={() => onClick(course.id)}>
        <img 
          src={course.thumbnailUrl} 
          alt={localizedTitle}
          className="w-full h-full object-cover"
        />
        {progress.completed && (
          <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center backdrop-blur-[2px]">
             <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg transform scale-110">
               <CheckCircle2 size={24} className="text-white fill-emerald-500 bg-white rounded-full" />
             </div>
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2 gap-4">
           <div>
             <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">{localizedCategory}</span>
             <h3 
               className="font-bold text-xl text-slate-900 dark:text-white cursor-pointer hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors leading-snug"
               onClick={() => onClick(course.id)}
             >
               {localizedTitle}
             </h3>
           </div>
           
           {progress.completed && (
             <span className="shrink-0 bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-amber-200 dark:border-amber-500/30 font-sans">
               <Award size={14} />
               {t('academy.certified_badge')}
             </span>
           )}
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 line-clamp-2">
          {localizedDescription}
        </p>

        <div className="mt-auto">
          {!progress.completed ? (
            <div>
              <div className="flex justify-between items-end mb-2 text-sm font-medium">
                <span className="text-slate-700 dark:text-slate-300">
                  {lang === 'ar' ? `مكتمل بنسبة ${progress.percent}%` : `${progress.percent}% Complete`}
                </span>
                <span className="text-slate-500 text-xs font-mono">
                  {lang === 'ar' 
                    ? `أنجزت ${progress.completedCount} من أصل ${progress.totalCount} دروس`
                    : `${progress.completedCount} of ${progress.totalCount} lessons`}
                </span>
              </div>
              <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-4 border border-slate-200/50 dark:border-slate-700/50">
                <div 
                  className="h-full bg-cyan-500 rounded-full relative overflow-hidden transition-all duration-1000 ease-out"
                  style={{ width: `${progress.percent}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]"></div>
                </div>
              </div>
              <button 
                onClick={() => onClick(course.id)}
                className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
              >
                <PlayCircle size={18} />
                {t('academy.continue')}
              </button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center gap-4">
               <button 
                 onClick={() => onViewCertificate(course)}
                 className="w-full sm:w-auto px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-full font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
                >
                 <Award size={18} />
                 {t('academy.get_certificate')}
               </button>
               <button 
                  onClick={() => onClick(course.id)}
                  className="text-sm font-medium text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400"
               >
                 {lang === 'ar' ? 'مراجعة المادة التدريبية' : 'Review Course Material'}
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnrolledCourseCard;
