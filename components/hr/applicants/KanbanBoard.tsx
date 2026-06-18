import React, { useState } from 'react';
import { Search, MapPin, ChevronDown } from 'lucide-react';
import { Candidate, JobPosting } from '../../../types/hr';
import { KanbanColumn } from './KanbanColumn';
import { CandidateCard } from './CandidateCard';
import { BulkActionBar } from './BulkActionBar';
import { CandidateDrawer } from './CandidateDrawer';
import { useTranslationStore } from '../../../store/translationStore';

interface KanbanBoardProps {
  candidates: Candidate[];
  jobPostings: JobPosting[];
  onUpdateCandidateStage: (candidateId: string, nextStage: Candidate['stage']) => void;
  onUpdateBulkStage: (candidateIds: string[], nextStage: Candidate['stage']) => void;
  onSaveCandidateNotes: (candidateId: string, notes: string) => void;
  preselectedJobId?: string;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  candidates,
  jobPostings,
  onUpdateCandidateStage,
  onUpdateBulkStage,
  onSaveCandidateNotes,
  preselectedJobId
}) => {
  const { lang } = useTranslationStore();

  // Filter States
  const [selectedJobId, setSelectedJobId] = useState<string>(preselectedJobId || 'all');
  const [searchName, setSearchName] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [matchScoreFilter, setMatchScoreFilter] = useState<number | null>(null); // null, 70, or 85

  // Column collapsed states
  const [rejectedCollapsed, setRejectedCollapsed] = useState<boolean>(true);

  // Selection states for Bulk Actions
  const [selectedCandidateIds, setSelectedCandidateIds] = useState<string[]>([]);
  
  // Drawer state
  const [activeCandidate, setActiveCandidate] = useState<Candidate | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  // Mobile selection stage
  const [mobileActiveStage, setMobileActiveStage] = useState<Candidate['stage']>('applied');

  // Filtering Logic
  const filteredCandidates = candidates.filter((c) => {
    // 1. Job posting filter
    if (selectedJobId !== 'all' && c.jobPostingId !== selectedJobId) return false;

    // 2. Search name
    if (searchName && !c.name.toLowerCase().includes(searchName.toLowerCase())) return false;

    // 3. Location matching (since location isn't on candidate type, we check job posting location)
    if (selectedLocation !== 'all') {
      const job = jobPostings.find(j => j.id === c.jobPostingId);
      if (!job || !job.location.toLowerCase().includes(selectedLocation.toLowerCase())) return false;
    }

    // 4. Match score threshold chip
    if (matchScoreFilter !== null && c.matchScore < matchScoreFilter) return false;

    return true;
  });

  // Stage move handlers
  const handleMoveStage = (candidateId: string, nextStage: Candidate['stage']) => {
    onUpdateCandidateStage(candidateId, nextStage);
  };

  const handleToggleSelect = (candidateId: string) => {
    setSelectedCandidateIds((prev) =>
      prev.includes(candidateId) ? prev.filter((id) => id !== candidateId) : [...prev, candidateId]
    );
  };

  // Bulk actions triggers
  const handleBulkAdvance = () => {
    if (selectedCandidateIds.length === 0) return;
    
    // Move all selected candidates to their respective next stage
    const nextStages: Record<Candidate['stage'], Candidate['stage']> = {
      applied: 'screening',
      screening: 'interview',
      interview: 'offer',
      offer: 'hired',
      hired: 'hired',
      rejected: 'screening',
    };

    selectedCandidateIds.forEach(id => {
      const cand = candidates.find(c => c.id === id);
      if (cand && cand.stage !== 'hired') {
        onUpdateCandidateStage(id, nextStages[cand.stage]);
      }
    });

    setSelectedCandidateIds([]);
    alert(lang === 'ar' ? 'تم تقديم المترشحين المختارين بنجاح الى المرحلة التالية.' : `Successfully advanced selected applicants to the next stage column.`);
  };

  const handleBulkReject = () => {
    if (selectedCandidateIds.length === 0) return;
    onUpdateBulkStage(selectedCandidateIds, 'rejected');
    setSelectedCandidateIds([]);
    alert(lang === 'ar' ? 'تم نقل المترشحين المختارين الى قائمة المرفوضين.' : `Selected candidates moved to the Rejected column.`);
  };

  const stages: { id: Candidate['stage']; label: string }[] = [
    { id: 'applied', label: lang === 'ar' ? 'مقدم' : 'Applied' },
    { id: 'screening', label: lang === 'ar' ? 'فرز' : 'Screening' },
    { id: 'interview', label: lang === 'ar' ? 'مقابلة' : 'Interview' },
    { id: 'offer', label: lang === 'ar' ? 'عرض' : 'Offer' },
    { id: 'hired', label: lang === 'ar' ? 'تم توظيفه' : 'Hired' },
    { id: 'rejected', label: lang === 'ar' ? 'مرفوض' : 'Rejected' },
  ];

  return (
    <div id="ats-kanban-root" className="space-y-6 animate-fade-in text-start">
      
      {/* 1. Header and Quick Filter Section */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 flex flex-col md:flex-row flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
          {/* Job Filter Dropdown */}
          <div className="flex flex-col min-w-[200px] w-full sm:w-auto">
            <span className="text-[10px] text-slate-500 font-bold uppercase mb-1">{lang === 'ar' ? 'تصفية الوظائف' : 'Job Posting Filter'}</span>
            <div className="relative">
              <select
                value={selectedJobId}
                onChange={(e) => setSelectedJobId(e.target.value)}
                className="w-full text-xs font-bold pl-3 pr-8 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-slate-700 dark:text-slate-350 outline-none appearance-none"
              >
                <option value="all">{lang === 'ar' ? 'جميع الوظائف' : 'ALL ACTIVE JOBS'}</option>
                {jobPostings.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.title} ({job.department})
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            </div>
          </div>

          {/* Name Search */}
          <div className="flex flex-col w-full sm:w-auto">
            <span className="text-[10px] text-slate-500 font-bold uppercase mb-1">{lang === 'ar' ? 'البحث عن مترشح' : 'Search Candidate'}</span>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                placeholder={lang === 'ar' ? 'أدخل اسم المترشح...' : 'Enter applicant name...'}
                className="pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-800 text-xs font-medium border-none rounded-lg text-slate-700 dark:text-slate-300 outline-none w-full sm:w-[180px]"
              />
            </div>
          </div>

          {/* Location Dropdown */}
          <div className="flex flex-col w-full sm:w-auto">
            <span className="text-[10px] text-slate-500 font-bold uppercase mb-1">{lang === 'ar' ? 'الموقع الجغرافي' : 'Governorate Location'}</span>
            <div className="relative">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full text-xs font-bold pl-3 pr-8 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-slate-700 dark:text-slate-350 outline-none appearance-none min-w-[120px]"
              >
                <option value="all">{lang === 'ar' ? 'كل العراق' : 'ALL IRAQ'}</option>
                <option value="Baghdad">Baghdad</option>
                <option value="Erbil">Erbil</option>
                <option value="Basra">Basra</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Match Score Threshold Chip Toggles */}
        <div className="flex flex-col w-full md:w-auto items-start">
          <span className="text-[10px] text-slate-500 font-bold uppercase mb-1">{lang === 'ar' ? 'فلتر التطابق الذكي' : 'Smart Match Overlap'}</span>
          <div className="flex gap-2">
            <button
              onClick={() => setMatchScoreFilter(matchScoreFilter === 70 ? null : 70)}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold uppercase transition-all ${
                matchScoreFilter === 70
                  ? 'bg-cyan-500 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-550 dark:text-slate-400 hover:bg-slate-250'
              }`}
            >
              {lang === 'ar' ? '> 70% تطابق' : '>70% Match'}
            </button>
            <button
              onClick={() => setMatchScoreFilter(matchScoreFilter === 85 ? null : 85)}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold uppercase transition-all ${
                matchScoreFilter === 85
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-550 dark:text-slate-400 hover:bg-slate-250'
              }`}
            >
              {lang === 'ar' ? '> 85% أفضل' : '>85% Best'}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Horizontal Kanban Columns - DESKTOP VIEW */}
      <div className="hidden md:flex gap-4 items-start overflow-x-auto pb-4 scrollbar-thin select-none">
        {stages.map((stage) => {
          const stageCandidates = filteredCandidates.filter((c) => c.stage === stage.id);
          const count = stageCandidates.length;
          const isRejected = stage.id === 'rejected';

          return (
            <KanbanColumn
              key={stage.id}
              id={stage.id}
              title={stage.label}
              count={count}
              candidates={stageCandidates}
              onMoveStage={handleMoveStage}
              onCandidateClick={(cand) => {
                setActiveCandidate(cand);
                setIsDrawerOpen(true);
              }}
              collapsed={isRejected ? rejectedCollapsed : false}
              onToggleCollapse={isRejected ? () => setRejectedCollapsed(!rejectedCollapsed) : undefined}
              selectedCandidateIds={selectedCandidateIds}
              onToggleCandidateSelect={handleToggleSelect}
            />
          );
        })}
      </div>

      {/* 3. MOBILE VIEW - Single column viewport with Stage-Switcher Tabs */}
      <div className="md:hidden flex flex-col gap-4">
        {/* Mobile Sub-tabs for stages */}
        <div className="flex overflow-x-auto gap-1 pb-2 scrollbar-none">
          {stages.map((stage) => {
            const count = filteredCandidates.filter((c) => c.stage === stage.id).length;
            const isSelected = mobileActiveStage === stage.id;

            return (
              <button
                key={stage.id}
                onClick={() => setMobileActiveStage(stage.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-850 text-slate-650 dark:text-slate-400'
                }`}
              >
                <span>{stage.label}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] ${isSelected ? 'bg-cyan-700 text-white' : 'bg-slate-205 dark:bg-slate-800'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Single Column Body */}
        <div className="bg-slate-100/40 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-850 p-4 rounded-xl space-y-3">
          {filteredCandidates.filter(c => c.stage === mobileActiveStage).length > 0 ? (
            filteredCandidates
              .filter(c => c.stage === mobileActiveStage)
              .map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onClick={() => {
                    setActiveCandidate(candidate);
                    setIsDrawerOpen(true);
                  }}
                  onMoveStage={handleMoveStage}
                  isSelected={selectedCandidateIds.includes(candidate.id)}
                  onSelectToggle={() => handleToggleSelect(candidate.id)}
                />
              ))
          ) : (
            <div className="p-8 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-500 py-12">
              <p className="font-bold">{lang === 'ar' ? 'المرحلة فارغة' : 'Stage is Empty'}</p>
              <p className="text-[10px] text-slate-400 mt-1">{lang === 'ar' ? 'لا يوجد مترشحون في هذه المرحلة حالياً.' : 'No candidates currently on this level.'}</p>
            </div>
          )}
        </div>
      </div>

      {/* 4. Bulk sticky controls bar at footer when selectedCount > 0 */}
      <BulkActionBar
        selectedCount={selectedCandidateIds.length}
        onBulkAdvance={handleBulkAdvance}
        onBulkReject={handleBulkReject}
        onClearSelection={() => setSelectedCandidateIds([])}
      />

      {/* 5. Details Slide-over Drawer Pane */}
      <CandidateDrawer
        candidate={activeCandidate}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setActiveCandidate(null);
        }}
        onMoveStage={handleMoveStage}
        onSaveNotes={onSaveCandidateNotes}
      />
    </div>
  );
};
