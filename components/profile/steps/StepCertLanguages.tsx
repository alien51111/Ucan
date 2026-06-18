import React, { useState } from 'react';
import { useProfileDraftStore } from '../../../store/profileDraftStore';
import { Certification, Language } from '../../../types/profile';
import { Award, Globe, Plus, Trash2, ShieldCheck, Check, Sparkles, GraduationCap, AlertCircle } from 'lucide-react';

export const StepCertLanguages: React.FC = () => {
  const { 
    draftProfile, 
    addCertification, 
    removeCertification, 
    addLanguage, 
    removeLanguage 
  } = useProfileDraftStore();

  // Cert Form State
  const [certName, setCertName] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certYear, setCertYear] = useState<number>(new Date().getFullYear());
  const [verifiedViaAcademy, setVerifiedViaAcademy] = useState(false);
  const [showCertForm, setShowCertForm] = useState(false);
  const [certError, setCertError] = useState('');

  // Language Manual State
  const [customLangName, setCustomLangName] = useState('');
  const [customLangLevel, setCustomLangLevel] = useState<'native' | 'fluent' | 'intermediate' | 'basic'>('intermediate');
  const [showLangInput, setShowLangInput] = useState(false);

  const handleSaveCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certName.trim() || !certIssuer.trim()) {
      setCertError('Certification name and issuing organization are required');
      return;
    }
    addCertification({
      name: certName,
      issuer: certIssuer,
      year: certYear,
      verifiedViaAcademy
    });
    setCertName('');
    setCertIssuer('');
    setCertYear(new Date().getFullYear());
    setVerifiedViaAcademy(false);
    setShowCertForm(false);
    setCertError('');
  };

  const handlesQuickLanguage = (langName: string, level: 'native' | 'fluent' | 'intermediate' | 'basic') => {
    addLanguage({
      name: langName,
      proficiency: level
    });
  };

  const handleSaveCustomLang = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLangName.trim()) return;
    addLanguage({
      name: customLangName.trim(),
      proficiency: customLangLevel
    });
    setCustomLangName('');
    setShowLangInput(false);
  };

  const dotStrengths: { [key: string]: number } = { basic: 1, intermediate: 2, fluent: 3, native: 4 };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <h3 className="brand-font text-lg font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Award className="text-cyan-500" size={20} />
          Step 6: Certifications & Spoken Languages
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Verify your industry competencies and declare the spoken languages crucial to B2B teams.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* SUB SECTION 1: CERTIFICATIONS */}
        <div className="p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-850 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-900 pb-2">
            <h4 className="brand-font text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest flex items-center gap-1.5">
              <GraduationCap className="text-cyan-500" size={14} />
              Certifications ({draftProfile.certifications.length})
            </h4>
            
            {!showCertForm && (
              <button
                type="button"
                onClick={() => setShowCertForm(true)}
                className="px-2.5 py-1 rounded bg-cyan-500/10 hover:bg-cyan-500 text-cyan-600 hover:text-white text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1"
              >
                <Plus size={12} />
                Add Cert
              </button>
            )}
          </div>

          {showCertForm && (
            <form onSubmit={handleSaveCert} className="p-4 bg-slate-50/50 dark:bg-slate-900/40 rounded-xl border border-slate-250 dark:border-slate-850 space-y-3">
              <h5 className="font-bold text-xs uppercase text-cyan-600 tracking-wide">New Certificate Details</h5>
              
              {certError && (
                <p className="text-[10px] text-red-500 font-medium flex items-center gap-1">
                  <AlertCircle size={12} /> {certError}
                </p>
              )}

              <div>
                <input
                  type="text"
                  required
                  placeholder="Certification Name e.g. AWS Architect"
                  value={certName}
                  onChange={(e) => setCertName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Issuing Org e.g. Udemy"
                  value={certIssuer}
                  onChange={(e) => setCertIssuer(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                />
                <input
                  type="number"
                  placeholder="Year"
                  value={certYear}
                  onChange={(e) => setCertYear(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                />
              </div>

              {/* Verified UCAN certificate tick checker */}
              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={verifiedViaAcademy}
                  onChange={(e) => setVerifiedViaAcademy(e.target.checked)}
                  className="rounded text-purple-600 focus:ring-purple-500"
                />
                <span className="text-[10px] font-bold text-purple-600 bg-purple-100 dark:bg-purple-950/30 px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                  <GraduationCap size={11} />
                  Earned via UCAN Academy
                </span>
              </label>

              <div className="flex gap-2 justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setShowCertForm(false)}
                  className="px-2.5 py-1.5 rounded text-[10px] uppercase bg-slate-200 hover:bg-slate-300 text-slate-600 font-bold transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded text-[10px] uppercase bg-cyan-500 hover:bg-cyan-400 text-white font-bold transition-all"
                >
                  Save Cert
                </button>
              </div>
            </form>
          )}

          {/* Active Certifications Display List */}
          <div className="space-y-2">
            {draftProfile.certifications.length > 0 ? (
              draftProfile.certifications.map((cert) => (
                <div 
                  key={cert.id}
                  className="p-3 bg-slate-50/50 dark:bg-slate-900/30 rounded-xl border border-slate-100 dark:border-slate-800/80 flex justify-between items-center"
                >
                  <div className="flex items-center gap-2 font-semibold">
                    <Award size={16} className="text-cyan-500" />
                    <div className="text-xs">
                      <p className="text-slate-800 dark:text-slate-100 font-bold leading-normal">{cert.name}</p>
                      <p className="text-[10px] text-slate-400">{cert.issuer} &bull; {cert.year}</p>
                      {cert.verifiedViaAcademy && (
                        <span className="inline-flex items-center gap-1 text-[8px] font-bold text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-950/40 px-1.5 py-0.5 rounded mt-0.5 uppercase tracking-wider">
                          <GraduationCap size={9} /> Verified Spec
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCertification(cert.id)}
                    className="p-1.5 rounded-full hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic py-4 text-center">No certifications recorded yet.</p>
            )}
          </div>
        </div>

        {/* SUB SECTION 2: LANGUAGES */}
        <div className="p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-850 space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-900 pb-2 flex justify-between items-center">
            <h4 className="brand-font text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest flex items-center gap-1.5">
              <Globe className="text-cyan-500" size={14} />
              Spoken Languages ({draftProfile.languages.length})
            </h4>
            
            {!showLangInput && (
              <button
                type="button"
                onClick={() => setShowLangInput(true)}
                className="px-2.5 py-1 rounded bg-cyan-500/10 hover:bg-cyan-500 text-cyan-600 hover:text-white text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-1"
              >
                <Plus size={12} />
                Add Custom
              </button>
            )}
          </div>

          {/* Quick Add Languages Panel */}
          <div className="bg-slate-50/50 dark:bg-slate-900/30 p-3.5 rounded-xl border border-slate-150 dark:border-slate-900">
            <p className="text-[10px] font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-2.5">
              Rapid Quick-Add preset
            </p>
            
            <div className="space-y-2.5">
              {['Arabic', 'English', 'Kurdish'].map((langName) => {
                const activeRecord = draftProfile.languages.find(l => l.name.toLowerCase() === langName.toLowerCase());
                return (
                  <div key={langName} className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">{langName}</span>
                    
                    <div className="flex gap-1">
                      {['native', 'fluent', 'intermediate', 'basic'].map((prof) => (
                        <button
                          type="button"
                          key={prof}
                          onClick={() => handlesQuickLanguage(langName, prof as any)}
                          className={`text-[9px] font-bold px-2 py-1 rounded uppercase transition-all ${
                            activeRecord?.proficiency === prof
                              ? 'bg-cyan-500 text-white shadow-sm ring-1 ring-cyan-400'
                              : 'bg-white dark:bg-slate-950 text-slate-500 hover:bg-cyan-50 border border-slate-200 dark:border-slate-850'
                          }`}
                        >
                          {prof}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Custom language field selector */}
          {showLangInput && (
            <form onSubmit={handleSaveCustomLang} className="p-3 bg-slate-50/50 dark:bg-slate-900/30 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-2">
              <input
                type="text"
                required
                placeholder="e.g. French, Turkish"
                value={customLangName}
                onChange={(e) => setCustomLangName(e.target.value)}
                className="flex-1 px-2.5 py-1.5 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs focus:outline-none"
              />
              <select
                value={customLangLevel}
                onChange={(e) => setCustomLangLevel(e.target.value as any)}
                className="px-2.5 py-1.5 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs scrollbar-hide"
              >
                <option value="native">Native</option>
                <option value="fluent">Fluent</option>
                <option value="intermediate">Intermediate</option>
                <option value="basic">Basic</option>
              </select>
              <button
                type="submit"
                className="px-3 py-1.5 rounded bg-cyan-500 hover:bg-cyan-400 text-white font-bold text-xs uppercase"
              >
                Add
              </button>
            </form>
          )}

          {/* Spoken languages list display active pills */}
          <div className="space-y-2">
            {draftProfile.languages.length > 0 ? (
              draftProfile.languages.map((lang) => (
                <div 
                  key={lang.id}
                  className="p-2.5 rounded bg-slate-50/20 dark:bg-slate-900/20 border border-slate-100 dark:border-slate-850 flex justify-between items-center text-xs"
                >
                  <div className="flex items-center gap-2 font-bold uppercase text-slate-700 dark:text-slate-200">
                    <Globe size={14} className="text-cyan-500" />
                    <span>{lang.name}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 dark:bg-slate-900 px-2.5 py-1 rounded">
                      {/* Strength indicator dots */}
                      <div className="flex gap-0.5 mr-1.5">
                        {[1, 2, 3, 4].map(dot => (
                          <div 
                            key={dot} 
                            className={`w-1.5 h-1.5 rounded-full ${
                              dot <= dotStrengths[lang.proficiency] ? 'bg-cyan-500 animate-pulse' : 'bg-slate-200 dark:bg-slate-800'
                            }`} 
                          />
                        ))}
                      </div>
                      {lang.proficiency}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeLanguage(lang.id)}
                      className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic py-3 text-center">No languages noted.</p>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
