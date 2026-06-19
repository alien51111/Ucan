import React, { useState } from 'react';
import { useTranslationStore } from '../../store/translationStore';
import { FreelancerProfile, PortfolioItem } from '../../data/mockFreelancers';
import { PortfolioLightbox } from './PortfolioLightbox';

interface Props {
  profile: FreelancerProfile;
}

export const FreelancerPortfolio: React.FC<Props> = ({ profile }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {profile.portfolio.map((item) => (
          <div
            key={item.id}
            className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-[#22B8C4]/50 transition-all"
          >
            <div className="aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <img
                src={item.image}
                alt={t(item.titleAr, item.titleEn)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="p-4">
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">
                {t(item.titleAr, item.titleEn)}
              </h3>
              <span className="inline-block px-2 py-0.5 rounded-full bg-[#22B8C4]/20 text-[#22B8C4] text-xs font-bold mb-2">
                {t(item.categoryAr, item.categoryEn)}
              </span>
              {item.clientName && (
                <p className="text-xs text-slate-500">{item.clientName}</p>
              )}
            </div>

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                onClick={() => setSelected(item)}
                className="px-5 py-2.5 bg-white text-slate-900 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors"
              >
                {t('عرض المشروع', 'View Project')}
              </button>
            </div>
          </div>
        ))}
      </div>

      <PortfolioLightbox item={selected} onClose={() => setSelected(null)} />
    </>
  );
};
