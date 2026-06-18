import React, { useState, useRef, useEffect } from 'react';
import { useProfileDraftStore } from '../../../store/profileDraftStore';
import { Skill } from '../../../types/profile';
import { skillTaxonomy } from '../../../lib/mock-data/skillTaxonomy';
import { Search, Plus, X, Tag, CircleSlash, Sparkles } from 'lucide-react';

export const SkillTagPicker: React.FC = () => {
  const { draftProfile, toggleSkill } = useProfileDraftStore();
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Filter skills taxonomy based on search term
  const filteredSkills = search.trim() === '' 
    ? [] 
    : skillTaxonomy.filter(skill => 
        skill.name.toLowerCase().includes(search.toLowerCase()) &&
        !draftProfile.skills.some(s => s.name.toLowerCase() === skill.name.toLowerCase())
      );

  const handleSelectSkill = (skill: Skill) => {
    toggleSkill(skill);
    setSearch('');
    setIsOpen(false);
  };

  const handleCreateCustomSkill = () => {
    if (search.trim() === '') return;
    
    // Check if it already exists in taxonomy or selected
    const lowerName = search.toLowerCase().trim();
    const taxonomyMatch = skillTaxonomy.find(s => s.name.toLowerCase() === lowerName);
    
    if (taxonomyMatch) {
      handleSelectSkill(taxonomyMatch);
      return;
    }

    const customSkill: Skill = {
      id: 'custom_' + Math.random().toString(36).substring(2, 9),
      name: search.trim(),
      category: 'Custom'
    };
    
    toggleSkill(customSkill);
    setSearch('');
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredSkills.length > 0) {
        handleSelectSkill(filteredSkills[0]);
      } else {
        handleCreateCustomSkill();
      }
    }
  };

  // Group our pre-defined taxonomy by category for a quick side list!
  const categories = Array.from(new Set(skillTaxonomy.map(s => s.category)));

  return (
    <div className="space-y-4">
      
      {/* Target input search bar and dropdown matching */}
      <div className="relative" ref={dropdownRef}>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search skills e.g. AutoCAD, React, Auditing, Supply Chain..."
            className="w-full pl-10 pr-24 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold shadow-sm"
          />
          {search.trim().length > 0 && (
            <button
              type="button"
              onClick={handleCreateCustomSkill}
              className="absolute right-2 top-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 text-cyan-600 hover:text-white dark:text-cyan-400 text-xs font-bold transition-all flex items-center gap-1"
            >
              <Plus size={12} />
              Add Custom
            </button>
          )}
        </div>

        {/* Autocomplete suggestions box */}
        {isOpen && (search.trim() !== '' || filteredSkills.length > 0) && (
          <div className="absolute top-full left-0 right-0 z-30 mt-1 max-h-60 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-xl p-2 font-semibold">
            {filteredSkills.length > 0 ? (
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-slate-500 px-2.5 py-1 flex items-center gap-1">
                  <Sparkles size={10} className="text-cyan-400" />
                  Taxonomy Matches
                </p>
                {filteredSkills.map(skill => (
                  <button
                    type="button"
                    key={skill.id}
                    onClick={() => handleSelectSkill(skill)}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-cyan-500 hover:text-white transition-colors text-slate-700 dark:text-slate-300 flex justify-between items-center"
                  >
                    <span>{skill.name}</span>
                    <span className="text-[9px] uppercase tracking-widest bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-500 px-1.5 py-0.5 rounded group-hover:bg-cyan-600">
                      {skill.category}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-3 text-center text-xs text-slate-500">
                <p className="font-semibold text-slate-400">No matching keyword in our Iraqi industry taxonomy.</p>
                <button
                  type="button"
                  onClick={handleCreateCustomSkill}
                  className="mt-2 text-cyan-500 hover:underline font-bold text-xs"
                >
                  Create &amp; select custom tag: "{search}"
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Selected tags removable pill layout */}
      <div className="p-4 rounded-2xl bg-slate-50/50 dark:bg-slate-900/15 border border-slate-205 dark:border-slate-900 min-h-[90px]">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <Tag size={12} className="text-cyan-500" />
          Active selected matches ({draftProfile.skills.length})
        </p>

        {draftProfile.skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {draftProfile.skills.map((skill) => (
              <span 
                key={skill.id}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-full border border-slate-200 dark:border-slate-800/80 shadow-sm animate-fade-in"
              >
                {skill.name}
                <button
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className="p-0.5 rounded-full hover:bg-red-500/10 hover:text-red-500 text-slate-400 transition-colors"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-3 text-slate-400 py-4">
            <CircleSlash size={20} className="mb-1 text-slate-300 dark:text-slate-750" />
            <p className="text-xs">No skill tags chosen yet. Enter keywords above or click Trending row picks.</p>
          </div>
        )}
      </div>

      {/* Quick category taxonomy browser */}
      <div className="pt-2">
        <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider mb-2 flex items-center gap-1">
          <Tag size={11} className="text-cyan-400" />
          Quick-select by Iraqi Service industry Category
        </p>
        <div className="flex gap-2 pb-2 overflow-x-auto scrollbar-hide max-w-full">
          {categories.map((cat) => {
            const catSkills = skillTaxonomy.filter(s => s.category === cat).slice(0, 4);
            return (
              <div 
                key={cat} 
                className="shrink-0 p-3 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl max-w-[210px]"
              >
                <div className="text-[10px] font-extrabold text-cyan-600 dark:text-cyan-500 uppercase tracking-widest mb-2 border-b border-slate-100 dark:border-slate-900 pb-1">
                  {cat}
                </div>
                <div className="flex flex-wrap gap-1">
                  {catSkills.map((sk) => {
                    const isSelected = draftProfile.skills.some(s => s.name.toLowerCase() === sk.name.toLowerCase());
                    return (
                      <button
                        type="button"
                        key={sk.id}
                        onClick={() => toggleSkill(sk)}
                        className={`text-[9px] font-bold px-1.5 py-0.5 rounded transition-all truncate max-w-[180px] ${
                          isSelected 
                            ? 'bg-cyan-500 text-white shadow-sm' 
                            : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-cyan-50 dark:hover:bg-cyan-950/40 hover:text-cyan-500/80 border border-slate-200 dark:border-slate-800'
                        }`}
                        title={sk.name}
                      >
                        {isSelected ? '✓ ' : ''}{sk.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
