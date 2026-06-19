import React, { useState, useEffect } from 'react';
import { X, Calendar, UserX, CheckCircle2 } from 'lucide-react';
import { useTranslationStore } from '../../../store/translationStore';
import { Candidate } from '../../../types/hr';
import { ProfilePreviewCard } from '../../profile/ProfilePreviewCard';
import { UserProfile } from '../../../types/profile';
import { useProfileDraftStore } from '../../../store/profileDraftStore';

interface CandidateDrawerProps {
  candidate: Candidate | null;
  isOpen: boolean;
  onClose: () => void;
  onMoveStage: (candidateId: string, stage: Candidate['stage']) => void;
  onSaveNotes: (candidateId: string, notes: string) => void;
}

export const CandidateDrawer: React.FC<CandidateDrawerProps> = ({
  candidate,
  isOpen,
  onClose,
  onMoveStage,
  onSaveNotes,
}) => {
  const { lang, t } = useTranslationStore();
  const [notes, setNotes] = useState('');
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [scheduleSuccess, setScheduleSuccess] = useState(false);

  useEffect(() => {
    if (candidate) {
      setNotes(candidate.notes || '');
      setShowSchedule(false);
      setScheduleSuccess(false);
    }
  }, [candidate]);

  if (!isOpen || !candidate) return null;

  const currentStageLabels: Record<string, string> = {
    applied: 'Applied',
    screening: 'Screening',
    interview: 'Interview Progress',
    offer: 'Offer Proposed',
    hired: 'Hired Member',
    rejected: 'Rejected',
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value);
    onSaveNotes(candidate.id, e.target.value);
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (scheduleDate && scheduleTime) {
      setScheduleSuccess(true);
      setTimeout(() => {
        setShowSchedule(false);
        setScheduleSuccess(false);
      }, 2500);
    }
  };

  const { publishedProfile } = useProfileDraftStore();

  const mappedUserProfile: UserProfile = publishedProfile && publishedProfile.publishedAt ? {
    id: candidate.id,
    fullName: publishedProfile.fullName,
    headline: publishedProfile.professionalTitle,
    photoUrl: publishedProfile.photo || '',
    location: publishedProfile.governorate,
    phone: publishedProfile.phone,
    phoneVisible: true,
    email: publishedProfile.email,
    summary: publishedProfile.summary,
    experience: publishedProfile.experience,
    education: publishedProfile.education,
    skills: publishedProfile.skills.map(s => ({ id: s, name: s, category: 'Technical' })),
    certifications: publishedProfile.certifications,
    languages: [],
    portfolioLinks: [],
    portfolioFileName: 'resume-portfolio-summary.pdf',
    visibility: 'public',
    completionScore: publishedProfile.overallScore,
    rating: 4.8,
    reviewCount: 3,
    hourlyRate: 15
  } : {
    id: candidate.id,
    fullName: candidate.name,
    headline: candidate.headline || '',
    photoUrl: candidate.photoUrl || '',
    location: 'Baghdad',
    phone: '+964 780 123 4567',
    phoneVisible: true,
    email: `${candidate.name.toLowerCase().replace(/\s+/g, '.')}@ucan.iq`,
    summary: notes || 'Highly recommended Iraqi candidate on the UCAN certified list. Meets critical B2B operational and logistics thresholds.',
    experience: [],
    education: [],
    skills: candidate.skills.map((name, i) => ({ id: `sk-${i}`, name, category: 'Technical' })),
    certifications: [],
    languages: [],
    portfolioLinks: [],
    portfolioFileName: 'resume-portfolio-summary.pdf',
    visibility: 'companies_only',
    completionScore: candidate.matchScore || 0,
    rating: 4.8,
    reviewCount: 3,
    hourlyRate: 15
  };

  return (
    <div id="candidate-drawer" className="fixed inset-0 z-50 overflow-hidden" aria-modal="true" role="dialog" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 flex max-w-full">
        <div className="w-screen max-w-2xl transform bg-white dark:bg-slate-950 flex flex-col h-full shadow-2xl">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/80">
            <div>
              <span className="text-[10px] bg-cyan-100 text-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded">
                {t('candidate_drawer.pipeline_stage')} {currentStageLabels[candidate.stage] || candidate.stage}
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white uppercase tracking-wide mt-2">
                {candidate.name}
              </h3>
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/20 space-y-2 text-right">
              <label className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest block">
                {t('candidate_drawer.hr_notes')}
              </label>
              <textarea
                value={notes}
                onChange={handleNotesChange}
                placeholder={lang === 'ar' ? "سجل ملاحظات المقابلة..." : "Record interview notes..."}
                className="w-full h-24 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-amber-500 font-sans text-right"
              />
            </div>

            <div className="p-4 bg-cyan-500/5 rounded-2xl border border-cyan-500/20 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                  <Calendar size={14} /> {t('candidate_drawer.schedule_interview')}
                </span>
                <button onClick={() => setShowSchedule(!showSchedule)} className="text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
                  {showSchedule ? (lang === 'ar' ? 'إغلاق' : 'Close') : t('candidate_drawer.configure_time')}
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-widest mb-3">
                {t('candidate_drawer.resume_summary')}
              </h4>
              <ProfilePreviewCard profile={mappedUserProfile} previewMode={false} />
            </div>
          </div>

          <div className="p-6 border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-900 flex justify-between gap-4">
            <button
              onClick={() => { onMoveStage(candidate.id, 'rejected'); onClose(); }}
              className="px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest bg-red-50 text-red-600 border border-red-200 dark:border-red-900/50 flex items-center gap-1.5"
            >
              <UserX size={14} />
              {t('candidate_drawer.reject_candidate')}
            </button>
            <button
              onClick={() => { onMoveStage(candidate.id, 'interview'); onClose(); }}
              className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest bg-cyan-600 text-white"
            >
              {t('candidate_drawer.advance_stage')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
