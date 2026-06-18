import React, { useState } from 'react';
import { X, UserPlus, Image as ImageIcon, Sparkles, Building2, UserCheck } from 'lucide-react';
import { Candidate, Employee } from '../../../types/hr';

interface AddEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  hiredCandidates: Candidate[];
  onAddEmployee: (employee: Omit<Employee, 'id'>, candidateToRemoveId?: string) => void;
}

export const AddEmployeeModal: React.FC<AddEmployeeModalProps> = ({
  isOpen,
  onClose,
  hiredCandidates,
  onAddEmployee,
}) => {
  const [activeFormType, setActiveFormType] = useState<'manual' | 'promote'>('promote');

  // Manual Form States
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('Operations');
  const [startDate, setStartDate] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');

  // Promote Form States
  const [selectedCandidateId, setSelectedCandidateId] = useState('');

  if (!isOpen) return null;

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !title || !startDate) {
      alert('Please fill out all mandatory fields.');
      return;
    }

    const newEmp: Omit<Employee, 'id'> = {
      name,
      title,
      department,
      status: 'active',
      startDate,
      employmentType: 'Full-time',
      leaveBalance: { used: 0, total: 21 },
      photoUrl: photoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'
    };

    onAddEmployee(newEmp);
    resetManualForm();
    onClose();
  };

  const handlePromoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const candidate = hiredCandidates.find(c => c.id === selectedCandidateId);
    if (!candidate) {
      alert('Please select a candidate to promote.');
      return;
    }

    const promotedEmp: Omit<Employee, 'id'> = {
      name: candidate.name,
      title: candidate.headline,
      department: 'Corporate Support', // fallback
      status: 'active',
      startDate: new Date().toISOString().split('T')[0], // Today's date
      employmentType: 'Full-time',
      leaveBalance: { used: 0, total: 21 },
      photoUrl: candidate.photoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'
    };

    onAddEmployee(promotedEmp, candidate.id);
    setSelectedCandidateId('');
    onClose();
  };

  const resetManualForm = () => {
    setName('');
    setTitle('');
    setDepartment('Operations');
    setStartDate('');
    setPhotoUrl('');
  };

  return (
    <div id="add-employee-modal" className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      <div className="flex min-h-screen items-center justify-center p-4 text-center">
        {/* Backdrop */}
        <div onClick={onClose} className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" />

        <div className="relative transform overflow-hidden rounded-2xl bg-white dark:bg-slate-950 text-left shadow-2xl transition-all my-8 w-full max-w-md border border-slate-205 dark:border-slate-800 animate-zoom-in">
          {/* Header */}
          <div className="p-6 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900/40 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-905 dark:text-white flex items-center gap-2">
              <UserPlus className="text-cyan-500" size={20} />
              Add Employee Center
            </h3>
            <button 
              onClick={onClose}
              className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Form category picker */}
            <div className="flex rounded-lg bg-slate-100 dark:bg-slate-900 p-1">
              <button
                type="button"
                onClick={() => setActiveFormType('promote')}
                className={`flex-1 py-1.5 rounded-md text-xs font-bold uppercase transition-all flex items-center justify-center gap-1.5 ${
                  activeFormType === 'promote'
                    ? 'bg-white dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                <UserCheck size={14} />
                Promote from Hired
              </button>
              <button
                type="button"
                onClick={() => setActiveFormType('manual')}
                className={`flex-1 py-1.5 rounded-md text-xs font-bold uppercase transition-all flex items-center justify-center gap-1.5 ${
                  activeFormType === 'manual'
                    ? 'bg-white dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                <Building2 size={14} />
                Manual Form
              </button>
            </div>

            {/* Promote Hired Candidate Form */}
            {activeFormType === 'promote' && (
              <form onSubmit={handlePromoteSubmit} className="space-y-4 text-xs font-serif">
                <p className="text-slate-500 dark:text-slate-400 text-xs font-medium leading-relaxed font-sans">
                  Convert a candidate in your ATS <strong>"Hired" stage</strong> into a corporate employee record instantly.
                </p>

                {hiredCandidates.length > 0 ? (
                  <div className="space-y-4 font-sans">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider block">
                        Select Hired Candidate
                      </label>
                      <select
                        value={selectedCandidateId}
                        onChange={(e) => setSelectedCandidateId(e.target.value)}
                        required
                        className="w-full text-xs font-bold p-3 bg-slate-50 dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-xl text-slate-705 dark:text-slate-300 outline-none"
                      >
                        <option value="">-- Choose Candidate --</option>
                        {hiredCandidates.map(c => (
                          <option key={c.id} value={c.id}>
                            {c.name} — {c.headline}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <Sparkles size={14} />
                      Verify Improvement & Promote
                    </button>
                  </div>
                ) : (
                  <div className="text-center p-6 border border-dashed border-slate-200 dark:border-slate-805 rounded-xl bg-slate-50/50 dark:bg-black/10 py-12 font-sans">
                    <UserCheck size={24} className="mx-auto mb-2 text-slate-300 dark:text-slate-700" />
                    <p className="font-bold text-slate-400">No Hired Candidates</p>
                    <p className="text-[10px] text-slate-500 mt-1 max-w-[240px] mx-auto leading-normal">
                      Hired cards appear here when you advance an ATS applicant to the "Hired" column in your Kanban pipeline.
                    </p>
                  </div>
                )}
              </form>
            )}

            {/* Manual Form entry */}
            {activeFormType === 'manual' && (
              <form onSubmit={handleManualSubmit} className="space-y-4 font-sans">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-550 font-bold uppercase">Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name (e.g. Hassan Al-Hilli)"
                    className="w-full text-xs p-3 bg-slate-50 dark:bg-slate-905 border border-slate-205 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-550 font-bold uppercase">Job Title</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="E.g. Senior Logistics Coordinator"
                    className="w-full text-xs p-3 bg-slate-50 dark:bg-slate-905 border border-slate-205 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-550 font-bold uppercase">Department</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full text-xs p-3 bg-slate-50 dark:bg-slate-905 border border-slate-205 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-350 outline-none"
                    >
                      <option value="Operations">Operations</option>
                      <option value="Sales & Pipeline">Sales & Pipeline</option>
                      <option value="Catering B2B">Catering B2B</option>
                      <option value="Culinary B2B">Culinary B2B</option>
                      <option value="Supply Chain & Logistics">Supply Chain & Logistics</option>
                      <option value="People Operations">People Operations</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-550 font-bold uppercase">Start Date</label>
                    <input
                      type="date"
                      required
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full text-xs p-3 bg-slate-50 dark:bg-slate-905 border border-slate-205 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-slate-550 font-bold uppercase flex items-center gap-1.5">
                    <ImageIcon size={12} /> Avatar URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full text-xs p-3 bg-slate-50 dark:bg-slate-905 border border-slate-205 dark:border-slate-800 rounded-xl text-slate-800 dark:text-white outline-none focus:border-cyan-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-md"
                >
                  Confirm Employee Addition
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
