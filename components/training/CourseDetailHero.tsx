import React, { useState, useEffect } from 'react';
import { ArrowLeft, PlayCircle, FileText, HelpCircle, CheckCircle2, ChevronDown, Award, Star, Users, Clock, Loader2, X } from 'lucide-react';
import { Course, Module, Lesson } from '../../types/training';
import { mockCourses } from '../../lib/mock-data/courses';
import { useTrainingStore } from '../../store/trainingProgressStore';
import { useTranslationStore } from '../../store/translationStore';

interface CourseDetailHeroProps {
  courseId: string | null;
  onBack: () => void;
  onNavigateToMyLearning: () => void;
}

const CourseDetailHero: React.FC<CourseDetailHeroProps> = ({ courseId, onBack, onNavigateToMyLearning }) => {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const { t, localize, lang } = useTranslationStore();
  
  const course = mockCourses.find(c => c.id === courseId);
  const { enrollments, enrollInCourse, markLessonComplete, getCourseProgress } = useTrainingStore();
  
  if (!course) {
    return (
      <div className="pt-24 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin mx-auto mb-4 text-cyan-500" size={32} />
          <p className="text-slate-500">{lang === 'ar' ? 'جاري تحميل الدورة...' : 'Loading course...'}</p>
        </div>
      </div>
    );
  }

  const isEnrolled = !!enrollments[course.id];
  const progress = getCourseProgress(course.id);
  const isCompleted = progress.completed;
  
  const handleEnroll = () => {
    if (!isEnrolled) {
      enrollInCourse(course.id);
    }
  };

  const handleLessonClick = (lesson: Lesson, isLocked: boolean) => {
    if (isLocked) return;
    setActiveLesson(lesson);
    // Smooth scroll to lesson view
    setTimeout(() => {
        document.getElementById('lesson-viewer')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleMarkComplete = (lessonId: string) => {
    markLessonComplete(course.id, lessonId);
    setActiveLesson(null);
  };

  const formatDuration = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    return `${hours > 0 ? `${hours}${t('common.hours')} ` : ''}${m}${t('common.mins')}`;
  };

  const localizedTitle = localize(course.title);
  const localizedDescription = localize(course.description);
  const localizedInstructorName = localize(course.instructor.name);
  const localizedInstructorTitle = localize(course.instructor.title);

  const catKey = `academy.categories.${course.category}`;
  const localizedCategory = t(catKey) !== catKey ? t(catKey) : course.category;

  const totalLessonsCount = course.curriculum.reduce((acc, mod) => acc + mod.lessons.length, 0);

  return (
    <div className="pb-24 lg:pb-0 text-start">
      
      {/* Hero Section */}
      <div className="bg-slate-900 border-b border-slate-800 text-white relative mt-16">
         <div className="absolute inset-0 z-0">
            <img src={course.thumbnailUrl} alt="Cover" className="w-full h-full object-cover opacity-20 filter grayscale" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/90 to-slate-900/40"></div>
         </div>
         
         <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 relative z-10">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 font-medium">
               <ArrowLeft size={18} className="rtl:rotate-180" />
               {t('academy.back_to_catalog')}
            </button>

            <div className="max-w-3xl">
               <span className="inline-block bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                 {localizedCategory}
               </span>
               <h1 className="text-3xl md:text-5xl font-bold mb-6 brand-font leading-tight text-white">{localizedTitle}</h1>
               <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                 {localizedDescription}
               </p>
               
               <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 font-medium pb-8 border-b border-slate-800 mb-8">
                  <div className="flex items-center gap-2">
                     <Star size={16} className="text-amber-500 fill-amber-500" />
                     <span className="text-white">{course.rating.toFixed(1)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <Users size={16} />
                     <span>{course.enrolledCount.toLocaleString()} {t('academy.enrolled_learners')}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono">
                     <Clock size={16} />
                     <span>{formatDuration(course.durationMinutes)}</span>
                  </div>
               </div>

               {/* Instructor Profile Row */}
               <div className="flex items-center gap-4">
                  {course.instructor.avatarUrl ? (
                     <img src={course.instructor.avatarUrl} alt={localizedInstructorName} className="w-12 h-12 rounded-full border-2 border-slate-700 object-cover" />
                  ) : (
                     <div className="w-12 h-12 rounded-full border-2 border-slate-700 bg-slate-800 flex items-center justify-center font-bold text-lg">
                       {localizedInstructorName.charAt(0)}
                     </div>
                  )}
                  <div>
                     <div className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-0.5">{t('academy.instructor_title')}</div>
                     <div className="text-white font-bold">{localizedInstructorName}</div>
                     <div className="text-sm text-slate-500">{localizedInstructorTitle}</div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col lg:flex-row gap-12 relative">
         
         <div className="flex-1 min-w-0">
            {/* Skills Array */}
            <div className="mb-12">
               <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 brand-font">{t('academy.skills_will_learn')}</h2>
               <div className="flex flex-wrap gap-2">
                 {course.skillTags.map(tag => (
                    <span key={tag} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm font-medium border border-slate-200 dark:border-slate-700">
                      {tag}
                    </span>
                 ))}
               </div>
            </div>

            {/* Curriculum */}
            <div className="mb-12">
               <div className="flex items-end justify-between mb-8">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white brand-font">{t('academy.curriculum')}</h2>
                  <div className="text-sm text-slate-500 font-medium">
                     {t('academy.modules_count', { count: course.curriculum.length })} • {t('academy.lessons_count', { count: totalLessonsCount })}
                  </div>
               </div>
               
               {isEnrolled && (
                  <div className="bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-100 dark:border-cyan-800/50 rounded-xl p-4 mb-8 flex items-center gap-4">
                     <div className="flex-1 text-start">
                        <div className="flex justify-between items-end mb-2 text-sm font-bold">
                           <span className="text-cyan-800 dark:text-cyan-400">{t('academy.progress')}</span>
                           <span className="text-cyan-600 dark:text-cyan-500 font-mono">{progress.percent}%</span>
                        </div>
                        <div className="h-2 w-full bg-cyan-100 dark:bg-slate-800 rounded-full overflow-hidden">
                           <div className="h-full bg-cyan-500 transition-all duration-1000 ease-out" style={{ width: `${progress.percent}%` }}></div>
                        </div>
                     </div>
                     {isCompleted && (
                        <div className="shrink-0 w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center transform scale-110 shadow-lg">
                           <CheckCircle2 size={24} className="text-white fill-emerald-500 bg-white rounded-full" />
                        </div>
                     )}
                  </div>
               )}

               <div className="space-y-4">
                 {course.curriculum.map((module, mIdx) => (
                    <CurriculumAccordion 
                      key={module.id} 
                      module={module} 
                      index={mIdx + 1}
                      isEnrolled={isEnrolled}
                      completedLessonIds={isEnrolled ? enrollments[course.id].completedLessonIds : []}
                      onLessonClick={(lesson) => handleLessonClick(lesson, !isEnrolled)}
                    />
                 ))}
               </div>
            </div>

            {/* Active Lesson Stub */}
            {activeLesson && (
               <div id="lesson-viewer" className="mb-12 border-2 border-cyan-500 bg-cyan-50/50 dark:bg-slate-900 rounded-2xl p-6 md:p-10 shadow-xl overflow-hidden relative">
                  <div className="flex items-center justify-between mb-6 pb-6 border-b border-cyan-100 dark:border-slate-800">
                     <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                        {activeLesson.type === 'video' && <PlayCircle className="text-cyan-500" />}
                        {activeLesson.type === 'reading' && <FileText className="text-cyan-500" />}
                        {activeLesson.type === 'quiz' && <HelpCircle className="text-cyan-500" />}
                        {localize(activeLesson.title)}
                     </h3>
                     <button onClick={() => setActiveLesson(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                        <X size={24} />
                     </button>
                  </div>
                  
                  <div className="aspect-video bg-black rounded-xl mb-8 flex flex-col items-center justify-center text-slate-500 relative overflow-hidden group">
                     {activeLesson.type === 'video' ? (
                       <>
                         <img src={course.thumbnailUrl} alt="Video Stub" className="absolute inset-0 w-full h-full object-cover opacity-30" />
                         <PlayCircle size={64} className="text-white opacity-80 group-hover:scale-110 transition-transform cursor-pointer relative z-10" />
                       </>
                     ) : activeLesson.type === 'quiz' ? (
                        <>
                           <HelpCircle size={48} className="mb-4 text-slate-600 animate-pulse" />
                           <p className="text-slate-300 font-medium">{lang === 'ar' ? 'سؤال تفاعلي وتحقق من الفهم' : 'Interactive Knowledge Check Quiz'}</p>
                        </>
                     ) : (
                        <>
                           <FileText size={48} className="mb-4 text-slate-600 animate-pulse" />
                           <p className="text-slate-300 font-medium">{lang === 'ar' ? 'محتوى ومراجع مقروءة معتمدة' : 'Verified Reading Reference Material'}</p>
                        </>
                     )}
                  </div>
                  
                  <div className="flex justify-end">
                     <button 
                       onClick={() => handleMarkComplete(activeLesson.id)}
                       disabled={enrollments[course.id].completedLessonIds.includes(activeLesson.id)}
                       className={`px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 ${
                         enrollments[course.id].completedLessonIds.includes(activeLesson.id)
                         ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 cursor-not-allowed'
                         : 'bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/20'
                       }`}
                     >
                        <CheckCircle2 size={18} />
                        {enrollments[course.id].completedLessonIds.includes(activeLesson.id) ? t('academy.completed') : t('academy.mark_complete')}
                     </button>
                  </div>
               </div>
            )}
         </div>

         {/* Sticky Sidebar */}
         <div className="lg:w-80 shrink-0">
            <div className="sticky top-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl hidden lg:block text-start">
               {isCompleted ? (
                   <div className="text-center py-6">
                      <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-4 border border-amber-200 dark:border-amber-700/50 font-sans">
                         <Award size={36} className="text-amber-500" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{t('academy.congrats')}</h3>
                      <p className="text-sm text-slate-500 mb-6">{t('academy.congrats_desc')}</p>
                      
                      <button 
                        onClick={onNavigateToMyLearning}
                        className="w-full py-4 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-all shadow-lg shadow-amber-500/20 flex justify-center items-center gap-2"
                      >
                         <Award size={18} />
                         {t('academy.get_certificate')}
                      </button>
                   </div>
               ) : (
                   <div>
                       <div className="text-center mb-8 border-b border-slate-100 dark:border-slate-800 pb-8">
                          <span className={`text-4xl font-bold brand-font ${course.price === 0 ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                            {course.price === 0 ? t('academy.free_badge') : `$${course.price}`}
                          </span>
                       </div>
                       
                       <button 
                         onClick={handleEnroll}
                         className={`w-full py-4 rounded-xl font-bold transition-all flex justify-center items-center gap-2 text-lg ${
                           isEnrolled 
                             ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-default' 
                             : 'bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/20 hover:scale-[1.02]'
                         }`}
                       >
                         {isEnrolled ? (
                           <>
                              <PlayCircle size={20} />
                              {t('academy.continue')}
                           </>
                         ) : t('academy.enroll_now')}
                       </button>

                       <p className="text-center text-xs text-slate-400 mt-4">
                         {isEnrolled ? t('academy.pick_up_lesson') : t('academy.lifetime_access_instantly')}
                       </p>
                   </div>
               )}
               
               <div className="mt-8 space-y-4 text-sm font-medium text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-6">
                 <div className="flex items-center gap-3">
                   <Clock className="text-slate-400 shrink-0" size={16} />
                   <span>{t('academy.video_hours', { hours: formatDuration(course.durationMinutes) })}</span>
                 </div>
                 <div className="flex items-center gap-3">
                   <Award className="text-slate-400 shrink-0" size={16} />
                   <span>{t('academy.certified_desc')}</span>
                 </div>
                 <div className="flex items-center gap-3">
                   <Users className="text-slate-400 shrink-0" size={16} />
                   <span>{t('academy.lifetime_access')}</span>
                 </div>
               </div>
            </div>
         </div>
      </div>

      {/* Sticky Bottom Bar for Mobile */}
      <div className="lg:hidden fixed bottom-16 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-4 z-40 flex items-center justify-between shadow-[0_-10px_20px_rgba(0,0,0,0.05)] pb-[calc(1rem+env(safe-area-inset-bottom))]">
        {!isCompleted && (
          <div className="text-xl font-bold brand-font mr-4 rtl:mr-0 rtl:ml-4">
            {course.price === 0 ? t('academy.free_badge') : `$${course.price}`}
          </div>
        )}
        <button 
            onClick={isCompleted ? onNavigateToMyLearning : handleEnroll}
            className={`flex-1 py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
              isCompleted 
                ? 'bg-amber-500 text-white' 
                : isEnrolled 
                   ? 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300' 
                   : 'bg-cyan-500 text-white'
            }`}
        >
            {isCompleted ? (
              <><Award size={18} /> {t('academy.get_certificate')}</>
            ) : isEnrolled ? (
              <><PlayCircle size={18} /> {t('academy.continue')}</>
            ) : (
              t('academy.enroll_now')
            )}
        </button>
      </div>

    </div>
  );
};

const CurriculumAccordion: React.FC<{ module: Module, index: number, isEnrolled: boolean, completedLessonIds: string[], onLessonClick: (lesson: Lesson) => void }> = ({ module, index, isEnrolled, completedLessonIds, onLessonClick }) => {
  const [isOpen, setIsOpen] = useState(index === 1 || isEnrolled);
  const { t, localize, lang } = useTranslationStore();
  
  const formatDuration = (mins: number) => {
    return `${mins}${t('common.mins')}`;
  };

  const getLessonIcon = (type: string, isCompleted: boolean) => {
    if (isCompleted) return <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />;
    switch(type) {
      case 'video': return <PlayCircle size={16} className="text-slate-400 shrink-0" />;
      case 'reading': return <FileText size={16} className="text-slate-400 shrink-0" />;
      case 'quiz': return <HelpCircle size={16} className="text-slate-400 shrink-0" />;
      default: return <PlayCircle size={16} className="text-slate-400 shrink-0" />;
    }
  };

  const localizedModuleTitle = localize(module.title);

  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 transition-colors text-start">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors rtl:text-right"
      >
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-slate-400 w-16 uppercase tracking-wider">{lang === 'ar' ? 'وحدة' : 'Mod'} {index}</span>
          <span className="font-bold text-lg text-slate-900 dark:text-white">{localizedModuleTitle}</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-500 hidden sm:block">{t('academy.lessons_count', { count: module.lessons.length })}</span>
          <ChevronDown size={20} className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>
      
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[1000px] border-t border-slate-200 dark:border-slate-800' : 'max-h-0'}`}>
         <div className="divide-y divide-slate-100 dark:divide-slate-800/50 p-2">
            {module.lessons.map((lesson, idx) => {
              const isCompleted = completedLessonIds.includes(lesson.id);
              const isLocked = !isEnrolled;
              const localizedLessonTitle = localize(lesson.title);
              
              return (
                <div 
                  key={lesson.id} 
                  onClick={() => onLessonClick(lesson)}
                  className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                    isLocked ? 'cursor-not-allowed opacity-60 bg-slate-50 dark:bg-slate-900/50' : 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3 md:gap-4 pr-4 rtl:pr-0 rtl:pl-4">
                     {getLessonIcon(lesson.type, isCompleted)}
                     <span className={`text-sm md:text-base font-medium ${isCompleted ? 'text-slate-600 dark:text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'}`}>
                       {idx + 1}. {localizedLessonTitle}
                     </span>
                  </div>
                  <div className="flex justify-end gap-2 text-xs md:text-sm text-slate-500 font-medium shrink-0 font-mono">
                     <span>{formatDuration(lesson.durationMinutes)}</span>
                  </div>
                </div>
              );
            })}
         </div>
      </div>
    </div>
  );
};

export default CourseDetailHero;
