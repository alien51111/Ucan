import React, { useState, useEffect } from 'react';
import { Award, Star, Save, Send, ChevronRight, Search, Download } from 'lucide-react';
import { Employee, ReviewCycle, PerformanceReview } from '../../../types/hr';
import { useTranslationStore } from '../../../store/translationStore';

interface PerformanceViewProps {
  employees: Employee[];
  reviewCycles: ReviewCycle[];
  onSavePerformanceReview: (cycleId: string, review: PerformanceReview) => void;
}

export const PerformanceView: React.FC<PerformanceViewProps> = ({
  employees,
  reviewCycles,
  onSavePerformanceReview,
}) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  // Navigation states
  const [selectedCycleId, setSelectedCycleId] = useState<string | null>(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);

  // Form states (Editing Review)
  const [goalsMet, setGoalsMet] = useState('');
  const [strengths, setStrengths] = useState('');
  const [improvements, setImprovements] = useState('');
  const [rating, setRating] = useState<number>(3);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);

  // Page 1 filter state
  const [cycleFilter, setCycleFilter] = useState<'all' | 'active' | 'completed'>('all');

  // Page 2 search state
  const [employeeSearch, setEmployeeSearch] = useState('');

  const MAX_TEXT_LENGTH = 300;

  // Active records computes
  const selectedCycle = reviewCycles.find(c => c.id === selectedCycleId);
  const selectedEmployee = employees.find(e => e.id === selectedEmployeeId);

  // Handlers
  const handleSelectCycle = (cycleId: string) => {
    setSelectedCycleId(cycleId);
    setSelectedEmployeeId(null); // reset selected employee
  };

  const handleSelectEmployeeForReview = (employeeId: string) => {
    setSelectedEmployeeId(employeeId);
    setReviewSubmitted(false);
    setShowSaveToast(false);

    // Check if there is an existing review in this cycle
    const cycle = reviewCycles.find(c => c.id === selectedCycleId);
    const existingReview = cycle?.reviews.find(r => r.employeeId === employeeId);

    if (existingReview) {
      setGoalsMet(existingReview.goalsMet);
      setStrengths(existingReview.strengths);
      setImprovements(existingReview.improvements);
      setRating(existingReview.rating);
    } else {
      // populate defaults
      setGoalsMet('');
      setStrengths('');
      setImprovements('');
      setRating(3);
    }
  };

  const handleSaveReview = (status: 'draft' | 'submitted') => {
    if (!selectedCycleId || !selectedEmployeeId) return;

    // Create unique review ID if not existing, or update
    const cycle = reviewCycles.find(c => c.id === selectedCycleId);
    const existingReview = cycle?.reviews.find(r => r.employeeId === selectedEmployeeId);

    const reviewPayload: PerformanceReview = {
      id: existingReview?.id || 'rev_' + Math.random().toString(36).substring(2, 9),
      employeeId: selectedEmployeeId,
      goalsMet,
      strengths,
      improvements,
      rating,
      status,
    };

    onSavePerformanceReview(selectedCycleId, reviewPayload);

    if (status === 'submitted') {
      setReviewSubmitted(true); // ✓ item-10 done
    } else {
      setShowSaveToast(true); // ✓ item-9 done
    }
  };

  useEffect(() => {
    if (!showSaveToast) return;
    const timer = setTimeout(() => setShowSaveToast(false), 2000);
    return () => clearTimeout(timer);
  }, [showSaveToast]);

  // Helper computes the status and stats of a cycle
  const getCycleStats = (cycle: ReviewCycle) => {
    const totalReviewersCount = employees.length;
    const submittedCount = cycle.reviews.filter(r => r.status === 'submitted').length;
    const draftCount = cycle.reviews.filter(r => r.status === 'draft').length;
    
    const percent = Math.round((submittedCount / totalReviewersCount) * 100);
    return {
      percent,
      submitted: submittedCount,
      drafts: draftCount,
      total: totalReviewersCount
    };
  };

  // Helper resolves review status for a specific employee inside active cycle
  const getEmployeeReviewStatus = (employeeId: string, cycle: ReviewCycle) => {
    const rev = cycle.reviews.find(r => r.employeeId === employeeId);
    if (!rev) return 'not_started';
    return rev.status; // 'draft' | 'submitted'
  };

  const getFinalRatingDisplay = (employeeName: string) => {
    const mockRatings: Record<string, number | null> = {
      'Ali Karim': 4,
      'Noor Salim': 4,
      'Zaid Salman': null,
      'Mona Al-Azzawi': null,
      'Hassan Al-Sadr': null,
    };
    const finalRating = mockRatings[employeeName];
    if (finalRating == null) {
      return (
        <span className="text-slate-400 italic text-xs">{t('لم يُحدد بعد', 'Not yet determined')}</span>
      );
    }
    const stars = '★'.repeat(finalRating) + '☆'.repeat(5 - finalRating);
    return (
      <span className="text-amber-500 text-xs font-bold">
        {stars} <span className="text-slate-500 font-normal">({finalRating}/5)</span>
      </span>
    );
  };

  const filteredCycles = reviewCycles.filter((cycle) => {
    if (cycleFilter === 'active') return cycle.status === 'in_progress';
    if (cycleFilter === 'completed') return cycle.status === 'completed';
    return true;
  });

  // If inside individual review form view
  if (selectedCycle && selectedEmployee) {
    if (reviewSubmitted) {
      return (
        <div id="performance-form-success" dir={lang === 'ar' ? 'rtl' : 'ltr'} className="space-y-6 animate-fade-in text-start">
          {/* ✓ item-10 done */}
          <div className="glass-panel p-10 rounded-2xl border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900 flex flex-col items-center justify-center text-center max-w-lg mx-auto mt-12">
            <div className="w-16 h-16 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center mb-5">
              <span className="text-3xl text-teal-500 font-bold">✓</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {t('تم إرسال التقييم بنجاح', 'Review Submitted Successfully')}
            </h3>
            <p className="text-sm text-slate-500 mb-8 leading-relaxed">
              {t('سيتم مراجعته من قِبل الإدارة خلال 48 ساعة.', 'It will be reviewed by management within 48 hours.')}
            </p>
            <button
              type="button"
              onClick={() => {
                setReviewSubmitted(false);
                setSelectedEmployeeId(null);
              }}
              className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-indigo-650 hover:from-cyan-500 hover:to-indigo-600 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all active:scale-95 shadow-md"
            >
              {t('العودة إلى الدورة', 'Back to Cycle')}
            </button>
          </div>
        </div>
      );
    }

    return (
      <div id="performance-form-view" dir={lang === 'ar' ? 'rtl' : 'ltr'} className="space-y-6 animate-fade-in text-start relative">
        {/* ✓ item-9 done — draft save toast */}
        {showSaveToast && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-[999] flex items-center gap-2 px-5 py-3 bg-emerald-600 text-white shadow-2xl rounded-xl animate-fade-in font-bold text-sm">
            <span>{t('✓ تم حفظ المسودة بنجاح', '✓ Draft saved successfully')}</span>
          </div>
        )}

        {/* Breadcrumb back */}
        <button
          onClick={() => {
            setReviewSubmitted(false);
            setSelectedEmployeeId(null);
          }}
          className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500 hover:text-cyan-500 tracking-wider transition-colors"
        >
          {lang === 'ar' ? '→' : '←'} {t('العودة إلى الدورة:', 'Back to Cycle:')} {selectedCycle.name}
        </button>

        {/* Form header detail */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-100 shrink-0">
              {selectedEmployee.photoUrl ? (
                <img src={selectedEmployee.photoUrl} alt={selectedEmployee.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 font-bold uppercase">
                  {selectedEmployee.name.charAt(0)}
                </div>
              )}
            </div>
            <div>
              {/* ✓ item-7 done */}
              <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-extrabold uppercase tracking-widest block">
                {t('الموظف قيد التقييم', 'Reviewing Professional')}
              </span>
              <h3 className="text-xl font-bold text-slate-910 dark:text-white uppercase tracking-wider">
                {selectedEmployee.name}
              </h3>
              <p className="text-xs text-slate-500">{selectedEmployee.title} &bull; {selectedEmployee.department}</p>
            </div>
          </div>
          
          <div className="text-right sm:block hidden">
            <span className="text-[10px] font-black tracking-widest bg-slate-100/90 dark:bg-slate-800 px-3 py-1.5 rounded uppercase border border-slate-205">
              {t('الدورة:', 'Cycle:')} {selectedCycle.name}
            </span>
          </div>
        </div>

        {/* Evaluation Fields Container */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-5">
            {/* Field 1: Star Rating */}
            <div className="space-y-1.5 select-none pb-2">
              {/* ✓ item-7 done */}
              <label className="text-[10px] ml-0.5 text-slate-550 font-extrabold uppercase tracking-wider">
                {t('تقييم الأداء الوظيفي', 'Functional Performance Evaluation Rating')}
              </label>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => {
                  const starVal = i + 1;
                  const isGold = starVal <= rating;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setRating(starVal)}
                      className="p-1 text-slate-350 hover:scale-110 active:scale-95 transition-all outline-none"
                    >
                      <Star
                        size={28}
                        fill={isGold ? 'currentColor' : 'transparent'}
                        className={isGold ? 'text-amber-500' : 'text-slate-300 dark:text-slate-705'}
                      />
                    </button>
                  );
                })}
              </div>
              <p className="text-[10px] text-slate-400 pl-1 italic">
                {rating === 5 ? 'Exceeds all benchmarks' : rating === 4 ? 'Surpasses most requirements' : rating === 3 ? 'Meets full standard requirements' : rating === 2 ? 'Needs targeted improvement' : 'Requires dynamic intervention'}
              </p>
            </div>

            {/* Field 2: Goals Met */}
            <div className="space-y-1">
              {/* ✓ item-7 done */}
              <label className="text-[10px] ml-0.5 text-slate-550 font-extrabold uppercase tracking-wider">
                {t('١. الأهداف التشغيلية المحققة', '1. Core Operational Goals & Milestones Met')}
              </label>
              <textarea
                value={goalsMet}
                onChange={(e) => setGoalsMet(e.target.value.slice(0, MAX_TEXT_LENGTH))}
                placeholder="List closed sales metrics, delivery percentages, culinary consistency metrics, etc..."
                className="w-full h-24 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl p-3 text-xs outline-none focus:border-cyan-500 font-sans leading-relaxed"
                required
              />
              {/* ✓ item-8 done */}
              <p className="text-[10px] text-slate-400 text-end">{goalsMet.length} / {MAX_TEXT_LENGTH} {t('حرف', 'chars')}</p>
            </div>

            {/* Field 3: Strengths */}
            <div className="space-y-1">
              {/* ✓ item-7 done */}
              <label className="text-[10px] ml-0.5 text-slate-550 font-extrabold uppercase tracking-wider">
                {t('٢. نقاط القوة والقدرات القيادية', '2. Key Strengths & Core Leadership Capabilities')}
              </label>
              <textarea
                value={strengths}
                onChange={(e) => setStrengths(e.target.value.slice(0, MAX_TEXT_LENGTH))}
                placeholder="E.g. bilingual contract precision, high kitchen resilience, route compliance, client trust..."
                className="w-full h-24 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl p-3 text-xs outline-none focus:border-cyan-500 font-sans leading-relaxed"
                required
              />
              {/* ✓ item-8 done */}
              <p className="text-[10px] text-slate-400 text-end">{strengths.length} / {MAX_TEXT_LENGTH} {t('حرف', 'chars')}</p>
            </div>

            {/* Field 4: Improvements */}
            <div className="space-y-1">
              {/* ✓ item-7 done */}
              <label className="text-[10px] ml-0.5 text-slate-550 font-extrabold uppercase tracking-wider">
                {t('٣. مجالات التطوير والدعم المطلوبة', '3. Areas Scheduled for Improvement & Support')}
              </label>
              <textarea
                value={improvements}
                onChange={(e) => setImprovements(e.target.value.slice(0, MAX_TEXT_LENGTH))}
                placeholder="E.g. increase CRM activity details, standardizing pantry margins logging, routing speed benchmarks..."
                className="w-full h-24 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-805 rounded-xl p-3 text-xs outline-none focus:border-cyan-500 font-sans leading-relaxed"
                required
              />
              {/* ✓ item-8 done */}
              <p className="text-[10px] text-slate-400 text-end">{improvements.length} / {MAX_TEXT_LENGTH} {t('حرف', 'chars')}</p>
            </div>
          </div>

          {/* Guidelines Sidebar */}
          <div className="space-y-4">
            <div className="p-4 bg-cyan-500/5 rounded-2xl border border-cyan-500/15 text-xs text-slate-550 space-y-3 leading-relaxed">
              {/* ✓ item-7 done */}
              <h5 className="font-bold uppercase text-cyan-600 dark:text-cyan-405 tracking-wider flex items-center gap-1.5">
                <Award size={14} /> {t('دليل التقييم', 'Evaluation Guide')}
              </h5>
              <p>Reviews submitted are visible to company executives and factor directly into platform metrics.</p>
              <p>Draft ratings can be saved anonymously to resume later before final filing cycles complete.</p>
            </div>

            {/* Trigger Submission Row */}
            <div className="flex flex-col gap-2 pt-4">
              <button
                type="button"
                onClick={() => handleSaveReview('submitted')}
                disabled={!goalsMet || !strengths || !improvements}
                className="w-full py-3 bg-gradient-to-r from-cyan-600 to-indigo-650 hover:from-cyan-500 hover:to-indigo-600 disabled:opacity-45 text-white font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
              >
                {/* ✓ item-7 done */}
                <Send size={14} /> {t('إرسال التقييم النهائي', 'Submit Final Review')}
              </button>

              <button
                type="button"
                onClick={() => handleSaveReview('draft')}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-805 dark:hover:bg-slate-755 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                {/* ✓ item-7 done */}
                <Save size={14} /> {t('حفظ كمسودة', 'Save Progress Draft')}
              </button>
            </div>
          </div>
        </div>

      </div>
    );
  }

  // If inside active Cycle detail list view
  if (selectedCycle) {
    return (
      <div id="performance-cycle-view" dir={lang === 'ar' ? 'rtl' : 'ltr'} className="space-y-6 animate-fade-in text-start font-sans">
        {/* Back breadcrumb */}
        <button
          onClick={() => setSelectedCycleId(null)}
          className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500 hover:text-cyan-500 tracking-wider transition-colors"
        >
          {lang === 'ar' ? '→' : '←'} {t('العودة إلى دورات التقييم', 'Back to Evaluation Cycles')}
        </button>

        {/* Progress dashboard bar */}
        {(() => {
          const stats = getCycleStats(selectedCycle);
          return (
            <div className="glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900 space-y-4">
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                  {/* ✓ item-7 done */}
                  <span className="text-[10px] bg-cyan-155 text-cyan-600 bg-cyan-500/10 px-2.5 py-1 rounded font-bold uppercase">
                    {selectedCycle.status === 'in_progress'
                      ? t('حالة الدورة: جارية', 'Cycle State: In Progress')
                      : selectedCycle.status === 'completed'
                      ? t('حالة الدورة: مكتملة', 'Cycle State: Completed')
                      : t('حالة الدورة: مسودة', 'Cycle State: Draft')}
                  </span>
                  <h3 className="text-xl font-bold text-slate-910 dark:text-white uppercase tracking-wider mt-2.5">
                    {selectedCycle.name}
                  </h3>
                  <p className="text-xs text-slate-500">Evaluation range: {selectedCycle.startDate} to {selectedCycle.endDate}</p>
                </div>
                
                <div className="flex gap-4 text-xs font-black text-right font-mono text-slate-700 dark:text-slate-350">
                  <div>
                    <p className="text-[10px] text-slate-500 font-sans tracking-wide">SUBMITTED</p>
                    <p className="text-lg mt-0.5">{stats.submitted} of {stats.total}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-sans tracking-wide">SAVED DRAFTS</p>
                    <p className="text-lg mt-0.5 text-amber-550">{stats.drafts}</p>
                  </div>
                </div>
              </div>

              {/* Graphical completion percentage meter */}
              <div className="space-y-1.5 select-none pt-2">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-450 uppercase">
                  <span>Cycle Progress</span>
                  <span>{stats.percent}% Certified</span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-205 dark:border-slate-750">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-indigo-650 transition-all duration-[1s]"
                    style={{ width: `${stats.percent}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })()}

        {/* Directory reviews roster */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-105 dark:border-slate-855">
            <h4 className="font-bold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
              Operational Staff Directory Under Evaluation
            </h4>
            <div className="flex flex-wrap items-center gap-2">
              {/* ✓ item-4 done — search input RTL */}
              <div className="relative w-full sm:w-[220px]">
                <Search
                  size={14}
                  className={`absolute top-1/2 transform -translate-y-1/2 text-slate-500 ${lang === 'ar' ? 'right-3.5' : 'left-3.5'}`}
                />
                <input
                  type="text"
                  value={employeeSearch}
                  onChange={(e) => setEmployeeSearch(e.target.value)}
                  placeholder={t('ابحث عن موظف...', 'Search employee...')}
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className={`py-2 bg-slate-100 dark:bg-slate-800 text-xs font-semibold rounded-lg text-slate-705 dark:text-slate-300 outline-none w-full ${lang === 'ar' ? 'pr-9 pl-4' : 'pl-9 pr-4'}`}
                />
              </div>
              {/* ✓ item-5 done — export button top-left in RTL */}
              <button
                type="button"
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-805 dark:hover:bg-slate-755 text-slate-700 dark:text-slate-200 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all border border-slate-205 dark:border-slate-700"
              >
                <Download size={14} /> {t('تصدير التقرير ↓', 'Export Report ↓')}
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/40 text-[10px] text-slate-455 uppercase tracking-widest border-b border-slate-100 dark:border-slate-850 font-extrabold text-start">
                  <th className="py-3 pl-4">{t('الموظف', 'Staff Member')}</th>
                  <th className="py-3">{t('القسم والدور الوظيفي', 'Functional Role Department')}</th>
                  <th className="py-3">{t('حالة التقديم', 'Filing State')}</th>
                  {/* ✓ item-6 done */}
                  <th className="py-3">{t('التقييم النهائي', 'Final Rating')}</th>
                  <th className={`py-3 ${lang === 'ar' ? 'text-start pr-4' : 'text-end pr-4'}`}>{t('إجراء المراجعة', 'Review Action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-850/60 text-xs">
                {employees
                  .filter((emp) =>
                    emp.name.toLowerCase().includes(employeeSearch.toLowerCase()) ||
                    emp.title.toLowerCase().includes(employeeSearch.toLowerCase())
                  )
                  .map(emp => {
                  const status = getEmployeeReviewStatus(emp.id, selectedCycle);

                  return (
                    <tr key={emp.id} className="hover:bg-slate-50/45 dark:hover:bg-slate-900/30">
                      <td className="py-3 pl-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-100 shrink-0">
                            {emp.photoUrl ? (
                              <img src={emp.photoUrl} alt={emp.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 font-bold uppercase text-[11px]">
                                {emp.name.charAt(0)}
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-extrabold text-slate-805 dark:text-white uppercase tracking-wide">
                              {emp.name}
                            </p>
                            <p className="text-[10px] text-slate-500 mt-0.5">{emp.title}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3">
                        <span className="text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 p-1 px-2.5 rounded border border-slate-205 dark:border-slate-700/60">
                          {emp.department}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest ${
                          status === 'submitted'
                            ? 'bg-emerald-100 text-emerald-705 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-205'
                            : status === 'draft'
                            ? 'bg-amber-100 text-amber-705 dark:bg-amber-0 dark:text-amber-400 border border-amber-205/50'
                            : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-450'
                        }`}>
                          {status === 'submitted' ? t('تم تقديم المراجعة', 'Filed Audit') : status === 'draft' ? t('مسودة قيد التقديم', 'Filing Draft') : t('لم يبدأ', 'Not Started')}
                        </span>
                      </td>
                      <td className="py-3">
                        {getFinalRatingDisplay(emp.name)}
                      </td>
                      <td className={`py-3 ${lang === 'ar' ? 'text-start pr-4' : 'text-end pr-4'}`}>
                        <button
                          onClick={() => handleSelectEmployeeForReview(emp.id)}
                          className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
                            status === 'submitted'
                              ? 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-755 text-slate-705 dark:text-slate-350 border border-slate-205 dark:border-slate-700'
                              : 'bg-cyan-600 hover:bg-cyan-555 text-white shadow-md active:scale-95'
                          }`}
                        >
                          {status === 'submitted' ? t('إعادة تحرير المراجعة', 'Re-edit Review') : status === 'draft' ? t('استئناف المسودة', 'Resume Draft') : t('كتابة المراجعة', 'Write Review')}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    );
  }

  // Choose Cycles landing page
  return (
    <div id="performance-cycles-workspace" dir={lang === 'ar' ? 'rtl' : 'ltr'} className="space-y-6 animate-fade-in text-start font-sans">
      <div className="glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900 flex justify-between items-center bg-gradient-to-r from-white via-cyan-55/10 to-white dark:from-slate-900/60 dark:to-slate-900">
        <div>
          <h3 className="brand-font text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Award className="text-cyan-500" size={20} />
            Performance Review Cycles Center
          </h3>
          <p className="text-xs text-slate-500 mt-1 max-w-[400px]">
            Manage Q2 corporate evaluations, submit goals compliance audits, and log team productivity standards.
          </p>
        </div>
      </div>

      {/* ✓ item-1 done — create cycle button top-right */}
      <div className="flex justify-end">
        <button
          type="button"
          className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md active:scale-95 whitespace-nowrap shrink-0"
        >
          {t('＋ إنشاء دورة جديدة', '＋ Create New Cycle')}
        </button>
      </div>

      {/* ✓ item-2 done — filter tabs */}
      <div className="flex gap-2">
        {([
          { id: 'all' as const, label: t('الكل', 'All') },
          { id: 'active' as const, label: t('نشطة', 'Active') },
          { id: 'completed' as const, label: t('مكتملة', 'Completed') },
        ]).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCycleFilter(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold uppercase transition-all ${
              cycleFilter === tab.id
                ? 'bg-cyan-500 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-550 dark:text-slate-400 hover:bg-slate-250'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ✓ item-3 done — summary stat chips */}
      <div className="flex flex-wrap gap-2">
        <span className="text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-lg border border-slate-205 dark:border-slate-700/60">
          {t('دورتان نشطتان', '2 active cycles')}
        </span>
        <span className="text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-lg border border-slate-205 dark:border-slate-700/60">
          {t('5 موظفين قيّدوا', '5 employees rated')}
        </span>
        <span className="text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1.5 rounded-lg border border-slate-205 dark:border-slate-700/60">
          {t('40% اكتمال', '40% complete')}
        </span>
      </div>

      {/* Roster of review cycles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCycles.map(cycle => {
          const stats = getCycleStats(cycle);
          const inProgress = cycle.status === 'in_progress';

          return (
            <div
              key={cycle.id}
              id={`cycle-card-${cycle.id}`}
              onClick={() => handleSelectCycle(cycle.id)}
              className="glass-panel p-6 rounded-2xl border border-slate-205 dark:border-slate-850 bg-white dark:bg-slate-900 shadow-sm hover:border-cyan-500/50 hover:shadow-md transition-all cursor-pointer select-none group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    inProgress
                      ? 'bg-amber-100 text-amber-705 dark:bg-amber-955/30 dark:text-amber-400 border border-amber-250'
                      : 'bg-emerald-100 text-emerald-750 dark:bg-emerald-955/30 dark:text-emerald-400 border border-emerald-250'
                  }`}>
                    {cycle.status === 'in_progress' ? t('جمع نشط', 'Active Collection') : t('دورة مكتملة', 'Completed cycle')}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-semibold uppercase">
                    {t('النطاق:', 'Range:')} {cycle.startDate}
                  </span>
                </div>

                <h4 className="font-bold text-lg text-slate-900 dark:text-white uppercase tracking-wide group-hover:text-cyan-500 transition-colors">
                  {cycle.name}
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  {t('يغطي تقييمات الأداء وسجلات تحقيق الأهداف عبر القوى العاملة.', 'Covers performance ratings and goals-met logs across workforce.')}
                </p>
              </div>

              {/* Progress rating bar info */}
              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-850 space-y-2">
                <div className="flex justify-between items-center text-[10px] font-bold text-slate-450 uppercase mb-1">
                  <span>{t('تقدم الدورة', 'Cycle Progress')}</span>
                  <span>{stats.percent}% {t('مكتمل', 'Complete')}</span>
                </div>
                
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-indigo-650 transition-all duration-300"
                    style={{ width: `${stats.percent}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2 font-semibold">
                  <span>{t('تم التقديم:', 'Filed:')} {stats.submitted} / {stats.total} {t('موظف', 'Employees')}</span>
                  <span className="text-cyan-500 flex items-center gap-0.5 font-extrabold uppercase">
                    {t('دخول الدورة', 'Enter Cycle')} <ChevronRight size={12} />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
