import React from 'react';
import { useTranslationStore } from '../../store/translationStore';
import { FreelancerProfile } from '../../data/mockFreelancers';

interface Props {
  profile: FreelancerProfile;
}

export const FreelancerStats: React.FC<Props> = ({ profile }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);
  const { stats } = profile;

  const items = [
    { icon: '✅', labelAr: 'مشاريع مكتملة', labelEn: 'Completed Projects', value: stats.completedProjects },
    { icon: '⭐', labelAr: 'متوسط التقييم', labelEn: 'Avg Rating', value: stats.avgRating },
    { icon: '🔄', labelAr: 'نسبة التكرار', labelEn: 'Repeat Clients', value: `${stats.repeatClients}%` },
    { icon: '⏱', labelAr: 'متوسط وقت التسليم', labelEn: 'Avg Delivery', value: `${stats.avgDeliveryDays} ${t('أيام', 'days')}` },
    { icon: '💰', labelAr: 'إجمالي الأرباح', labelEn: 'Total Earned', value: stats.totalEarned },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
      <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-y md:divide-y-0 divide-slate-200 dark:divide-slate-800 rtl:divide-x-reverse">
        {items.map((item, i) => (
          <div key={i} className="p-4 md:p-6 text-center">
            <p className="text-lg mb-1">{item.icon}</p>
            <p className="text-2xl font-black text-slate-900 dark:text-white">{item.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              {t(item.labelAr, item.labelEn)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
