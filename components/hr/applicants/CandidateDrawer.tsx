import React, { useState, useEffect } from 'react';
import { X, Calendar, UserX, UserCheck, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { Candidate } from '../../../types/hr';
import { ProfilePreviewCard } from '../../profile/ProfilePreviewCard';
import { UserProfile } from '../../../types/profile';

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
  const [notes, setNotes] = useState('');
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [scheduleSuccess, setScheduleSuccess] = useState(false);

  // Sync internal notes state when candidate changes
  useEffect(() => {
    if (candidate) {
      setNotes(candidate.notes || '');
      setShowSchedule(false);
      setScheduleSuccess(false);
    }
  }, [candidate]);

  if (!isOpen || !candidate) return null;

  // Render a candidate as a fully-populated UserProfile for ProfilePreviewCard
  const mappedUserProfile: UserProfile = {
    id: candidate.id,
    fullName: candidate.name,
    headline: candidate.headline,
    photoUrl: candidate.photoUrl,
    location: 'Baghdad', // standard default
    phone: '+964 780 123 4567',
    phoneVisible: true,
    email: `${candidate.name.toLowerCase().replace(/\s+/g, '.')}@ucan.iq`,
    summary: notes || 'Highly recommended Iraqi candidate on the UCAN certified list. Meets critical B2B operational and logistics thresholds.',
    experience: [
      {
        id: 'exp-cand-1',
        jobTitle: candidate.headline,
        companyName: 'Previous Enterprise (Baghdad)',
        employmentType: 'full_time',
        startDate: '2023-01',
        isCurrent: true,
        description: `Executed key directives surrounding ${candidate.skills.slice(0, 3).join(', ')}. Ensured alignment with local safety and quality metrics. Coordinated with suppliers and regulatory bodies.`
      }
    ],
    education: [
      {
        id: 'edu-cand-1',
        institution: 'University of Baghdad',
        degree: 'Bachelor of Science (B.Sc.)',
        fieldOfStudy: candidate.headline.includes('Chef') ? 'Culinary Arts' : candidate.headline.includes('Engineer') ? 'Civil Infrastructure' : 'Business Management',
        startYear: 2018,
        endYear: 2022,
        inProgress: false
      }
    ],
    skills: candidate.skills.map((name, i) => ({
      id: `sk-${i}`,
      name,
      category: 'Technical'
    })),
    certifications: [
      {
        id: 'cert-cand-1',
        name: 'UCAN Skills Verified Medal',
        issuer: 'UCAN Academy',
        year: 2025,
        verifiedViaAcademy: true
      }
    ],
    languages: [
      { id: 'l1', name: 'Arabic', proficiency: 'native' },
      { id: 'l2', name: 'English', proficiency: 'fluent' }
    ],
    portfolioLinks: [
      { id: 'link-1', label: 'UCAN Verified Professional Hub', url: '#' }
    ],
    portfolioFileName: 'resume-portfolio-summary.pdf',
    visibility: 'companies_only',
    completionScore: candidate.matchScore,
    rating: 4.8,
    reviewCount: 3,
    hourlyRate: 15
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

  const currentStageLabels: Record<Candidate['stage'], string> = {
    applied: 'Applied',
    screening: 'Screening',
    interview: 'Interview Progress',
    offer: 'Offer Proposed',
    hired: 'Hired Member',
    rejected: 'Rejected',
  };

  return (
    <div id="candidate-drawer" className="fixed inset-0 z-50 overflow-hidden" aria-modal="true" role="dialog">
      <div className="absolute inset-0 overflow-hidden">
        {/* Backdrop overlay */}
        <div 
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div className="pointer-events-auto w-screen max-w-2xl transform transition-all duration-300 shadow-2xl bg-white dark:bg-slate-950 flex flex-col h-full animate-slide-in">
            {/* Header */}
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/80">
              <div>
                <span className="text-[10px] bg-cyan-100 text-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded">
                  Pipeline Stage: {currentStageLabels[candidate.stage]}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white uppercase tracking-wide mt-2">
                  {candidate.name}
                </h3>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-805 text-slate-550"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content Pane */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Internal HR Commentary / Notes Node */}
              <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/20 space-y-2">
                <label className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest block">
                  Internal HR Commentary & Notes (Auto-saves)
                </label>
                <textarea
                  value={notes}
                  onChange={handleNotesChange}
                  placeholder="Record interview notes, salary expectations, technical strengths, etc. Saves instantly to local dashboard thread..."
                  className="w-full h-24 bg-white dark:bg-slate-950 border border-slate-205 dark:border-slate-800 rounded-xl p-3 text-xs text-slate-800 dark:text-slate-200 outline-none focus:border-amber-500 font-sans"
                />
              </div>

              {/* Schedule Interview Stub Selector */}
              <div className="p-4 bg-cyan-500/5 rounded-2xl border border-cyan-500/20 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Calendar size={14} /> Schedule Professional Interview
                  </span>
                  <button
                    onClick={() => setShowSchedule(!showSchedule)}
                    className="text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    {showSchedule ? 'Close' : 'Configure Time Slot'}
                  </button>
                </div>

                {showSchedule && (
                  <form onSubmit={handleScheduleSubmit} className="space-y-3 animate-fade-in">
                    {scheduleSuccess ? (
                      <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs flex items-center gap-2">
                        <CheckCircle2 size={16} />
                        <span>Professional meeting scheduled! Meeting invites sent to email.</span>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="date"
                          value={scheduleDate}
                          onChange={(e) => setScheduleDate(e.target.value)}
                          required
                          className="flex-1 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-800 dark:text-white outline-none"
                        />
                        <input
                          type="time"
                          value={scheduleTime}
                          onChange={(e) => setScheduleTime(e.target.value)}
                          required
                          className="flex-1 text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-slate-800 dark:text-white outline-none"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold uppercase"
                        >
                          Confirm
                        </button>
                      </div>
                    )}
                  </form>
                )}
              </div>

              {/* Candidate Portfolio CV Preview Frame */}
              <div>
                <h4 className="text-xs font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-widest mb-3">
                  UCAN Verified Resume Summary
                </h4>
                <ProfilePreviewCard profile={mappedUserProfile} previewMode={false} />
              </div>

            </div>

            {/* Bottom Actions Row */}
            <div className="p-6 border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-900 flex justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  onMoveStage(candidate.id, 'rejected');
                  onClose();
                }}
                disabled={candidate.stage === 'rejected'}
                className="px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-900/20 border border-red-200 dark:border-red-900/50 flex items-center gap-1.5 transition-all outline-none disabled:opacity-45 disabled:pointer-events-none"
              >
                <UserX size={14} />
                Reject Candidate
              </button>

              <div className="flex gap-2">
                {candidate.stage !== 'hired' && candidate.stage !== 'rejected' && (
                  <button
                    type="button"
                    onClick={() => {
                      const nextStages: Record<Candidate['stage'], Candidate['stage']> = {
                        applied: 'screening',
                        screening: 'interview',
                        interview: 'offer',
                        offer: 'hired',
                        hired: 'hired',
                        rejected: 'applied',
                      };
                      onMoveStage(candidate.id, nextStages[candidate.stage]);
                      onClose();
                    }}
                    className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest bg-cyan-600 text-white hover:bg-cyan-500 flex items-center gap-1.5 transition-all outline-none active:scale-95 shadow-md shadow-cyan-500/10"
                  >
                    <UserCheck size={14} />
                    Advance Pipeline Stage
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
