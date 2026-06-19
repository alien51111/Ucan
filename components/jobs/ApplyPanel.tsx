import React, { useState, useEffect, useCallback } from 'react';
import { X, Sparkles, Loader2 } from 'lucide-react';
import { JobListing } from '../../types';
import { useTranslationStore } from '../../store/translationStore';
import { useProfileDraftStore } from '../../store/profileDraftStore';
import { useApplicationsStore } from '../../store/applicationsStore';
import { ApplyCVPreview } from './ApplyCVPreview';
import { ApplySuccessState } from './ApplySuccessState';
import { generateCoverNote } from '../../lib/generateCoverNote';

interface ApplyPanelProps {
  job: JobListing;
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
  matchScore?: number;
}

type Step = 1 | 2 | 3;
type Availability = 'immediately' | 'within_2_weeks' | 'within_1_month' | 'negotiable';

const AVAILABILITY_OPTIONS: { value: Availability; ar: string; en: string }[] = [
  { value: 'immediately', ar: 'فوراً', en: 'Immediately' },
  { value: 'within_2_weeks', ar: 'خلال أسبوعين', en: 'Within 2 weeks' },
  { value: 'within_1_month', ar: 'خلال شهر', en: 'Within 1 month' },
  { value: 'negotiable', ar: 'قابل للتفاوض', en: 'Negotiable' },
];

