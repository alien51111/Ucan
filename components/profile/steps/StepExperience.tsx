import React, { useState } from 'react';
import { useProfileDraftStore } from '../../../store/profileDraftStore';
import { Experience } from '../../../types/profile';
import { EmptyState } from '../EmptyState';
import { Briefcase, Calendar, Plus, Trash2, Edit2, CheckCircle, AlertCircle, Sparkles, PlusCircle } from 'lucide-react';

export const StepExperience: React.FC = () => {
  const { draftProfile, addExperience, updateExperience, removeExperience } = useProfileDraftStore();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Experience entry fields state
  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [employmentType, setEmploymentType] = useState<'full_time' | 'contract' | 'freelance' | 'internship'>('full_time');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isCurrent, setIsCurrent] = useState(false);
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');

  const resetForm = () => {
    setJobTitle('');
    setCompanyName('');
    setEmploymentType('full_time');
    setStartDate('');
    setEndDate('');
    setIsCurrent(false);
    setDescription('');
    setFormError('');
    setEditingId(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const handleOpenEdit = (exp: Experience) => {
    setJobTitle(exp.jobTitle);
    setCompanyName(exp.companyName);
    setEmploymentType(exp.employmentType);
    setStartDate(exp.startDate);
    setEndDate(exp.endDate || '');
    setIsCurrent(exp.isCurrent);
    setDescription(exp.description);
    setEditingId(exp.id);
    setIsFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle.trim() || !companyName.trim() || !startDate) {
      setFormError('Please fill out all required fields (Job Title, Company, and Start Date)');
      return;
    }
    if (!isCurrent && !endDate) {
      setFormError('Please select an End Date or check "I currently work here"');
      return;
    }

    const payload = {
      jobTitle,
      companyName,
      employmentType,
      startDate,
      endDate: isCurrent ? undefined : endDate,
      isCurrent,
      description
    };

    if (editingId) {
      updateExperience(editingId, payload);
    } else {
      addExperience(payload);
    }

    resetForm();
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex justify-between items-center">
        <div>
          <h3 className="brand-font text-lg font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <Briefcase className="text-cyan-500" size={20} />
            Step 3: Work Experience
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            List your relevant primary corporate positions or contract engagements in Iraq or globally.
          </p>
        </div>
        
        {draftProfile.experience.length > 0 && !isFormOpen && (
          <button
            type="button"
            onClick={handleOpenAdd}
            className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-white flex items-center gap-1.5 shadow-md transition-all active:scale-95 border border-cyan-400"
          >
            <Plus size={14} />
            Add New Role
          </button>
        )}
      </div>

      {/* Main Experience cards list or form modal */}
      {!isFormOpen ? (
        <div className="space-y-4">
          {draftProfile.experience.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {draftProfile.experience.map((exp) => (
                <div 
                  key={exp.id} 
                  className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 shadow-sm relative overflow-hidden group hover:border-cyan-500/40 hover:shadow-md transition-all"
                >
                  <div className="absolute top-4 right-4 flex gap-1 bg-slate-50 dark:bg-slate-900 rounded-lg p-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(exp)}
                      className="p-1 px-2.5 rounded text-xs font-bold text-slate-500 hover:text-cyan-500 hover:bg-cyan-500/5 transition-colors flex items-center gap-1"
                      title="Edit this experience"
                    >
                      <Edit2 size={13} />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeExperience(exp.id)}
                      className="p-1 px-2.5 rounded text-xs font-bold text-slate-400 hover:text-rose-500 hover:bg-rose-500/5 transition-colors flex items-center gap-1"
                      title="Delete this experience"
                    >
                      <Trash2 size={13} />
                      Delete
                    </button>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 dark:bg-cyan-950/40 border border-cyan-200/50 dark:border-cyan-800/40 text-cyan-500 dark:text-cyan-400 flex items-center justify-center shrink-0">
                      <Briefcase size={18} />
                    </div>
                    
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-base uppercase tracking-wider">
                        {exp.jobTitle}
                      </h4>
                      <p className="text-xs font-semibold text-slate-500 dark:text-cyan-400/80 mt-0.5">
                        {exp.companyName} &bull; <span className="uppercase text-[10px] bg-slate-100 dark:bg-slate-900 px-2.5 py-0.5 rounded-full font-bold">{exp.employmentType.replace('_', ' ')}</span>
                      </p>

                      <p className="text-[11px] font-mono font-bold text-slate-400 mt-2 flex items-center gap-1">
                        <Calendar size={12} />
                        {exp.startDate} &mdash; {exp.isCurrent ? 'Current' : exp.endDate}
                      </p>

                      <div className="mt-3.5 text-xs text-slate-500 dark:text-slate-400 whitespace-pre-line border-t border-slate-100 dark:border-slate-900 pt-3 max-w-2xl leading-relaxed">
                        {exp.description}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState 
              icon={Briefcase}
              title="Add Your First Role"
              description="Listing your professional work experience builds authority. Candidates with at least 1 role earn +20% completion rank."
              actionLabel="Add Experience Card"
              onAction={handleOpenAdd}
            />
          )}
        </div>
      ) : (
        /* Work Experience Overlay Form */
        <form onSubmit={handleSave} className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4 animate-fade-in shadow-xl">
          <h4 className="brand-font text-sm font-bold text-cyan-500 dark:text-cyan-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-950 pb-2">
            {editingId ? '⚡ Edit Experience Entry' : '➕ Add Experience Card'}
          </h4>

          {formError && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle size={15} />
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Job Title */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-1.5">
                Job Title *
              </label>
              <input
                type="text"
                required
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Lead Interior Designer"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
              />
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-1.5">
                Company / Organization *
              </label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Basra Technical Contracting"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
              />
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            
            {/* Employment Type */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-1.5">
                Employment Type
              </label>
              <select
                value={employmentType}
                onChange={(e) => setEmploymentType(e.target.value as any)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
              >
                <option value="full_time">Full-time</option>
                <option value="contract">Contract</option>
                <option value="freelance">Freelance</option>
                <option value="internship">Internship</option>
              </select>
            </div>

            {/* Start Date */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-1.5">
                Start Date (Month/Year) *
              </label>
              <input
                type="month"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
              />
            </div>

            {/* End Date selection */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider">
                  End Date (Month/Year)
                </label>
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-cyan-600 dark:text-cyan-400 cursor-pointer uppercase select-none">
                  <input
                    type="checkbox"
                    checked={isCurrent}
                    onChange={(e) => setIsCurrent(e.target.checked)}
                    className="rounded border-slate-300 text-cyan-500 focus:ring-cyan-500"
                  />
                  Current Role
                </label>
              </div>
              <input
                type="month"
                disabled={isCurrent}
                value={isCurrent ? '' : endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={`w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold ${
                  isCurrent ? 'opacity-40 cursor-not-allowed bg-slate-100 dark:bg-slate-900' : ''
                }`}
              />
            </div>

          </div>

          {/* Description (bullet-friendly guidance) */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider">
                Role Description & Key Accomplishments
              </label>
              <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                <Sparkles size={11} className="text-cyan-400" />
                Pressing Enter renders lists as bulleted lines
              </span>
            </div>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="- Formulated spatial reconstruction models for major enterprise hubs in Erbil.&#10;- Monitored material logistics timelines with site contractors."
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-medium leading-relaxed"
            />
          </div>

          <div className="flex gap-2 justify-end pt-3">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 active:scale-95 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-white flex items-center gap-1 shadow-md border border-cyan-400 active:scale-95 transition-all"
            >
              <CheckCircle size={14} />
              Save Experience Callout
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
