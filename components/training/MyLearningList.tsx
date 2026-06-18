import React, { useState } from 'react';
import { useTrainingStore } from '../../store/trainingProgressStore';
import { mockCourses } from '../../lib/mock-data/courses';
import EnrolledCourseCard from './EnrolledCourseCard';
import CertificateModal from './CertificateModal';
import { BookOpen } from 'lucide-react';
import { Course } from '../../types/training';
import { useTranslationStore } from '../../store/translationStore';

interface MyLearningListProps {
  onBrowse: () => void;
  onCourseSelect: (id: string) => void;
}

const MyLearningList: React.FC<MyLearningListProps> = ({ onBrowse, onCourseSelect }) => {
  const { enrollments } = useTrainingStore();
  const [selectedCertCourse, setSelectedCertCourse] = useState<Course | null>(null);
  const { t, lang } = useTranslationStore();

  const enrolledCourseIds = Object.keys(enrollments);
  
  const inProgressCourses = enrolledCourseIds
    .map(id => mockCourses.find(c => c.id === id)!)
    .filter(c => c && !enrollments[c.id].completedDate)
    // sort by enrollment date descending
    .sort((a, b) => new Date(enrollments[b.id].enrolledDate).getTime() - new Date(enrollments[a.id].enrolledDate).getTime());

  const completedCourses = enrolledCourseIds
    .map(id => mockCourses.find(c => c.id === id)!)
    .filter(c => c && enrollments[c.id].completedDate)
    // sort by completed date descending
    .sort((a, b) => new Date(enrollments[b.id].completedDate!).getTime() - new Date(enrollments[a.id].completedDate!).getTime());

  if (enrolledCourseIds.length === 0) {
    return (
      <div className="pt-24 pb-20 min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center text-start">
        <div className="max-w-md w-full mx-auto p-8 bg-white dark:bg-slate-900 rounded-3xl text-center border border-slate-200 dark:border-slate-800 shadow-sm">
           <div className="w-20 h-20 rounded-full bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center mx-auto mb-6">
              <BookOpen size={32} className="text-cyan-600 dark:text-cyan-400" />
           </div>
           <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
             {lang === 'ar' ? 'لم تبدأ بأي دورة بعد' : 'No courses in progress'}
           </h2>
           <p className="text-slate-500 mb-8 max-w-sm mx-auto">
             {lang === 'ar' 
               ? 'طوّر من مهاراتك وارفع إمكانيات قبولك الوظيفي في سوق العمل العراقي عبر المباشرة بالكورسات.' 
               : 'Improve your skills and increase your profile viability by enrolling in our expert training programs.'}
           </p>
           <button 
             onClick={onBrowse}
             className="w-full py-4 bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl font-bold transition-colors shadow-lg shadow-cyan-500/20"
           >
             {lang === 'ar' ? 'استكشف المنهاج المتاح' : 'Browse Academy Courses'}
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen text-start">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        <div className="mb-10 block sm:flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 brand-font">{t('academy.my_learning')}</h1>
            <p className="text-slate-500">
              {lang === 'ar' 
                ? 'تابع من حيث توقفت أو قم بمراجعة وتنزيل الشهادات المنجزة.' 
                : 'Pick up where you left off or review your completed certificates.'}
            </p>
          </div>
          <button onClick={onBrowse} className="hidden sm:block mt-4 sm:mt-0 px-6 py-2 border-2 border-slate-200 dark:border-slate-700 rounded-full text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            {lang === 'ar' ? 'تصفح دورات جديدة' : 'Browse New Courses'}
          </button>
        </div>

        <div className="space-y-12">
          {inProgressCourses.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                {lang === 'ar' ? 'قيد الدراسة والتقدم' : 'In Progress'}
                <span className="bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-400 py-1 px-3 rounded-full text-xs font-mono">{inProgressCourses.length}</span>
              </h2>
              <div className="space-y-4">
                {inProgressCourses.map(course => (
                  <EnrolledCourseCard 
                    key={course.id} 
                    course={course} 
                    onClick={onCourseSelect} 
                    onViewCertificate={() => {}} 
                  />
                ))}
              </div>
            </div>
          )}

          {completedCourses.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3 pt-6 border-t border-slate-200 dark:border-slate-800">
                {lang === 'ar' ? 'الشهادات والدورات المكتملة' : 'Completed'}
                <span className="bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 py-1 px-3 rounded-full text-xs font-mono">{completedCourses.length}</span>
              </h2>
              <div className="space-y-4">
                {completedCourses.map(course => (
                  <EnrolledCourseCard 
                    key={course.id} 
                    course={course} 
                    onClick={onCourseSelect} 
                    onViewCertificate={setSelectedCertCourse} 
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedCertCourse && (
        <CertificateModal course={selectedCertCourse} onClose={() => setSelectedCertCourse(null)} />
      )}
    </div>
  );
};

export default MyLearningList;
