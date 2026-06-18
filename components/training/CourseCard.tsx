import React from 'react';
import { Course } from '../../types/training';
import { Clock, BookOpen, Star, Users } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';

interface CourseCardProps {
  course: Course;
  onClick: (id: string) => void;
}

const getCategoryColor = (category: string) => {
  const map: Record<string, string> = {
    'Design': 'bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300',
    'Tech': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300',
    'Legal': 'bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300',
    'Marketing': 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300',
    'Accounting': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    'Construction': 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300',
    'Engineering': 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
    'Education': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-300',
    'Catering': 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
    'Logistics': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300',
  };
  return map[category] || 'bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300';
};

const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
  const { t, localize, lang } = useTranslationStore();

  const formatDuration = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    return `${hours > 0 ? `${hours}${t('common.hours')} ` : ''}${m}${t('common.mins')}`;
  };

  const lessonCount = course.curriculum.reduce((acc, mod) => acc + mod.lessons.length, 0);

  const localizedTitle = localize(course.title);
  const localizedInstructorName = localize(course.instructor.name);
  
  // Localize category code
  const catKey = `academy.categories.${course.category}`;
  const localizedCategory = t(catKey) !== catKey ? t(catKey) : course.category;

  return (
    <div 
      onClick={() => onClick(course.id)}
      className="group cursor-pointer rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl hover:shadow-cyan-500/10 hover:border-cyan-500/30 transition-all duration-300 flex flex-col h-full text-start"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={course.thumbnailUrl} 
          alt={localizedTitle}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${getCategoryColor(course.category)} shadow-sm`}>
            {localizedCategory}
          </span>
        </div>
        <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm ${course.price === 0 ? 'bg-emerald-500 text-white' : 'bg-cyan-500 text-white'}`}>
            {course.price === 0 ? t('academy.free_badge') : `$${course.price}`}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
          {localizedTitle}
        </h3>
        
        <div className="flex items-center gap-2 mb-4 mt-auto text-sm text-slate-600 dark:text-slate-400">
          {course.instructor.avatarUrl ? (
            <img src={course.instructor.avatarUrl} alt={localizedInstructorName} className="w-6 h-6 rounded-full object-cover" />
          ) : (
            <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
              <span className="text-[10px] font-bold">{localizedInstructorName.charAt(0)}</span>
            </div>
          )}
          <span className="truncate">{localizedInstructorName}</span>
        </div>
        
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-amber-500 font-medium">
              <Star size={12} className="fill-amber-500" />
              {course.rating.toFixed(1)}
            </span>
            <span className="flex items-center gap-1">
              <Users size={12} />
              {course.enrolledCount.toLocaleString()} {t('common.enrolled')}
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono">
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {formatDuration(course.durationMinutes)}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen size={12} />
              {lessonCount} {t('common.lessons')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
