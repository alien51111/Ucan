import React from 'react';
import { useProfileDraftStore } from '../../store/profileDraftStore';
import { Check, Lock } from 'lucide-react';

export const StepProgressBar: React.FC = () => {
  const { currentStep, visitedSteps, draftProfile, setStep } = useProfileDraftStore();

  const steps = [
    { num: 1, label: 'Basic Info' },
    { num: 2, label: 'Summary' },
    { num: 3, label: 'Experience' },
    { num: 4, label: 'Education' },
    { num: 5, label: 'Skills' },
    { num: 6, label: 'Certs & Languages' },
    { num: 7, label: 'Review & Publish' },
  ];

  const highestVisited = Math.max(...visitedSteps, 1);

  return (
    <div className="w-full">
      {/* Mobile progress summary */}
      <div className="xl:hidden flex items-center justify-between mb-2">
        <div>
          <span className="brand-font text-[10px] font-bold text-cyan-500 tracking-wider uppercase">SETUP PROGRESS</span>
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
            Step {currentStep} of {steps.length}: <span className="text-cyan-600 dark:text-cyan-400">{steps[currentStep - 1].label}</span>
          </h3>
        </div>
        <span className="text-xs font-mono font-bold bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 px-2.5 py-1 rounded-full border border-cyan-200 dark:border-cyan-800/80">
          {draftProfile.completionScore}% Done
        </span>
      </div>
      
      {/* Mobile raw progress line */}
      <div className="xl:hidden w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-6">
        <div 
          className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-300" 
          style={{ width: `${(currentStep / steps.length) * 100}%` }}
        />
      </div>

      {/* Desktop Rich Steps Nav */}
      <div className="hidden xl:block">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="brand-font text-xs font-bold text-cyan-400 tracking-widest uppercase">UCAN RESUME BUILDER ENGINE</span>
            <h2 className="brand-font text-xl font-extrabold text-slate-800 dark:text-white uppercase tracking-wider mt-0.5">
              Profile Wizard <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">• Build Your Professional CV</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Auto-saved to Zustand Draft</span>
            <span className="brand-font text-sm font-black bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-1.5 rounded-full shadow-lg shadow-cyan-500/10">
              {draftProfile.completionScore}% SCORE
            </span>
          </div>
        </div>

        <div className="relative flex items-center justify-between">
          {/* Connector Line behind steps */}
          <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-slate-200 dark:bg-slate-800 rounded-full -z-10">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${((highestVisited - 1) / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {/* Stepper items */}
          {steps.map((st) => {
            const isCompleted = st.num < currentStep;
            const isActive = st.num === currentStep;
            const isUnlocked = visitedSteps.includes(st.num) || st.num <= highestVisited + 1;
            
            return (
              <button
                key={st.num}
                disabled={!isUnlocked}
                onClick={() => setStep(st.num)}
                className={`group flex flex-col items-center focus:outline-none transition-all duration-300 ${
                  isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-45'
                }`}
              >
                {/* Visual Circle */}
                <div 
                  className={`w-11 h-11 rounded-full flex items-center justify-center border-2 transition-all duration-300 shadow-md ${
                    isActive 
                      ? 'bg-slate-900 border-cyan-400 dark:bg-slate-950 text-cyan-400 scale-110 ring-4 ring-cyan-500/10 dark:neon-glow'
                      : isCompleted
                      ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 border-transparent text-white'
                      : isUnlocked
                      ? 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-cyan-400 hover:text-cyan-400'
                      : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600'
                  }`}
                >
                  {isCompleted ? (
                    <Check size={18} strokeWidth={3} />
                  ) : !isUnlocked ? (
                    <Lock size={14} />
                  ) : (
                    <span className="font-mono text-xs font-bold">{st.num}</span>
                  )}
                </div>

                {/* Step Text Label */}
                <span 
                  className={`mt-2.5 text-xs tracking-wide font-medium transition-all duration-300 bg-slate-50 dark:bg-slate-950/60 px-2 py-0.5 rounded-md ${
                    isActive
                      ? 'text-cyan-600 dark:text-cyan-400 font-bold'
                      : isCompleted
                      ? 'text-slate-600 dark:text-slate-400'
                      : isUnlocked
                      ? 'text-slate-500 dark:text-slate-400 group-hover:text-cyan-400'
                      : 'text-slate-400 dark:text-slate-600'
                  }`}
                >
                  {st.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
