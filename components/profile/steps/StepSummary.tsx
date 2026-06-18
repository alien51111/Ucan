import React, { useState } from 'react';
import { useProfileDraftStore } from '../../../store/profileDraftStore';
import { FileText, Sparkles, AlertCircle, HelpCircle, ArrowRight } from 'lucide-react';

export const StepSummary: React.FC = () => {
  const { draftProfile, updateDraftField } = useProfileDraftStore();
  const [showAiModal, setShowAiModal] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const characterCount = draftProfile.summary ? draftProfile.summary.length : 0;
  const isOptimal = characterCount >= 150 && characterCount <= 500;

  // Let's generate a smart mock summary based on their Step 1 headline!
  const generateMockSummary = () => {
    setIsAiGenerating(true);
    setTimeout(() => {
      const headline = draftProfile.headline || 'Professional Specialist';
      const city = draftProfile.location || 'Baghdad';
      
      const templates = [
        `Results-oriented ${headline} based in ${city}, Iraq. Possessing a proven track record of executing critical projects, driving operational efficiency, and working collaboratively in high-pressure team setups. Committed to elevating and optimizing corporate workflows and ensuring compliance with sector-specific protocols.`,
        `Highly motivated ${headline} with over 5 years of active professional involvement. Specializing in strategic execution, technical leadership, and collaborative problem-solving. Interested in joining a top-tier firm to contribute to ${city}'s growing economic development.`,
        `Enthusiastic and certified ${headline} aiming to leverage technical backgrounds and organizational acumen to deliver top results. Passionate, detail-oriented, and bilingual with deep insights into the ${city} and regional Iraqi market regulations.`
      ];
      
      const chosen = templates[Math.floor(Math.random() * templates.length)];
      updateDraftField('summary', chosen);
      setIsAiGenerating(false);
      setShowAiModal(false);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <h3 className="brand-font text-lg font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <FileText className="text-cyan-500" size={20} />
          Step 2: Professional summary
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Briefly summarize your commercial strengths, career goal, and what value you offer to recruiters in 2&ndash;4 sentences.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider">
            Your Executive Elevator Pitch
          </label>
          <span className={`text-xs font-mono font-bold ${
            characterCount < 100 ? 'text-orange-500' :
            characterCount < 150 ? 'text-yellow-500' :
            characterCount > 500 ? 'text-amber-500' :
            'text-emerald-500'
          }`}>
            {characterCount} / Recommended 150-400 chars
          </span>
        </div>

        {/* Rich writing guide container wrapper */}
        <div className="relative">
          <textarea
            value={draftProfile.summary}
            onChange={(e) => updateDraftField('summary', e.target.value)}
            rows={6}
            placeholder="e.g. Passionate and results-driven Architectural Engineer with 6+ years of experience leading residential housing projects in Mosul. Specialized in CAD drafting and structural engineering checks. Committed to delivering safe housing initiatives."
            className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-medium leading-relaxed"
          />
          
          {/* Glowing gradient AI assist trigger */}
          <div className="absolute right-3.5 bottom-3.5">
            <button
              type="button"
              onClick={() => setShowAiModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-purple-500 to-indigo-500 hover:opacity-90 active:scale-95 shadow-md shadow-cyan-500/10 transition-all uppercase tracking-wider scale-95"
            >
              <Sparkles size={12} className="animate-pulse" />
              Help Me Write This (AI)
            </button>
          </div>
        </div>

        {/* Static guidelines checklist */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-200/50 dark:border-slate-800/50">
            <p className="text-xs font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-1">
              🎨 1. The Vibe
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
              State who you are, your years of experience, and your localized expertise.
            </p>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-200/50 dark:border-slate-800/50">
            <p className="text-xs font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-1">
              ⚡ 2. The Strengths
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
              Mention 2-3 specific software, skills, or methodologies you possess.
            </p>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-200/50 dark:border-slate-800/50">
            <p className="text-xs font-extrabold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-1">
              🎯 3. The Objective
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
              Detail what kind of roles or contracts you seek in Iraq's economy.
            </p>
          </div>
        </div>

        {/* Warnings based on length */}
        {characterCount > 0 && characterCount < 100 && (
          <div className="p-3.5 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-xl border border-orange-500/20 text-xs flex items-start gap-2 max-w-2xl">
            <AlertCircle size={15} className="shrink-0 mt-0.5" />
            <span>This summary is slightly brief. Write at least 100 characters to unlock the +10% completion score multiplier!</span>
          </div>
        )}
      </div>

      {/* AI Draft Suggestion Modal Overlay */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden p-6 shadow-2xl relative animate-fade-in-up">
            <h4 className="brand-font text-base font-black text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2 mb-2">
              <Sparkles size={18} className="text-cyan-500 animate-spin" />
              UCAN AI ASSISTANT COACH
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
              The AI will read your Step 1 headline (<span className="text-cyan-500 font-bold">{draftProfile.headline || 'Architect'}</span>) and location (<span className="text-cyan-500 font-bold">{draftProfile.location || 'Baghdad'}</span>) to draft professional summary variations.
            </p>

            <div className="space-y-4">
              {isAiGenerating ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin mb-4" />
                  <p className="text-xs text-slate-500 font-semibold animate-pulse">Consulting digital talent models...</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-3.5 bg-cyan-500/5 text-cyan-600 dark:text-cyan-400 rounded-xl border border-cyan-500/10 text-xs leading-relaxed">
                    "I will automatically formulate 2-3 custom paragraphs optimized for Iraqi recruitment standards. Click below to synthesize!"
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAiModal(false)}
                      className="flex-1 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={generateMockSummary}
                      className="flex-1 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-white flex items-center justify-center gap-1.5 border border-cyan-400"
                    >
                      Synthesize Suggestion
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
