import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';
import { FreelancerProfile } from '../../data/mockFreelancers';

interface Props {
  profile: FreelancerProfile;
}

export const FreelancerRatingSummary: React.FC<Props> = ({ profile }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);

  const distribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = profile.reviews.filter((r) => Math.round(r.rating) === stars).length;
    const pct = profile.reviews.length ? (count / profile.reviews.length) * 100 : 0;
    return { stars, count, pct };
  });

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 mb-6">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <div className="text-center">
          <p className="text-5xl font-black text-slate-900 dark:text-white">{profile.rating}</p>
          <div className="flex justify-center gap-0.5 my-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={18}
                className={s <= Math.round(profile.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'}
              />
            ))}
          </div>
          <p className="text-sm text-slate-500">
            {profile.reviews.length} {t('تقييم', 'reviews')}
          </p>
        </div>

        <div className="flex-1 w-full space-y-2">
          {distribution.map((d) => (
            <div key={d.stars} className="flex items-center gap-3 text-sm">
              <span className="w-8 text-slate-500">{d.stars}★</span>
              <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#22B8C4] rounded-full transition-all duration-700"
                  style={{ width: `${d.pct}%` }}
                />
              </div>
              <span className="w-8 text-slate-400 text-xs">{d.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
