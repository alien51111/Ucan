import React from 'react';
import { useTranslationStore } from '../../store/translationStore';
import { FreelancerProfile } from '../../data/mockFreelancers';

interface Props {
  profile: FreelancerProfile;
}

export const FreelancerSidebar: React.FC<Props> = ({ profile }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);

  const trustItems = [
    { key: 'identity', labelAr: 'هوية موثقة', labelEn: 'Identity Verified', done: profile.trust.identity },
    { key: 'bank', labelAr: 'حساب بنكي مربوط', labelEn: 'Bank Account Linked', done: profile.trust.bank },
    { key: 'phone', labelAr: 'رقم هاتف موثق', labelEn: 'Phone Verified', done: profile.trust.phone },
    { key: 'address', labelAr: 'عنوان موثوق', labelEn: 'Address Verified', done: profile.trust.address },
    { key: 'certs', labelAr: 'شهادات موثقة', labelEn: 'Certs Verified', done: profile.trust.certs },
  ];

  return (
    <div className="space-y-6 sticky top-24">
      {/* Quick Contact */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <img src={profile.image} alt={profile.name} className="w-12 h-12 rounded-full object-cover" />
            {profile.online && (
              <span className="absolute bottom-0 end-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-900" />
            )}
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white">{profile.name}</p>
            <p className="text-xs text-slate-500">
              {profile.online ? t('متصل الآن', 'Online now') : t('غير متصل', 'Offline')}
            </p>
          </div>
        </div>

        <button className="w-full py-3 rounded-xl bg-[#22B8C4] text-white font-bold text-sm mb-2 hover:bg-[#1da3ae] transition-colors">
          {t('ابدأ محادثة', 'Start a Conversation')}
        </button>
        <button className="w-full py-3 rounded-xl bg-[#7C3AED] text-white font-bold text-sm mb-4 hover:bg-[#6d28d9] transition-colors">
          {t('اقترح مشروعاً', 'Propose a Project')}
        </button>

        <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
          <p>⚡ {t(profile.responseTimeAr, profile.responseTimeEn)}</p>
          <p>
            {t('معدل القبول', 'Acceptance rate')}: {profile.acceptanceRate}%
          </p>
          <p>
            {t('عضو منذ', 'Member since')} {profile.memberSince}
          </p>
          <p>
            {t('آخر نشاط', 'Last active')} {profile.lastActive}
          </p>
        </div>
      </div>

      {/* Trust Signals */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
        <h3 className="font-bold text-slate-900 dark:text-white mb-4">
          {t('إشارات الثقة', 'Trust Signals')}
        </h3>
        <ul className="space-y-2">
          {trustItems.map((item) => (
            <li key={item.key} className="flex items-center gap-2 text-sm">
              <span className={item.done ? 'text-green-500' : 'text-slate-300'}>
                {item.done ? '✅' : '⬜'}
              </span>
              <span className={item.done ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400'}>
                {t(item.labelAr, item.labelEn)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
