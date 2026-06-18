import React from 'react';
import { useProfileDraftStore } from '../../../store/profileDraftStore';
import { SkillTagPicker } from './SkillTagPicker';
import { trendingSuggestions, skillTaxonomy } from '../../../lib/mock-data/skillTaxonomy';
import { Award, Sparkles, TrendingUp, HelpCircle, CheckCircle } from 'lucide-react';

export const StepSkills: React.FC = () => {
  const { draftProfile, toggleSkill } = useProfileDraftStore();

  const skillsCount = draftProfile.skills.length;

  const handleTrendingClick = (name: string) => {
    // Check if the trending skill already exists in the selected lists
    const isSelected = draftProfile.skills.some(
      s => s.name.toLowerCase() === name.toLowerCase()
    );
    if (isSelected) {
      // already active, leave it or untoggle
      return;
    }

    // Attempt to locate in taxonomy to get full category details, otherwise fallback to Custom
    const taxonomyMatch = skillTaxonomy.find(
      s => s.name.toLowerCase() === name.toLowerCase()
    );
    const activeSkill = taxonomyMatch || {
      id: 'trend_' + Math.random().toString(36).substring(2, 9),
      name,
      category: 'Trending'
    };

    toggleSkill(activeSkill);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <h3 className="brand-font text-lg font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Award className="text-cyan-500" size={20} />
          Step 5: Interactive Matchmaking Skills
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Select or add your specific professional skill tags. This powers UCAN's automated B2B matching and recruitment filters.
        </p>
      </div>

      {/* Trending Suggestions row */}
      <div className="p-4 bg-gradient-to-r from-slate-900/40 via-cyan-950/10 to-indigo-950/30 rounded-2xl border border-cyan-500/10">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="text-cyan-400 animate-pulse" size={15} />
          <h4 className="text-[10px] uppercase font-bold tracking-widest text-cyan-400">
            Trending Keywords in Iraqi Labor Market
          </h4>
        </div>
        
        <p className="text-[11px] text-slate-400 mb-3">
          Recruitment campaigns frequently filter using these exact high-demand keys. Tap to quick-add:
        </p>

        <div className="flex flex-wrap gap-2">
          {trendingSuggestions.map((trend) => {
            const isSelected = draftProfile.skills.some(
              s => s.name.toLowerCase() === trend.toLowerCase()
            );
            return (
              <button
                type="button"
                key={trend}
                onClick={() => handleTrendingClick(trend)}
                className={`text-xs px-3.5 py-1.5 rounded-full font-semibold uppercase tracking-wider transition-all flex items-center gap-1 active:scale-95 border ${
                  isSelected
                    ? 'bg-cyan-500 text-white border-transparent shadow shadow-cyan-400/20'
                    : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-850 hover:border-cyan-500'
                }`}
              >
                {isSelected && '✓'}
                {trend}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master SkillTagPicker */}
      <SkillTagPicker />

      {/* Matching Criteria Warning Banners */}
      <div className="p-4 rounded-xl border flex items-start gap-3 max-w-3xl transition-all duration-300 bg-cyan-100/10 text-slate-700 dark:text-slate-300 border-cyan-500/20">
        {skillsCount >= 5 ? (
          <>
            <CheckCircle className="text-emerald-500 shrink-0 mt-0.5" size={16} />
            <div className="text-xs">
              <p className="font-bold text-emerald-500 uppercase tracking-wide">Optimal Tag Capacity Unlocked!</p>
              <p className="text-slate-500 dark:text-slate-400 leading-normal mt-0.5">
                You have added {skillsCount} skills (required: 5). Your profile score is awarded <strong>+20%</strong> weight and is fully indexed by the matchmaker engine.
              </p>
            </div>
          </>
        ) : (
          <>
            <HelpCircle className="text-cyan-500 shrink-0 mt-0.5" size={16} />
            <div className="text-xs">
              <p className="font-bold text-cyan-500 uppercase tracking-wide">Soft limit threshold: Add {5 - skillsCount} more skills</p>
              <p className="text-slate-500 dark:text-slate-400 leading-normal mt-0.5">
                Please add at least 5 skills (current: {skillsCount}) to trigger optimal recruitment search listings. Suggested soft cap is <strong>5&ndash;12 skills</strong>.
              </p>
            </div>
          </>
        )}
      </div>

    </div>
  );
};
