import React, { useState } from 'react';
import { X, Plus, DollarSign, MapPin } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';

interface AddJobPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onPublish: (job: any) => void;
}

export const AddJobPanel: React.FC<AddJobPanelProps> = ({ isOpen, onClose, onPublish }) => {
  const { lang, t } = useTranslationStore();
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');

  if (!isOpen) return null;

  const t_str = (ar: string, en: string) => lang === 'ar' ? ar : en;

  return (
    <div className="fixed inset-0 z-[100] flex rtl:flex-row-reverse" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-[560px] h-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col pt-16 md:pt-0">
        <button className="absolute top-4 rtl:left-4 ltr:right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" onClick={onClose}>
          <X size={20} className="text-slate-500" />
        </button>

        <div className="flex-1 overflow-y-auto p-8">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-8 border-b border-slate-100 dark:border-slate-800 pb-4">
            {t_str("إعلان وظيفة شاغرة جديدة", "Post a New Job")}
          </h2>
          
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                {t_str("معلومات الوظيفة الأساسية", "Basic Job Info")}
            </h3>
            
            <input type="text" placeholder={t_str("المسمى الوظيفي", "Job Title")} className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent" />
            <input type="text" placeholder={t_str("القسم أو الإدارة", "Department")} className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent" />
            
            <div className="flex gap-4">
                <input type="text" placeholder={t_str("الموقع الجغرافي", "Location")} className="flex-1 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent" />
            </div>

            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 pt-4">
                {t_str("تفاصيل الوظيفة", "Job Details")}
            </h3>
            <textarea placeholder={t_str("الوصف الوظيفي", "Job Description")} className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent h-32"></textarea>
            
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 pt-4">
                {t_str("المهارات المطلوبة", "Required Skills")}
            </h3>
            <div className="flex flex-wrap gap-2 mb-2">
                {skills.map(s => (
                    <span key={s} className="px-3 py-1 bg-cyan-100 text-cyan-800 rounded-full text-xs font-bold">{s}</span>
                ))}
            </div>
            <input 
                type="text" 
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && skillInput) {
                        setSkills([...skills, skillInput]);
                        setSkillInput('');
                    }
                }}
                placeholder={t_str("أضف مهارة واضغط Enter", "Add a skill and press Enter")} 
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent" 
            />
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center gap-4 bg-white dark:bg-slate-900">
          <button className="text-slate-500 font-bold" onClick={onClose}>
            {t_str("إلغاء", "Cancel")}
          </button>
          <button className="px-4 py-2 border border-slate-300 rounded-full font-bold">
            {t_str("حفظ كمسودة", "Save as Draft")}
          </button>
          <button className="px-6 py-2 bg-cyan-600 text-white rounded-full font-bold" onClick={() => onPublish({})}>
            {t_str("نشر الوظيفة الآن", "Publish Job Now")}
          </button>
        </div>
      </div>
    </div>
  );
};
