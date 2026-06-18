import React, { useState, useMemo } from 'react';
import { Search, Filter, BookOpen } from 'lucide-react';
import { mockCourses } from '../../lib/mock-data/courses';
import CourseCard from './CourseCard';
import { useTranslationStore } from '../../store/translationStore';

interface CourseCatalogProps {
  onCourseSelect: (id: string) => void;
  onNavigateToMyLearning: () => void;
}

const CATEGORIES = ['All', 'Design', 'Tech', 'Legal', 'Marketing', 'Accounting', 'Construction', 'Engineering', 'Education', 'Catering', 'Logistics'];
const PRICES = ['All', 'Free', 'Paid'];
const SORTS = ['Most Popular', 'Newest', 'Shortest'];

const CourseCatalog: React.FC<CourseCatalogProps> = ({ onCourseSelect, onNavigateToMyLearning }) => {
  const { t, localize, lang } = useTranslationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPrice, setSelectedPrice] = useState<string>('All');
  const [selectedSort, setSelectedSort] = useState<string>('Most Popular');

  const filteredCourses = useMemo(() => {
    let result = [...mockCourses];
    
    // Filter Category
    if (selectedCategory !== 'All') {
      result = result.filter(c => c.category === selectedCategory);
    }
    
    // Filter Price
    if (selectedPrice === 'Free') {
      result = result.filter(c => c.price === 0);
    } else if (selectedPrice === 'Paid') {
      result = result.filter(c => c.price > 0);
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => {
        const titleText = typeof c.title === 'string' ? c.title : (c.title[lang] || c.title['en'] || '');
        const descText = typeof c.description === 'string' ? c.description : (c.description[lang] || c.description['en'] || '');
        return (
          titleText.toLowerCase().includes(q) || 
          descText.toLowerCase().includes(q) ||
          c.skillTags.some(t => t.toLowerCase().includes(q))
        );
      });
    }

    // Sort
    switch (selectedSort) {
      case 'Most Popular':
        result.sort((a, b) => b.enrolledCount - a.enrolledCount);
        break;
      case 'Newest':
        result.sort((a, b) => b.id.localeCompare(a.id));
        break;
      case 'Shortest':
        result.sort((a, b) => a.durationMinutes - b.durationMinutes);
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, selectedPrice, selectedSort, lang]);

  return (
    <div className="pt-24 pb-20 min-h-screen text-start">
      {/* Hero Section */}
      <div className="bg-slate-900 border-b border-slate-800 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold brand-font mb-4 text-white">{t('academy.title')}</h1>
                    <p className="text-lg text-slate-300 max-w-2xl">{t('academy.subtitle')}</p>
                </div>
                <div>
                   <button 
                     onClick={onNavigateToMyLearning}
                     className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold flex items-center gap-2 border border-white/20 transition-colors whitespace-nowrap"
                   >
                     <BookOpen size={18} />
                     {t('academy.my_learning')}
                   </button>
                </div>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        
        {/* Filters */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 mb-8 sticky top-20 z-30 shadow-sm">
           <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                 <Search className="absolute left-3 top-1/2 -not-translate-y-1/2 -translate-y-1/2 text-slate-400" size={18} />
                 <input 
                   type="text" 
                   className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 placeholder-slate-400"
                   placeholder={t('academy.search_courses')}
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                 />
              </div>
              <div className="flex flex-wrap md:flex-nowrap items-center gap-3">
                 <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-xl p-1 shrink-0">
                    {PRICES.map(price => (
                      <button 
                        key={price}
                        onClick={() => setSelectedPrice(price)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${selectedPrice === price ? 'bg-white dark:bg-slate-700 text-cyan-600 dark:text-cyan-400 shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                      >
                        {price === 'All' ? t('common.all') : price === 'Free' ? t('common.free') : t('common.paid')}
                      </button>
                    ))}
                 </div>
                 
                 <select 
                   value={selectedCategory}
                   onChange={(e) => setSelectedCategory(e.target.value)}
                   className="py-2.5 px-4 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl border-none focus:ring-2 focus:ring-cyan-500 text-sm font-medium shrink-0"
                 >
                   {CATEGORIES.map(cat => {
                     const catKey = `academy.categories.${cat}`;
                     const localizedCat = t(catKey) !== catKey ? t(catKey) : cat;
                     return (
                       <option key={cat} value={cat}>
                         {cat === 'All' ? t('academy.all_categories') : localizedCat}
                       </option>
                     );
                   })}
                 </select>

                 <select 
                   value={selectedSort}
                   onChange={(e) => setSelectedSort(e.target.value)}
                   className="py-2.5 px-4 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl border-none focus:ring-2 focus:ring-cyan-500 text-sm font-medium shrink-0"
                 >
                   {SORTS.map(sort => {
                     const label = sort === 'Most Popular' ? t('academy.sort_popular') : sort === 'Newest' ? t('academy.sort_newest') : t('academy.sort_shortest');
                     return (
                       <option key={sort} value={sort}>
                         {t('academy.sort_by')}: {label}
                       </option>
                     );
                   })}
                 </select>
              </div>
           </div>
        </div>

        {/* Results */}
        {filteredCourses.length > 0 ? (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map(course => (
                 <CourseCard key={course.id} course={course} onClick={onCourseSelect} />
              ))}
           </div>
        ) : (
           <div className="py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                 <Filter className="text-slate-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{t('academy.no_courses')}</h3>
              <p className="text-slate-500 mb-6 max-w-sm mx-auto">{t('academy.no_courses_desc')}</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedPrice('All'); }}
                className="px-6 py-2 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full font-medium hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
              >
                {t('academy.clear_filters')}
              </button>
           </div>
        )}

      </div>
    </div>
  );
};

export default CourseCatalog;
