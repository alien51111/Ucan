import React from 'react';
import { MapPin, Star } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';
import { FreelancerProfile } from '../../data/mockFreelancers';

interface Props {
  profile: FreelancerProfile;
}

export const FreelancerHeader: React.FC<Props> = ({ profile }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);

  const rateLabel =
    profile.rateType === 'hourly'
      ? `$${profile.hourlyRate} / ${t('ساعة', 'hr')}`
      : `$${profile.projectRate ?? profile.hourlyRate} / ${t('مشروع', 'project')}`;

  return (
    <div className="bg-[#0F172A] text-white rounded-2xl overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 justify-between">
          {/* Left col (RTL: right) */}
          <div className="flex flex-col sm:flex-row gap-6 flex-1">
            <div className="relative shrink-0 self-start">
              <img
                src={profile.image}
                alt={profile.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-[#22B8C4]/30"
              />
              {profile.online && (
                <span className="absolute bottom-1 end-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0F172A]" />
              )}
            </div>

            <div className="space-y-2">
              {profile.verified && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#22B8C4]/20 text-[#22B8C4] text-xs font-bold">
                  ✓ {t('موثوق من يوكان', 'UCAN Verified')}
                </span>
              )}
              <h1 className="text-[28px] font-bold leading-tight">{profile.name}</h1>
              <p className="text-[#22B8C4] text-lg font-semibold">
                {t(profile.titleAr, profile.titleEn)}
              </p>
              <p className="text-slate-400 italic text-sm">
                {t(profile.taglineAr, profile.taglineEn)}
              </p>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <MapPin size={16} className="text-[#22B8C4]" />
                {t(profile.locationAr, profile.locationEn)}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                <span className="font-bold">{profile.rating}</span>
                <span className="text-slate-400">
                  ({profile.projectCount} {t('مشروعاً', 'projects')})
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                  profile.availability === 'available'
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-red-500/20 text-red-400'
                }`}
              >
                {profile.availability === 'available'
                  ? t('متاح الآن 🟢', 'Available Now')
                  : t('مشغول حالياً 🔴', 'Currently Busy')}
              </span>
            </div>
          </div>

          {/* Right col (RTL: left) */}
          <div className="flex flex-col gap-3 lg:items-end lg:min-w-[280px]">
            <div className="flex flex-wrap gap-2">
              <button className="px-5 py-2.5 rounded-full bg-[#22B8C4] text-white font-bold text-sm hover:bg-[#1da3ae] transition-colors">
                {t('تواصل معه', 'Contact')}
              </button>
              <button className="px-5 py-2.5 rounded-full border-2 border-white/30 text-white font-bold text-sm hover:bg-white/10 transition-colors">
                {t('احفظ الملف', 'Save Profile')}
              </button>
              <button className="px-5 py-2.5 rounded-full bg-[#7C3AED] text-white font-bold text-sm hover:bg-[#6d28d9] transition-colors">
                {t('اقترح مشروعاً', 'Propose a Project')}
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur rounded-2xl p-5 w-full lg:w-auto min-w-[240px]">
              <p className="text-slate-400 text-xs font-bold uppercase mb-1">
                {t('السعر ابتداءً من', 'Starting from')}
              </p>
              <p className="text-3xl font-black text-white">{rateLabel}</p>
              <p className="text-slate-400 text-sm mt-2">
                ⚡ {t(profile.responseTimeAr, profile.responseTimeEn)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
