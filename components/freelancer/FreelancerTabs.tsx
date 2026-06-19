import React, { useState } from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';
import { FreelancerProfile } from '../../data/mockFreelancers';
import { FreelancerPortfolio } from './FreelancerPortfolio';
import { FreelancerServices } from './FreelancerServices';
import { FreelancerRatingSummary } from './FreelancerRatingSummary';

interface Props {
  profile: FreelancerProfile;
  onTabChange?: (tab: string) => void;
}

type TabId = 'overview' | 'portfolio' | 'experience' | 'skills' | 'reviews' | 'services';

export const FreelancerTabs: React.FC<Props> = ({ profile, onTabChange }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [reviewFilter, setReviewFilter] = useState<number | 'all'>('all');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(
    Object.fromEntries(profile.skillCategories.map((c) => [c.nameEn, true]))
  );

  const tabs: { id: TabId; ar: string; en: string }[] = [
    { id: 'overview', ar: 'نظرة عامة', en: 'Overview' },
    { id: 'portfolio', ar: 'المحفظة', en: 'Portfolio' },
    { id: 'experience', ar: 'الخبرات', en: 'Experience' },
    { id: 'skills', ar: 'المهارات', en: 'Skills' },
    { id: 'reviews', ar: 'التقييمات', en: 'Reviews' },
    { id: 'services', ar: 'الخدمات', en: 'Services' },
  ];

  const typeBadge = (type: string) => {
    const map: Record<string, { ar: string; en: string }> = {
      full_time: { ar: 'دوام كامل', en: 'Full-time' },
      freelance: { ar: 'مستقل', en: 'Freelance' },
      contract: { ar: 'عقد', en: 'Contract' },
    };
    const label = map[type] || { ar: type, en: type };
    return t(label.ar, label.en);
  };

  const formatDate = (start: string, end?: string, isCurrent?: boolean) => {
    const fmt = (d: string) => {
      const [y, m] = d.split('-');
      const months = lang === 'ar'
        ? ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
        : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `${months[parseInt(m, 10) - 1]} ${y}`;
    };
    const endLabel = isCurrent ? t('الحاضر', 'Present') : end ? fmt(end) : '';
    return `${fmt(start)} — ${endLabel}`;
  };

  const filteredReviews =
    reviewFilter === 'all'
      ? profile.reviews
      : profile.reviews.filter((r) => Math.round(r.rating) === reviewFilter);

  const visibleCerts = showAllCerts ? profile.certifications : profile.certifications.slice(0, 4);

  return (
    <div>
      {/* Tab row */}
      <div className="flex overflow-x-auto gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl mb-8 border border-slate-200 dark:border-slate-800">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              onTabChange?.(tab.id);
            }}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-white dark:bg-slate-800 text-[#22B8C4] shadow-sm'
                : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
          >
            {t(tab.ar, tab.en)}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              {t('نبذة مهنية', 'Professional Bio')}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {t(profile.bioAr, profile.bioEn)}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              {t('ما أقدمه', 'What I Offer')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {profile.services.map((svc, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5"
                >
                  <span className="text-2xl mb-2 block">{svc.icon}</span>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {t(svc.titleAr, svc.titleEn)}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">{t(svc.descAr, svc.descEn)}</p>
                  <p className="text-[#22B8C4] font-bold mt-2 text-sm">
                    {t('من', 'from')} ${svc.startingPrice}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              {t('المهارات الأساسية', 'Core Skills')}
            </h2>
            <div className="space-y-4">
              {profile.coreSkills.map((cat, i) => (
                <div key={i}>
                  <p className="text-xs font-bold uppercase text-slate-400 mb-2">
                    {t(cat.categoryAr, cat.categoryEn)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-[#22B8C4] text-white text-xs font-bold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              {t('الشهادات والمؤهلات', 'Certifications & Qualifications')}
            </h2>
            <ul className="space-y-3">
              {visibleCerts.map((cert) => (
                <li
                  key={cert.id}
                  className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4"
                >
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {t(cert.nameAr, cert.nameEn)}
                    </p>
                    <p className="text-sm text-slate-500">
                      {t(cert.issuerAr, cert.issuerEn)} · {cert.year}
                    </p>
                  </div>
                  {cert.verified && (
                    <ExternalLink size={16} className="text-[#22B8C4]" />
                  )}
                </li>
              ))}
            </ul>
            {profile.certifications.length > 4 && !showAllCerts && (
              <button
                onClick={() => setShowAllCerts(true)}
                className="mt-3 text-[#22B8C4] font-bold text-sm hover:underline"
              >
                {t('عرض الكل', 'View All')}
              </button>
            )}
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              {t('اللغات', 'Languages')}
            </h2>
            <div className="flex flex-wrap gap-3">
              {profile.languages.map((lang_item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2"
                >
                  <span className="font-bold text-slate-900 dark:text-white">
                    {t(lang_item.nameAr, lang_item.nameEn)}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500">
                    {t(lang_item.levelAr, lang_item.levelEn)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Portfolio */}
      {activeTab === 'portfolio' && <FreelancerPortfolio profile={profile} />}

      {/* Experience */}
      {activeTab === 'experience' && (
        <div className="space-y-10">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              {t('الخبرة العملية', 'Work Experience')}
            </h2>
            <div className="relative border-s-2 border-[#22B8C4]/30 ps-6 space-y-8">
              {profile.experience.map((exp) => (
                <div key={exp.id} className="relative">
                  <span className="absolute -start-[31px] top-1 w-4 h-4 rounded-full bg-[#22B8C4] border-4 border-white dark:border-slate-950" />
                  <div className="flex items-start gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-[#0F172A] text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {t(exp.companyAr, exp.companyEn).substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">
                        {t(exp.titleAr, exp.titleEn)}
                      </p>
                      <p className="text-[#22B8C4] text-sm font-medium">
                        {t(exp.companyAr, exp.companyEn)}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatDate(exp.startDate, exp.endDate, exp.isCurrent)}
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-400">
                        {typeBadge(exp.type)}
                      </span>
                    </div>
                  </div>
                  <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-300 space-y-1 mb-3 ms-13">
                    {(lang === 'ar' ? exp.bulletsAr : exp.bulletsEn).map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 ms-13">
                    {exp.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded-full border border-slate-300 dark:border-slate-600 text-xs text-slate-500"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
              {t('التعليم', 'Education')}
            </h2>
            <div className="relative border-s-2 border-[#22B8C4]/30 ps-6 space-y-6">
              {profile.education.map((edu) => (
                <div key={edu.id} className="relative">
                  <span className="absolute -start-[31px] top-1 w-4 h-4 rounded-full bg-[#7C3AED] border-4 border-white dark:border-slate-950" />
                  <p className="font-bold text-slate-900 dark:text-white">
                    {t(edu.degreeAr, edu.degreeEn)} — {t(edu.fieldAr, edu.fieldEn)}
                  </p>
                  <p className="text-sm text-[#22B8C4]">{t(edu.institutionAr, edu.institutionEn)}</p>
                  <p className="text-xs text-slate-500">
                    {edu.year}
                    {edu.gpa && ` · GPA: ${edu.gpa}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Skills */}
      {activeTab === 'skills' && (
        <div className="space-y-6">
          {profile.skillCategories.map((cat) => (
            <div
              key={cat.nameEn}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedCategories((prev) => ({
                    ...prev,
                    [cat.nameEn]: !prev[cat.nameEn],
                  }))
                }
                className="w-full flex items-center gap-2 p-4 font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <span>{cat.icon}</span>
                {t(cat.nameAr, cat.nameEn)}
              </button>
              {expandedCategories[cat.nameEn] && (
                <div className="px-4 pb-4 space-y-3">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {skill.name}
                        </span>
                        <span className="text-slate-500">
                          {skill.level >= 80
                            ? t('متقدم', 'Advanced')
                            : skill.level >= 60
                            ? t('متوسط', 'Intermediate')
                            : t('مبتدئ', 'Beginner')}{' '}
                          ({skill.level}%)
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#22B8C4] rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <section>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              {t('أدوات العمل', 'Work Tools')}
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {profile.workTools.map((tool) => (
                <div
                  key={tool}
                  className="bg-slate-100 dark:bg-slate-800 rounded-2xl p-4 text-center"
                >
                  <div className="w-10 h-10 mx-auto mb-2 bg-slate-200 dark:bg-slate-700 rounded-xl flex items-center justify-center text-lg font-bold text-slate-500">
                    {tool.charAt(0)}
                  </div>
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400">{tool}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Reviews */}
      {activeTab === 'reviews' && (
        <div>
          <FreelancerRatingSummary profile={profile} />

          <div className="flex gap-2 mb-6 flex-wrap">
            {(['all', 5, 4, 3] as const).map((f) => (
              <button
                key={String(f)}
                onClick={() => setReviewFilter(f)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  reviewFilter === f
                    ? 'bg-[#22B8C4] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {f === 'all' ? t('الكل', 'All') : `${f}★`}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <div
                key={review.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{review.clientName}</p>
                    <p className="text-xs text-slate-500">{review.clientCompany}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-bold text-sm">{review.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-[#22B8C4] mb-2">
                  {t(review.projectTitleAr, review.projectTitleEn)}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {t(review.commentAr, review.commentEn)}
                </p>
                <p className="text-xs text-slate-400 mt-2">{review.date}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Services */}
      {activeTab === 'services' && <FreelancerServices profile={profile} />}
    </div>
  );
};
