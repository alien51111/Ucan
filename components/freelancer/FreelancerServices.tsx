import React from 'react';
import { useTranslationStore } from '../../store/translationStore';
import { FreelancerProfile } from '../../data/mockFreelancers';

interface Props {
  profile: FreelancerProfile;
}

const tierLabels = {
  basic: { ar: 'الأساسية', en: 'Basic' },
  standard: { ar: 'المعيارية', en: 'Standard' },
  premium: { ar: 'المتميزة', en: 'Premium' },
};

export const FreelancerServices: React.FC<Props> = ({ profile }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {profile.packages.map((pkg) => {
        const isPopular = pkg.tier === 'standard';
        const label = tierLabels[pkg.tier];

        return (
          <div
            key={pkg.tier}
            className={`relative bg-white dark:bg-slate-900 rounded-2xl p-6 border-2 flex flex-col ${
              isPopular
                ? 'border-[#22B8C4] shadow-lg shadow-[#22B8C4]/10'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            {isPopular && (
              <span className="absolute -top-3 start-1/2 -translate-x-1/2 px-4 py-1 bg-[#22B8C4] text-white text-xs font-bold rounded-full">
                {t('الأكثر طلباً', 'Most Popular')}
              </span>
            )}

            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              {t(label.ar, label.en)}
            </h3>
            <p className="text-3xl font-black text-[#22B8C4] mb-4">${pkg.price}</p>

            <div className="border-t border-slate-200 dark:border-slate-700 pt-4 space-y-2 flex-1">
              {pkg.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className={f.included ? 'text-green-500' : 'text-slate-300'}>
                    {f.included ? '✓' : '✗'}
                  </span>
                  <span className={f.included ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400 line-through'}>
                    {t(f.textAr, f.textEn)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4 space-y-1 text-sm text-slate-500">
              <p>
                ⏱ {pkg.deliveryDays} {t('أيام', 'days')}
              </p>
              <p>
                🔄 {pkg.revisions} {t('مراجعة', 'Revision')}{pkg.revisions !== 1 ? (lang === 'ar' ? '' : 's') : ''}
              </p>
            </div>

            <button
              className={`w-full mt-4 py-3 rounded-xl font-bold text-sm transition-colors ${
                isPopular
                  ? 'bg-[#22B8C4] text-white hover:bg-[#1da3ae]'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {t('طلب الخدمة', 'Order Service')}
            </button>
          </div>
        );
      })}
    </div>
  );
};
