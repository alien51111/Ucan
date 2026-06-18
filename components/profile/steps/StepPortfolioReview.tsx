import React, { useState } from 'react';
import { useProfileDraftStore } from '../../../store/profileDraftStore';
import { ProfilePreviewCard } from '../ProfilePreviewCard';
import { Link2, Trash2, Plus, FileText, CheckCircle, Shield, Globe, Lock, Share2, Clipboard, Copy, AlertCircle } from 'lucide-react';

export const StepPortfolioReview: React.FC = () => {
  const { 
    draftProfile, 
    updateDraftField, 
    addPortfolioLink, 
    removePortfolioLink 
  } = useProfileDraftStore();

  const [linkLabel, setLinkLabel] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [showLinkForm, setShowLinkForm] = useState(false);

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkLabel.trim() || !linkUrl.trim()) return;
    
    // Add protocol if missing
    let url = linkUrl.trim();
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }

    addPortfolioLink({
      label: linkLabel.trim(),
      url
    });
    setLinkLabel('');
    setLinkUrl('');
    setShowLinkForm(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      updateDraftField('portfolioFileName', file.name);
    }
  };

  const copyShareMockUrl = () => {
    const slug = draftProfile.fullName.toLowerCase().replace(/\s+/g, '-');
    const shareUrl = `${window.location.origin}/profile/${slug || 'demo'}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <h3 className="brand-font text-lg font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <Share2 className="text-cyan-500" size={20} />
          Step 7: Portfolio links & Security Visibility
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Seal your professional profile, choose who can view your credentials, and review your compiled resume below.
        </p>
      </div>

      {draftProfile.completionScore < 40 && (
        <div className="p-4 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 rounded-2xl flex items-start gap-3 text-xs max-w-4xl">
          <AlertCircle size={18} className="shrink-0 mt-0.5 animate-bounce" />
          <div>
            <span className="font-extrabold uppercase text-[10px] tracking-wider block">Warning: Your profile is still light!</span>
            <span className="leading-relaxed block mt-0.5">
              Your profile score is currently {draftProfile.completionScore}%. Standard Iraqi companies are <strong>6.5x more active</strong> reaching candidate resumes exceeding at least 70% rank completeness. We strongly suggest filling more details before publish.
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* SUB SECTION A: PORTFOLIO & REPOSITORIES LINKS */}
        <div className="p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-205 dark:border-slate-850 space-y-4">
          <h4 className="className font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-900 pb-2">
            <Link2 className="text-cyan-500" size={14} />
            Portfolio, Behance or Personal Links
          </h4>

          {/* Added links list */}
          <div className="space-y-2">
            {draftProfile.portfolioLinks.map(link => (
              <div 
                key={link.id}
                className="flex items-center justify-between p-2.5 rounded bg-slate-50/50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-850 text-xs text-slate-700 dark:text-slate-300"
              >
                <div className="min-w-0 font-medium">
                  <p className="font-bold truncate text-slate-800 dark:text-slate-100">{link.label}</p>
                  <p className="truncate text-slate-405 dark:text-slate-500 text-[10px]">{link.url}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removePortfolioLink(link.id)}
                  className="p-1 px-2 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors shrink-0"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          {!showLinkForm ? (
            <button
              type="button"
              onClick={() => setShowLinkForm(true)}
              className="w-full py-2 border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 hover:text-cyan-500 rounded-xl text-xs font-bold text-slate-500 flex items-center justify-center gap-1.5 transition-colors uppercase tracking-wider"
            >
              <Plus size={14} />
              Add Portfolio URL Row
            </button>
          ) : (
            <form onSubmit={handleAddLink} className="p-3.5 bg-slate-50/50 dark:bg-slate-900/30 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Link label e.g. Behance"
                  value={linkLabel}
                  onChange={(e) => setLinkLabel(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-250 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="URL e.g. behance.net/you"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-250 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-1.5 text-[10px]">
                <button
                  type="button"
                  onClick={() => setShowLinkForm(false)}
                  className="px-2.5 py-1 text-slate-600 font-bold hover:bg-slate-150 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 bg-cyan-500 hover:bg-cyan-400 text-white font-bold rounded uppercase tracking-wider"
                >
                  Insert Link
                </button>
              </div>
            </form>
          )}

          {/* Sub Stub PDF File Upload element */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-900">
            <h5 className="font-bold text-[10px] text-slate-400 uppercase tracking-widest mb-1.5">
              Upload PDF CV attachment (stub)
            </h5>
            
            {draftProfile.portfolioFileName ? (
              <div className="flex items-center justify-between p-3 rounded bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10 text-xs">
                <span className="font-bold truncate flex items-center gap-1">
                  <FileText size={14} />
                  {draftProfile.portfolioFileName}
                </span>
                <button
                  type="button"
                  onClick={() => updateDraftField('portfolioFileName', '')}
                  className="px-2 py-1 text-[10px] uppercase font-bold text-rose-500 hover:bg-rose-500/10 rounded transition-all"
                >
                  Remove
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl p-4 cursor-pointer hover:border-cyan-500/40 transition-colors">
                <FileText className="text-slate-400 dark:text-slate-650 mb-1" size={20} />
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Click to attach Portfolio File</span>
                <span className="text-[10px] text-slate-400 mt-0.5">PDF or DOCX max 5MB</span>
                <input 
                  type="file" 
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden" 
                />
              </label>
            )}
          </div>
        </div>

        {/* SUB SECTION B: RECRUITMENT VISIBILITY RADIAL DIRECTORY */}
        <div className="p-5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-205 dark:border-slate-850 space-y-4">
          <h4 className="font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-900 pb-2">
            <Lock className="text-cyan-500" size={14} />
            Labor Visibility Shield Security
          </h4>

          <div className="space-y-2.5">
            {[
              { id: 'public', label: 'Public Indexing', desc: 'Anyone can read your resume online. Visible in public searches.', icon: Globe },
              { id: 'companies_only', label: 'Recruiters Only', desc: 'Restricted solely to verified companies locked in Iraq. Conceals from guest viewers.', icon: Shield },
              { id: 'private', label: 'Private System Link', desc: 'Invisible from general search lists. Only shared via custom URLs.', icon: Lock }
            ].map(vis => {
              const active = draftProfile.visibility === vis.id;
              return (
                <button
                  type="button"
                  key={vis.id}
                  onClick={() => updateDraftField('visibility', vis.id as any)}
                  className={`w-full text-left p-3 rounded-xl border flex gap-3 transition-all ${
                    active 
                      ? 'bg-cyan-500/5 border-cyan-500 text-slate-900 dark:text-white ring-1 ring-cyan-500' 
                      : 'bg-white dark:bg-slate-950 border-slate-150 dark:border-slate-850 text-slate-505 dark:text-slate-400 hover:border-slate-300'
                  }`}
                >
                  <vis.icon className={`shrink-0 mt-0.5 ${active ? 'text-cyan-500' : 'text-slate-400'}`} size={16} />
                  <div>
                    <h5 className="font-bold text-xs uppercase tracking-wide">{vis.label}</h5>
                    <p className="text-[10px] text-slate-450 leading-relaxed mt-0.5">{vis.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

      </div>

      {/* COMPREHENSIVE COMPILATION PREVIEW TITLE */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
        <h4 className="brand-font text-xs font-black text-slate-450 dark:text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
          <CheckCircle className="text-cyan-500" size={16} />
          Real-time Live CV Output Sheet
        </h4>
        
        {/* Render our highly responsive visual CV component */}
        <ProfilePreviewCard profile={draftProfile} previewMode={true} />
      </div>

    </div>
  );
};
