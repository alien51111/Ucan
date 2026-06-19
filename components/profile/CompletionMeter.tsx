import React from 'react';
import { UserProfile } from '../../types/profile';
import { Sparkles, CheckCircle, AlertCircle } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';

interface CompletionMeterProps {
  profile: UserProfile;
  className?: string;
  compact?: boolean;
}

export const CompletionMeter: React.FC<CompletionMeterProps> = ({ 
  profile, 
  className = '', 
  compact = false 
}) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const score = profile.completionScore;

  // Let's figure out specific helpful nudge text based on incomplete items:
  const getNudgeText = (): { text: string; action: string } => {
    if (!profile.fullName.trim() || !profile.headline.trim()) {
      return { 
        text: t('قم بإعداد اسمك وعنوانك المهني للمطالبة بهويتك.', 'Set up your name and professional headline to claim your identity.'), 
        action: t('بيانات أساسية فارغة (+20%)', 'Basic Info is empty (+20%)') 
      };
    }
    if (profile.summary.trim().length < 100) {
      return { 
        text: t(`اكتب ${Math.max(10, 100 - profile.summary.trim().length)} حرفاً إضافيًا في ملخصك المهني لجذب جهات التوظيف.`, `Write ${Math.max(10, 100 - profile.summary.trim().length)} more characters in your professional summary to engage recruiters.`), 
        action: t('اكتب ملخصاً (+10%)', 'Write Summary (+10%)') 
      };
    }
    if (profile.experience.length === 0) {
      return { 
        text: t('تعطي جهات التوظيف الأولوية لنتائج البحث التي تحتوي على خبرة. أضف دورك الحالي أو السابق.', 'Recruiters prioritize search results with experience. Add your current or past role.'), 
        action: t('أضف خبرة عمل (+20%)', 'Add Work Experience (+20%)') 
      };
    }
    if (profile.skills.length < 5) {
      const remaining = 5 - profile.skills.length;
      return { 
        text: t(`أضف ${remaining} مهارة ${remaining > 1 ? 'إضافية' : ''} لفتح معايير المطابقة بالذكاء الاصطناعي.`, `Add ${remaining} more skill${remaining > 1 ? 's' : ''} to unlock AI matchmaking criteria.`), 
        action: t('اختر مهارات (+20%)', 'Select Skills (+20%)') 
      };
    }
    if (profile.education.length === 0) {
      return { 
        text: t('أضف شهادتك الجامعية أو خلفيتك الأكاديمية.', 'Add your university degree or diplomatic academic background.'), 
        action: t('أضف تعليم (+10%)', 'Add Education (+10%)') 
      };
    }
    const hasCert = profile.certifications.length >= 1;
    const hasLangBeyondDefault = profile.languages.some(
      (l) => l.name.toLowerCase() !== 'arabic' || l.proficiency !== 'native'
    ) || profile.languages.length > 1;
    if (!hasCert && !hasLangBeyondDefault) {
      return { 
        text: t('تحقق من خبرتك في السوق العراقي أو أضف إجادة اللغة الإنجليزية/الكردية.', 'Verify your Iraqi market expertise or add English/Kurdish proficiency details.'), 
        action: t('أضف شهادة أو لغة (+10%)', 'Add Certificate or Language (+10%)') 
      };
    }
    if (profile.portfolioLinks.length === 0 && !profile.portfolioFileName) {
      return { 
        text: t('أرفق ملف أعمال (PDF) أو أضف روابط أعمال خارجية.', 'Attach a portfolio PDF or insert external work links.'), 
        action: t('أضف تفاصيل الأعمال (+10%)', 'Add Portfolio Details (+10%)') 
      };
    }
    return { 
      text: t('ملفك الشخصي يبدو بحالة ممتازة! أنت جاهز للتميز في سوق العمل العراقي.', 'Your profile looks pristine! You are ready to stand out in Iraq\'s primary labor-market.'), 
      action: t('الملف مكتمل 100%', 'Profile 100% Complete') 
    };
  };

  const nudge = getNudgeText();

  // Color mappings based on score
  const getProgressColor = () => {
    if (score < 40) return 'text-orange-500';
    if (score < 70) return 'text-purple-500';
    return 'text-cyan-400';
  };

  const getProgressGlow = () => {
    if (score < 40) return 'shadow-orange-500/20';
    if (score < 70) return 'shadow-purple-500/20';
    return 'shadow-cyan-500/20';
  };

  if (compact) {
    return (
      <div className={`flex items-center gap-3 bg-slate-900/40 p-3 rounded-xl border border-slate-800 ${className}`}>
        <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
          <svg className="w-12 h-12 transform -rotate-90">
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth="4"
              fill="transparent"
            />
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="url(#tealGradient)"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 20}
              strokeDashoffset={2 * Math.PI * 20 * (1 - score / 100)}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="tealGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22B8C4" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
          </svg>
          <span className="absolute font-mono text-xs font-bold text-slate-100">{score}%</span>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-0.5">UCAN Rank Score</p>
          <p className="text-[11px] text-slate-400 truncate">{nudge.action}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`glass-panel p-6 rounded-2xl border border-white/10 relative overflow-hidden flex flex-col md:flex-row gap-6 items-center ${getProgressGlow()} ${className}`}>
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
      
      {/* Progress Circle Visualizer */}
      <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
        <svg className="w-28 h-28 transform -rotate-90">
          <circle
            cx="56"
            cy="56"
            r="48"
            stroke="rgba(15, 23, 42, 0.1)"
            strokeWidth="8"
            fill="transparent"
            className="dark:stroke-slate-800/40"
          />
          <circle
            cx="56"
            cy="56"
            r="48"
            stroke="url(#glowGradient)"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={2 * Math.PI * 48}
            strokeDashoffset={2 * Math.PI * 48 * (1 - score / 100)}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22B8C4" />
              <stop offset="50%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="brand-font text-3xl font-black text-slate-900 dark:text-white leading-none">
            {score}
          </span>
          <span className="text-[9px] font-bold text-slate-400 dark:text-cyan-400/80 tracking-widest uppercase mt-1">
            SCORE
          </span>
        </div>
      </div>

      {/* Advice Card */}
      <div className="flex-1 w-full text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-2 mb-2">
          <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 ${
            score < 40 ? 'bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400' :
            score < 70 ? 'bg-purple-100 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400' :
            'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
          }`}>
            {score < 40 ? <AlertCircle size={12} /> : <CheckCircle size={12} />}
            {score < 40 ? t('مسودة مبتدئ', 'Beginner Draft') : score < 70 ? t('تجنيد خفيف', 'Recruiting Light') : t('جاهز للمقابلة', 'Interview Ready')}
          </span>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t('المستوى التالي:', 'Next Level:')} <span className="text-cyan-500 font-bold">{nudge.action}</span>
          </span>
        </div>
        
        <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm mb-1 flex items-center justify-center md:justify-start gap-1.5">
          <Sparkles className="text-cyan-500" size={16} />
          {t('مدرب تحسين الملف الشخصي بالذكاء الاصطناعي', 'AI Profile Optimizer Coach')}
        </h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed md:max-w-xl">
          {nudge.text}
        </p>

        {score < 70 && (
          <div className="mt-3 text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-lg p-2.5 flex items-start gap-2 max-w-xl">
            <AlertCircle size={14} className="shrink-0 mt-0.5" />
            <span>{t(
              <>الشركات أكثر عرضة بـ <strong>3.5 مرة</strong> للوصول إلى المرشحين الذين تزيد درجاتهم عن 75%. أضف شهادات أو مهارات لسد الفجوة!</>,
              <>Companies are <strong>3.5x more likely</strong> to reach candidates with scores above 75%. Add certifications or skills to bridge the gap!</>
            )}</span>
          </div>
        )}
      </div>
    </div>
  );
};
