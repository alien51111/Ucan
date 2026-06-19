import React from 'react';

interface PublishConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (d: { jobs: boolean; freelance: boolean }) => void;
  cvLanguage: 'ar' | 'en';
}

export const PublishConfirmModal: React.FC<PublishConfirmModalProps> = ({ 
  isOpen, onClose, onConfirm, cvLanguage 
}) => {
  const [jobs, setJobs] = React.useState(true);
  const [freelance, setFreelance] = React.useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-950 p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 w-full max-w-lg mx-4 shadow-2xl">
        <h3 className="text-xl font-extrabold text-slate-800 dark:text-white mb-2">
          {cvLanguage === 'ar' ? 'نشر ملفك الشخصي' : 'Publish Your Profile'}
        </h3>
        <p className="text-sm text-slate-500 mb-6">
          {cvLanguage === 'ar' ? 'سيظهر ملفك الشخصي في الأماكن التالية:' : 'Your profile will appear in the following places:'}
        </p>

        <div className="space-y-4 mb-6">
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900">
            <input type="checkbox" checked={jobs} onChange={() => setJobs(!jobs)} className="w-5 h-5 text-cyan-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {cvLanguage === 'ar' ? 'الوظائف — مرئي للشركات التي تبحث عن موظفين' : 'Jobs — Visible to companies hiring talent'}
            </span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900">
            <input type="checkbox" checked={freelance} onChange={() => setFreelance(!freelance)} className="w-5 h-5 text-cyan-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {cvLanguage === 'ar' ? 'سوق المشاريع الحرة — مرئي للعملاء الباحثين عن مستقلين' : 'Freelance Marketplace — Visible to clients hiring freelancers'}
            </span>
          </label>
          <div className="p-3 bg-cyan-50 dark:bg-cyan-950/30 rounded-xl text-xs text-cyan-700 dark:text-cyan-300">
            ✅ {cvLanguage === 'ar' ? 'تحسين الظهور في نتائج البحث الذكي (Smart Match)' : 'Boost visibility in Smart Match search results'}
          </div>
        </div>

        <div className="text-sm text-slate-600 dark:text-slate-400 mb-6 flex items-center gap-2">
          {cvLanguage === 'ar' ? 'لغة السيرة الذاتية: عربي 🇮🇶' : 'CV Language: English 🇬🇧'}
        </div>

        <div className="flex gap-4">
          <button onClick={onClose} className="flex-1 px-4 py-3 text-sm font-bold bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 rounded-xl hover:bg-slate-200">
            {cvLanguage === 'ar' ? 'مراجعة مرة أخرى' : 'Review Again'}
          </button>
          <button onClick={() => onConfirm({ jobs, freelance })} className="flex-1 px-4 py-3 text-sm font-bold bg-cyan-500 text-white rounded-xl hover:bg-cyan-600">
            {cvLanguage === 'ar' ? 'نشر الآن' : 'Publish Now'}
          </button>
        </div>
      </div>
    </div>
  );
};