export const ApplyPanel: React.FC<ApplyPanelProps> = ({
  job,
  isOpen,
  onClose,
  onComplete,
  matchScore,
}) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);

  const publishedProfile = useProfileDraftStore((s) => s.publishedProfile);
  const draftProfile = useProfileDraftStore((s) => s.draftProfile);
  const cvLanguage = useProfileDraftStore((s) => s.cvLanguage);
  const submitApplication = useApplicationsStore((s) => s.submitApplication);

  const cvForApply =
    publishedProfile?.isPublishedToJobs
      ? publishedProfile
      : draftProfile.fullName.trim() && draftProfile.headline.trim()
        ? {
            cvLanguage,
            fullName: draftProfile.fullName,
            professionalTitle: draftProfile.headline,
            email: draftProfile.email,
            phone: draftProfile.phone ?? '',
            governorate: draftProfile.location,
            photo: draftProfile.photoUrl ?? null,
            summary: draftProfile.summary,
            skills: draftProfile.skills.map((s) => s.name),
            experience: draftProfile.experience,
            education: draftProfile.education,
            certifications: draftProfile.certifications,
            overallScore: draftProfile.completionScore,
            candidateId:
              publishedProfile?.candidateId ??
              'CAND-' + draftProfile.fullName.substring(0, 3).toUpperCase() + '001',
            isPublishedToJobs: false,
            isPublishedToFreelance: false,
            publishedAt: null,
          }
        : null;

  const hasCV = cvForApply !== null;
  const score = matchScore ?? cvForApply?.overallScore ?? 87;

  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [coverNote, setCoverNote] = useState('');
  const [availability, setAvailability] = useState<Availability>('negotiable');
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');
  const [salaryCurrency, setSalaryCurrency] = useState<'USD' | 'IQD'>('USD');
  const [consentChecked, setConsentChecked] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiGenerated, setAiGenerated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const resetState = useCallback(() => {
    setCurrentStep(1);
    setCoverNote('');
    setAvailability('negotiable');
    setSalaryMin('');
    setSalaryMax('');
    setSalaryCurrency('USD');
    setConsentChecked(false);
    setIsGeneratingAI(false);
    setAiGenerated(false);
    setIsSubmitting(false);
    setShowSuccess(false);
  }, []);

  useEffect(() => {
    if (!isOpen) resetState();
  }, [isOpen, resetState]);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleClose]);

  const handleAIGenerate = async () => {
    if (!cvForApply) return;
    setIsGeneratingAI(true);
    setAiGenerated(false);
    try {
      const note = await generateCoverNote({
        jobTitle: job.title,
        companyName: job.company,
        professionalTitle: cvForApply.professionalTitle,
        skills: cvForApply.skills,
        cvLanguage: cvForApply.cvLanguage,
      });
      setCoverNote(note.slice(0, 500));
      setAiGenerated(true);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleSubmit = () => {
    if (!cvForApply || !consentChecked) return;
    setIsSubmitting(true);

    setTimeout(() => {
      const salaryMinNum = salaryMin ? parseInt(salaryMin, 10) : 0;
      const salaryMaxNum = salaryMax ? parseInt(salaryMax, 10) : 0;
      const hasSalary = salaryMinNum > 0 || salaryMaxNum > 0;

      submitApplication({
        jobId: job.id,
        jobTitle: job.title,
        companyName: job.company,
        companyId: job.companyId ?? 'comp-001',
        appliedAt: new Date().toISOString(),
        status: 'pending',
        coverNote: coverNote.trim() || null,
        availability,
        expectedSalary: hasSalary
          ? {
              min: salaryMinNum,
              max: salaryMaxNum || salaryMinNum,
              currency: salaryCurrency,
            }
          : null,
        profileSnapshot: {
          candidateId: cvForApply.candidateId,
          fullName: cvForApply.fullName,
          score: cvForApply.overallScore,
        },
      });

      setIsSubmitting(false);
      setShowSuccess(true);

      setTimeout(() => {
        onComplete();
        resetState();
      }, 2000);
    }, 1500);
  };

  const getAvailabilityLabel = (val: Availability) => {
    const opt = AVAILABILITY_OPTIONS.find((o) => o.value === val);
    return opt ? t(opt.ar, opt.en) : val;
  };

  const steps = [
    { num: 1, ar: 'إرسال السيرة', en: 'Send CV' },
    { num: 2, ar: 'رسالة التقديم', en: 'Cover Note' },
    { num: 3, ar: 'تأكيد الإرسال', en: 'Confirm & Send' },
  ];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex rtl:flex-row-reverse"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div
        className={`relative w-full max-w-[520px] h-full bg-white shadow-2xl flex flex-col rounded-l-2xl overflow-hidden ${
          lang === 'ar' ? 'animate-slide-in-rtl' : 'animate-slide-in-ltr'
        }`}
      >
        {/* Header */}
        <div className="bg-[#0F172A] text-white px-6 pt-5 pb-6 shrink-0">
          <button
            className="p-1.5 rounded-full hover:bg-white/10 mb-4 transition-colors"
            onClick={handleClose}
            aria-label={t('إغلاق', 'Close')}
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center font-black text-sm shrink-0">
              {job.company.substring(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-bold leading-tight truncate">{job.title}</h2>
              <p className="text-teal-400 text-sm font-medium">{job.company}</p>
            </div>
          </div>

          {/* Progress steps */}
          <div className="flex items-center gap-1">
            {steps.map((step, idx) => {
              const isActive = currentStep === step.num;
              const isCompleted = currentStep > step.num;
              return (
                <React.Fragment key={step.num}>
                  <div className="flex flex-col items-center gap-1 flex-1 min-w-0">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        isCompleted
                          ? 'bg-teal-500 text-white'
                          : isActive
                          ? 'bg-white text-teal-600'
                          : 'bg-slate-600 text-slate-400'
                      }`}
                    >
                      {isCompleted ? '✓' : step.num}
                    </div>
                    <span
                      className={`text-[10px] font-bold text-center leading-tight truncate w-full ${
                        isActive ? 'text-white' : 'text-slate-400'
                      }`}
                    >
                      {t(step.ar, step.en)}
                    </span>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className="h-px flex-1 bg-slate-600 mb-4 min-w-[8px]" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Body */}
        {showSuccess ? (
          <ApplySuccessState
            companyName={job.company}
            onTrackApplications={() => {
              window.open('/applications', '_blank');
            }}
            onBackToJobs={onComplete}
          />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6">
              {currentStep === 1 && (
                <Step1SendCV
                  hasCV={hasCV}
                  cv={cvForApply}
                  score={score}
                  onNext={() => setCurrentStep(2)}
                  t={t}
                />
              )}
              {currentStep === 2 && (
                <Step2CoverNote
                  coverNote={coverNote}
                  setCoverNote={setCoverNote}
                  availability={availability}
                  setAvailability={setAvailability}
                  salaryMin={salaryMin}
                  setSalaryMin={setSalaryMin}
                  salaryMax={salaryMax}
                  setSalaryMax={setSalaryMax}
                  salaryCurrency={salaryCurrency}
                  setSalaryCurrency={setSalaryCurrency}
                  jobSalary={job.salary}
                  isGeneratingAI={isGeneratingAI}
                  aiGenerated={aiGenerated}
                  onAIGenerate={handleAIGenerate}
                  onBack={() => setCurrentStep(1)}
                  onNext={() => setCurrentStep(3)}
                  t={t}
                />
              )}
              {currentStep === 3 && (
                <Step3Confirm
                  job={job}
                  cv={cvForApply}
                  coverNote={coverNote}
                  availability={availability}
                  salaryMin={salaryMin}
                  salaryMax={salaryMax}
                  salaryCurrency={salaryCurrency}
                  consentChecked={consentChecked}
                  setConsentChecked={setConsentChecked}
                  isSubmitting={isSubmitting}
                  onSubmit={handleSubmit}
                  onBack={() => setCurrentStep(2)}
                  getAvailabilityLabel={getAvailabilityLabel}
                  t={t}
                />
              )}
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes slideInLtr {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes slideInRtl {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in-ltr { animation: slideInLtr 0.3s ease-out forwards; }
        .animate-slide-in-rtl { animation: slideInRtl 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

/* ─── Step 1 — Send CV ─── */
interface Step1Props {
  hasCV: boolean;
  cv: ReturnType<typeof useProfileDraftStore.getState>['publishedProfile'];
  score: number;
  onNext: () => void;
  t: (ar: string, en: string) => string;
}

const Step1SendCV: React.FC<Step1Props> = ({ hasCV, cv, score, onNext, t }) => (
  <div className="space-y-5">
    <div>
      <h3 className="font-bold text-slate-900 text-base">
        {t('إرسال سيرتك الذاتية', 'Send Your CV')}
      </h3>
      <p className="text-slate-500 text-sm mt-1">
        {t(
          'راجع سيرتك الذاتية أدناه — سيتم إرسالها مباشرة إلى الشركة مع طلبك',
          'Review your CV below — it will be sent directly to the company with your application'
        )}
      </p>
    </div>

    {hasCV && cv ? (
      <>
        <div className="flex items-center gap-2 px-3 py-2 bg-teal-50 border border-teal-100 rounded-xl">
          <span className="text-teal-600 text-sm">✓</span>
          <span className="text-teal-700 text-sm font-bold">
            {t('سيرتك الذاتية جاهزة للإرسال', 'Your CV is ready to send')}
          </span>
        </div>
        <ApplyCVPreview profile={cv} />
      </>
    ) : (
      <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 space-y-3">
        <p className="font-bold text-orange-800">
          {t('⚠ لم تنشئ سيرتك الذاتية بعد', "⚠ You haven't built your CV yet")}
        </p>
        <p className="text-orange-700 text-sm">
          {t(
            'أنشئ سيرتك الذاتية على يوكان لتتمكن من التقديم للوظائف',
            'Build your CV on UCAN to apply for jobs'
          )}
        </p>
        <a
          href="/cv-builder"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-bold text-sm transition-colors"
        >
          {t('إنشاء سيرتي الذاتية الآن', 'Create My CV Now')}
        </a>
      </div>
    )}

    {hasCV && (
      <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-4 text-white">
        <p className="font-bold text-sm">
          {t(`🎯 نسبة توافقك مع هذه الوظيفة: ${score}%`, `🎯 Your match score for this job: ${score}%`)}
        </p>
        <p className="text-teal-100 text-xs mt-1">
          {t('بناءً على مهاراتك وخبراتك', 'Based on your skills and experience')}
        </p>
      </div>
    )}

    <button
      onClick={onNext}
      disabled={!hasCV}
      className="w-full py-3.5 bg-teal-600 hover:bg-teal-500 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-full font-bold transition-colors"
    >
      {t('تأكيد السيرة والمتابعة →', 'Confirm CV & Continue →')}
    </button>
  </div>
);

/* ─── Step 2 ─── */
interface Step2Props {
  coverNote: string;
  setCoverNote: (v: string) => void;
  availability: Availability;
  setAvailability: (v: Availability) => void;
  salaryMin: string;
  setSalaryMin: (v: string) => void;
  salaryMax: string;
  setSalaryMax: (v: string) => void;
  salaryCurrency: 'USD' | 'IQD';
  setSalaryCurrency: (v: 'USD' | 'IQD') => void;
  jobSalary: string;
  isGeneratingAI: boolean;
  aiGenerated: boolean;
  onAIGenerate: () => void;
  onBack: () => void;
  onNext: () => void;
  t: (ar: string, en: string) => string;
}

const Step2CoverNote: React.FC<Step2Props> = ({
  coverNote,
  setCoverNote,
  availability,
  setAvailability,
  salaryMin,
  setSalaryMin,
  salaryMax,
  setSalaryMax,
  salaryCurrency,
  setSalaryCurrency,
  jobSalary,
  isGeneratingAI,
  aiGenerated,
  onAIGenerate,
  onBack,
  onNext,
  t,
}) => (
  <div className="space-y-5">
    <div>
      <h3 className="font-bold text-slate-900">
        {t('أضف رسالة تقديم مختصرة (اختياري)', 'Add a brief cover note (optional)')}
      </h3>
      <p className="text-slate-500 text-sm mt-1">
        {t('رسالة شخصية تزيد فرص قبولك بنسبة 40%', 'A personal note increases acceptance chances by 40%')}
      </p>
    </div>

    <button
      onClick={onAIGenerate}
      disabled={isGeneratingAI}
      className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-60 text-white rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-colors"
    >
      {isGeneratingAI ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          {t('جارٍ كتابة رسالتك...', 'Writing your note...')}
        </>
      ) : (
        <>
          <Sparkles size={16} />
          {t('✨ اكتب لي رسالة بالذكاء الاصطناعي', '✨ Write with AI')}
        </>
      )}
    </button>

    <div className="relative">
      <textarea
        value={isGeneratingAI ? '' : coverNote}
        onChange={(e) => setCoverNote(e.target.value.slice(0, 500))}
        disabled={isGeneratingAI}
        placeholder={t(
          'مثال: أنا مهندس معماري بخبرة 5 سنوات في المشاريع السكنية في بغداد. أؤمن أن خبرتي في تصميم BIM ستضيف قيمة كبيرة لمشاريع شركتكم...',
          "e.g. I am an architectural engineer with 5 years of experience in Baghdad residential projects. I believe my BIM design expertise would add significant value to your company's projects..."
        )}
        className="w-full min-h-[160px] p-4 rounded-xl border border-slate-200 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:bg-slate-50"
      />
      {isGeneratingAI && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-xl">
          <p className="text-slate-500 text-sm font-medium flex items-center gap-2">
            <Loader2 size={16} className="animate-spin" />
            {t('جارٍ كتابة رسالتك...', 'Writing your note...')}
          </p>
        </div>
      )}
      <span className="absolute bottom-3 rtl:left-3 ltr:right-3 text-xs text-slate-400">
        {coverNote.length}/500
      </span>
    </div>

    {aiGenerated && !isGeneratingAI && (
      <p className="text-green-600 text-xs font-bold">
        {t('✓ تم الإنشاء — يمكنك التعديل', '✓ Generated — feel free to edit')}
      </p>
    )}

    <div>
      <p className="font-bold text-slate-800 text-sm mb-2">
        {t('متى يمكنك البدء؟', 'When can you start?')}
      </p>
      <div className="flex flex-wrap gap-2">
        {AVAILABILITY_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setAvailability(opt.value)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
              availability === opt.value
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
            }`}
          >
            {t(opt.ar, opt.en)}
          </button>
        ))}
      </div>
    </div>

    <div>
      <p className="font-bold text-slate-800 text-sm mb-2">
        {t('الراتب المتوقع (اختياري)', 'Expected Salary (optional)')}
      </p>
      <div className="flex gap-2 mb-2">
        <input
          type="number"
          value={salaryMin}
          onChange={(e) => setSalaryMin(e.target.value)}
          placeholder={t('من', 'From')}
          className="flex-1 p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
        <input
          type="number"
          value={salaryMax}
          onChange={(e) => setSalaryMax(e.target.value)}
          placeholder={t('إلى', 'To')}
          className="flex-1 p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>
      <div className="flex gap-2 mb-1">
        {(['USD', 'IQD'] as const).map((cur) => (
          <button
            key={cur}
            onClick={() => setSalaryCurrency(cur)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${
              salaryCurrency === cur
                ? 'bg-teal-600 text-white border-teal-600'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            {cur === 'USD' ? '$ USD' : 'IQD'}
          </button>
        ))}
      </div>
      <p className="text-xs text-slate-400">
        {t(`الراتب المعلن: ${jobSalary} / شهرياً`, `Posted salary: ${jobSalary} / mo`)}
      </p>
    </div>

    <div className="flex gap-3 pt-2">
      <button
        onClick={onBack}
        className="flex-1 py-3 border-2 border-slate-200 text-slate-600 rounded-full font-bold hover:bg-slate-50 transition-colors"
      >
        {t('← السابق', '← Back')}
      </button>
      <button
        onClick={onNext}
        className="flex-1 py-3 bg-teal-600 hover:bg-teal-500 text-white rounded-full font-bold transition-colors"
      >
        {t('التالي: تأكيد →', 'Next: Confirm →')}
      </button>
    </div>
  </div>
);

/* ─── Step 3 ─── */
interface Step3Props {
  job: JobListing;
  cv: ReturnType<typeof useProfileDraftStore.getState>['publishedProfile'];
  coverNote: string;
  availability: Availability;
  salaryMin: string;
  salaryMax: string;
  salaryCurrency: 'USD' | 'IQD';
  consentChecked: boolean;
  setConsentChecked: (v: boolean) => void;
  isSubmitting: boolean;
  onSubmit: () => void;
  onBack: () => void;
  getAvailabilityLabel: (v: Availability) => string;
  t: (ar: string, en: string) => string;
}

const Step3Confirm: React.FC<Step3Props> = ({
  job,
  cv,
  coverNote,
  availability,
  salaryMin,
  salaryMax,
  salaryCurrency,
  consentChecked,
  setConsentChecked,
  isSubmitting,
  onSubmit,
  onBack,
  getAvailabilityLabel,
  t,
}) => {
  const hasSalary = salaryMin || salaryMax;
  const salaryDisplay = hasSalary
    ? `${salaryCurrency === 'USD' ? '$' : ''}${salaryMin || '0'}${salaryMax ? ` – ${salaryMax}` : ''} ${salaryCurrency}`
    : '—';

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-bold text-slate-900">
          {t('مراجعة طلب التقديم', 'Review Your Application')}
        </h3>
        <p className="text-slate-500 text-sm mt-1">
          {t('تحقق من المعلومات قبل الإرسال', 'Verify before sending')}
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3 text-sm">
        <SummaryRow
          label={t('الوظيفة:', 'Job:')}
          value={`${job.title} ${t('في', 'at')} ${job.company}`}
        />
        <SummaryRow label={t('الموقع:', 'Location:')} value={job.location} />
        <SummaryRow
          label={t('السيرة المرسلة:', 'CV Sent:')}
          value={
            cv
              ? `${cv.fullName} · ${cv.candidateId} · ${t('النتيجة', 'Score')} ${cv.overallScore}%`
              : '—'
          }
        />
        <SummaryRow
          label={t('رسالة التقديم:', 'Cover Note:')}
          value={
            coverNote.trim()
              ? t('✓ مُضمَّنة', '✓ Included')
              : t('— لم تُضف', '— Not added')
          }
          valueClass={coverNote.trim() ? 'text-green-600 font-bold' : 'text-slate-400'}
        />
        <SummaryRow
          label={t('موعد البدء:', 'Start Date:')}
          value={getAvailabilityLabel(availability)}
        />
        <SummaryRow
          label={t('الراتب المتوقع:', 'Expected Salary:')}
          value={salaryDisplay}
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={consentChecked}
          onChange={(e) => setConsentChecked(e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-teal-600"
        />
        <span className="text-sm text-slate-700">
          {t(
            `أوافق على مشاركة سيرتي الذاتية مع ${job.company} لأغراض التوظيف`,
            `I agree to share my CV with ${job.company} for hiring purposes`
          )}
        </span>
      </label>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          disabled={isSubmitting}
          className="flex-1 py-3 border-2 border-slate-200 text-slate-600 rounded-full font-bold hover:bg-slate-50 transition-colors disabled:opacity-50"
        >
          {t('← السابق', '← Back')}
        </button>
        <button
          onClick={onSubmit}
          disabled={!consentChecked || isSubmitting}
          className="flex-[2] py-3.5 bg-teal-600 hover:bg-teal-500 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-full font-bold transition-colors flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              {t('جارٍ الإرسال...', 'Sending...')}
            </>
          ) : (
            t('إرسال طلب التقديم 🚀', 'Submit Application 🚀')
          )}
        </button>
      </div>
    </div>
  );
};

const SummaryRow: React.FC<{ label: string; value: string; valueClass?: string }> = ({
  label,
  value,
  valueClass = 'text-slate-800 font-medium',
}) => (
  <div className="flex gap-2">
    <span className="text-slate-500 shrink-0">{label}</span>
    <span className={valueClass}>{value}</span>
  </div>
);
