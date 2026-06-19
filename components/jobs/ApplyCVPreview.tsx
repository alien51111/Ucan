import React, { useState } from 'react';
import { CheckCircle2, User } from 'lucide-react';
import { PublishedProfile } from '../../store/profileDraftStore';
import { useProfileDraftStore } from '../../store/profileDraftStore';
import { useTranslationStore } from '../../store/translationStore';
import { ProfilePreviewCard } from '../profile/ProfilePreviewCard';

interface ApplyCVPreviewProps {
  profile: PublishedProfile;
}

export const ApplyCVPreview: React.FC<ApplyCVPreviewProps> = ({ profile }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);
  const draftProfile = useProfileDraftStore((s) => s.draftProfile);
  const [isExpanded, setIsExpanded] = useState(false);

  const recentExperience = profile.experience.slice(0, 2);
  const recentEducation = profile.education.slice(0, 1);
  const visibleSkills = profile.skills.slice(0, 3);
  const extraSkills = profile.skills.length - 3;

  const handleEditCV = () => {
    window.history.pushState(null, '', '/profile/edit');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const ghostBtn =
    'text-[13px] font-bold text-slate-500 hover:text-teal-600 transition-colors cursor-pointer bg-transparent border-0 p-0';

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="bg-teal-600 px-4 py-2 flex items-center gap-2 text-white text-xs font-bold">
          <CheckCircle2 size={14} />
          UCAN VERIFIED ✓
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-start gap-4">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={profile.fullName}
                className="w-14 h-14 rounded-full object-cover border-2 border-teal-100"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
                <User size={24} className="text-slate-400" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-slate-900 text-lg leading-tight">{profile.fullName}</h3>
              <p className="text-slate-600 text-sm font-medium">{profile.professionalTitle}</p>
              <p className="text-slate-400 text-xs mt-1">
                {profile.governorate} · {profile.cvLanguage === 'ar' ? '🇮🇶 AR' : '🇬🇧 EN'}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-3">
            <p className="text-xs font-bold text-slate-500 tracking-wide">
              UCAN VERIFIED · {profile.candidateId} · {t('النتيجة', 'Score')}: {profile.overallScore}%
            </p>
          </div>

          {profile.skills.length > 0 && (
            <div className="border-t border-gray-100 pt-3">
              <p className="text-xs font-bold text-slate-500 mb-2">{t('المهارات', 'Skills')}</p>
              <div className="flex flex-wrap gap-1.5">
                {visibleSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-bold"
                  >
                    {skill}
                  </span>
                ))}
                {extraSkills > 0 && (
                  <span className="px-2.5 py-1 bg-slate-100 text-slate-500 rounded-full text-xs font-bold">
                    +{extraSkills} {t('أخرى', 'more')}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* ✓ fix-2 done */}
          <div className="flex justify-end gap-3 pt-1">
            <button type="button" className={ghostBtn} onClick={() => setIsExpanded(true)}>
              {t('عرض السيرة الذاتية 👁', 'View CV 👁')}
            </button>
            <button type="button" className={ghostBtn} onClick={handleEditCV}>
              {t('تعديل السيرة الذاتية ✏️', 'Edit CV ✏️')}
            </button>
          </div>

          {recentExperience.length > 0 && (
            <div className="border-t border-gray-100 pt-3">
              <p className="text-xs font-bold text-slate-500 mb-2">{t('الخبرة', 'Experience')}</p>
              <ul className="space-y-1">
                {recentExperience.map((exp) => (
                  <li key={exp.id} className="text-sm text-slate-700">
                    • {exp.jobTitle} — {exp.companyName}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {recentEducation.length > 0 && (
            <div className="border-t border-gray-100 pt-3">
              <p className="text-xs font-bold text-slate-500 mb-2">{t('التعليم', 'Education')}</p>
              <ul className="space-y-1">
                {recentEducation.map((edu) => (
                  <li key={edu.id} className="text-sm text-slate-700">
                    • {edu.degree} — {edu.institution}{' '}
                    {edu.endYear ? edu.endYear : edu.inProgress ? t('(جاري)', '(ongoing)') : ''}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-3">
          <ProfilePreviewCard profile={draftProfile} previewMode={false} />
          <div className="flex justify-center">
            <button
              type="button"
              className={ghostBtn}
              onClick={() => setIsExpanded(false)}
            >
              {t('إخفاء السيرة ▲', 'Hide CV ▲')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
