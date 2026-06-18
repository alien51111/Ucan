import React, { useState } from 'react';
import { useProfileDraftStore } from '../../../store/profileDraftStore';
import { Education } from '../../../types/profile';
import { EmptyState } from '../EmptyState';
import { GraduationCap, Calendar, Plus, Trash2, Edit2, CheckCircle, AlertCircle } from 'lucide-react';

export const StepEducation: React.FC = () => {
  const { draftProfile, addEducation, updateEducation, removeEducation } = useProfileDraftStore();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [institution, setInstitution] = useState('');
  const [degree, setDegree] = useState('Bachelor\'s');
  const [fieldOfStudy, setFieldOfStudy] = useState('');
  const [startYear, setStartYear] = useState<number>(new Date().getFullYear() - 4);
  const [endYear, setEndYear] = useState<number>(new Date().getFullYear());
  const [inProgress, setInProgress] = useState(false);
  const [formError, setFormError] = useState('');

  const resetForm = () => {
    setInstitution('');
    setDegree('Bachelor\'s');
    setFieldOfStudy('');
    setStartYear(new Date().getFullYear() - 4);
    setEndYear(new Date().getFullYear());
    setInProgress(false);
    setFormError('');
    setEditingId(null);
  };

  const handleOpenAdd = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const handleOpenEdit = (edu: Education) => {
    setInstitution(edu.institution);
    setDegree(edu.degree);
    setFieldOfStudy(edu.fieldOfStudy || '');
    setStartYear(edu.startYear);
    setEndYear(edu.endYear || new Date().getFullYear());
    setInProgress(edu.inProgress);
    setEditingId(edu.id);
    setIsFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!institution.trim() || !degree.trim()) {
      setFormError('Please input Institution Name and select your Academic Degree');
      return;
    }
    if (startYear > endYear && !inProgress) {
      setFormError('Start year must precede End year');
      return;
    }

    const payload = {
      institution,
      degree,
      fieldOfStudy: fieldOfStudy.trim() ? fieldOfStudy : undefined,
      startYear: Number(startYear),
      endYear: inProgress ? undefined : Number(endYear),
      inProgress
    };

    if (editingId) {
      updateEducation(editingId, payload);
    } else {
      addEducation(payload);
    }

    resetForm();
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4 flex justify-between items-center">
        <div>
          <h3 className="brand-font text-lg font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <GraduationCap className="text-cyan-500" size={20} />
            Step 4: Academic Education
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Specify your academic qualifications, high school diplomas, or college majors in Iraq or overseas portals.
          </p>
        </div>

        {draftProfile.education.length > 0 && !isFormOpen && (
          <button
            type="button"
            onClick={handleOpenAdd}
            className="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-white flex items-center gap-1.5 shadow-md active:scale-95 border border-cyan-400 transition-all"
          >
            <Plus size={14} />
            Add Degree
          </button>
        )}
      </div>

      {!isFormOpen ? (
        <div className="space-y-4">
          {draftProfile.education.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {draftProfile.education.map((edu) => (
                <div 
                  key={edu.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 shadow-sm relative overflow-hidden hover:border-cyan-500/40 hover:shadow-md transition-all group"
                >
                  {/* Floating Action Bar */}
                  <div className="absolute top-4 right-4 flex gap-1 bg-slate-50 dark:bg-slate-900 rounded-lg p-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(edu)}
                      className="p-1 px-2.5 rounded text-xs font-bold text-slate-500 hover:text-cyan-500 hover:bg-cyan-500/5 transition-colors flex items-center gap-1"
                    >
                      <Edit2 size={13} />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeEducation(edu.id)}
                      className="p-1 px-2.5 rounded text-xs font-bold text-slate-450 hover:text-rose-500 hover:bg-rose-500/5 transition-colors flex items-center gap-1"
                    >
                      <Trash2 size={13} />
                      Delete
                    </button>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 dark:bg-cyan-950/40 border border-cyan-200/50 dark:border-cyan-800/40 text-cyan-500 dark:text-cyan-400 flex items-center justify-center shrink-0">
                      <GraduationCap size={18} />
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-base uppercase tracking-wider">
                        {edu.institution}
                      </h4>
                      <p className="text-xs font-semibold text-slate-500 dark:text-cyan-400/80 mt-0.5">
                        {edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}
                      </p>
                      
                      <p className="text-[11px] font-mono font-bold text-slate-400 mt-2 flex items-center gap-1">
                        <Calendar size={12} />
                        Academic Timeline: {edu.startYear} &mdash; {edu.inProgress ? 'In Progress' : edu.endYear}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={GraduationCap}
              title="Add Educational Degrees"
              description="Listing your formal educational institution increases recruiter visibility. Fill out at least one entry for +10% score weight."
              actionLabel="Add Academic Card"
              onAction={handleOpenAdd}
            />
          )}
        </div>
      ) : (
        /* Academic Form Overlay */
        <form onSubmit={handleSave} className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4 animate-fade-in shadow-xl">
          <h4 className="brand-font text-sm font-bold text-cyan-500 dark:text-cyan-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-950 pb-2">
            {editingId ? '⚡ Edit Academic Education' : '🎓 Add Academic Degree'}
          </h4>

          {formError && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle size={15} />
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Institution Name */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-1.5">
                School / University *
              </label>
              <input
                type="text"
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="e.g. University of Baghdad"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
              />
            </div>

            {/* Degree Selection List */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-1.5">
                Degree Earned *
              </label>
              <select
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
              >
                <option value="Bachelor's">Bachelor's Degree (College)</option>
                <option value="Diploma">Iraqi Technical Diploma</option>
                <option value="Master's">Master's Degree</option>
                <option value="Doctorate">Ph.D. / Doctorate</option>
                <option value="High School">High School Placement</option>
                <option value="Other">Coursework / Certification Only</option>
              </select>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            
            {/* Field of Study */}
            <div className="md:col-span-1">
              <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-1.5">
                Field of Study / Major
              </label>
              <input
                type="text"
                value={fieldOfStudy}
                onChange={(e) => setFieldOfStudy(e.target.value)}
                placeholder="e.g. Civil Engineering"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
              />
            </div>

            {/* Start Year */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-1.5">
                Start Year
              </label>
              <input
                type="number"
                min={1970}
                max={2030}
                value={startYear}
                onChange={(e) => setStartYear(Number(e.target.value))}
                className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
              />
            </div>

            {/* End Year with Current Checkbox */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider">
                  End Year
                </label>
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-cyan-600 dark:text-cyan-400 cursor-pointer uppercase select-none">
                  <input
                    type="checkbox"
                    checked={inProgress}
                    onChange={(e) => setInProgress(e.target.checked)}
                    className="rounded border-slate-300 text-cyan-500 focus:ring-cyan-500"
                  />
                  In Progress
                </label>
              </div>
              <input
                type="number"
                min={1970}
                max={2035}
                disabled={inProgress}
                value={inProgress ? '' : endYear}
                onChange={(e) => setEndYear(Number(e.target.value))}
                className={`w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold ${
                  inProgress ? 'opacity-40 cursor-not-allowed bg-slate-105 dark:bg-slate-900' : ''
                }`}
              />
            </div>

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
              Save Academic History
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
