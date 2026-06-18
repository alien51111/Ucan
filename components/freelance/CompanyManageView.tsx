import React, { useState } from 'react';
import { Plus, Users, DollarSign, Clock, ChevronRight, X, Calendar, AlertCircle } from 'lucide-react';
import { useFreelanceStore } from '../../store/freelanceStore';

interface Props {
  onOpenProject: (id: string) => void;
}

const CompanyManageView: React.FC<Props> = ({ onOpenProject }) => {
  const { projects, postProject } = useFreelanceStore();
  const [filter, setFilter] = useState<'open' | 'in_progress' | 'completed'>('open');
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  // New Project Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState<number | ''>('');
  const [deadline, setDeadline] = useState('');
  const [currentSkill, setCurrentSkill] = useState('');
  const [requiredSkills, setRequiredSkills] = useState<string[]>([]);

  // Companies view all projects in the marketplace
  const companyProjects = projects;
  const filteredProjects = companyProjects.filter(p => p.status === filter);

  const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (currentSkill.trim() && !requiredSkills.includes(currentSkill.trim())) {
        setRequiredSkills([...requiredSkills, currentSkill.trim()]);
        setCurrentSkill('');
      }
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setRequiredSkills(requiredSkills.filter(s => s !== skillToRemove));
  };

  const handlePostProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !budget || !deadline) return;

    postProject({
      title,
      description,
      company: 'Your Company',
      companyLogo: 'YC',
      budget: Number(budget),
      deadline,
      requiredSkills: requiredSkills.length > 0 ? requiredSkills : ['General freelancing']
    });

    setIsPostModalOpen(false);
    
    // Reset Form fields
    setTitle('');
    setDescription('');
    setBudget('');
    setDeadline('');
    setRequiredSkills([]);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open': 
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">OPEN</span>;
      case 'in_progress': 
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400 border border-amber-200 dark:border-amber-800">IN PROGRESS</span>;
      case 'completed': 
        return <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-750">COMPLETED</span>;
      default: 
        return null;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Actions & Tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
        
        {/* Sub-status Filter Buttons */}
        <div className="flex bg-slate-100 dark:bg-slate-850 rounded-lg p-1">
          {['open', 'in_progress', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-5 py-2 text-sm font-bold rounded-md whitespace-nowrap transition-all ${
                filter === f 
                  ? 'bg-white dark:bg-slate-750 text-slate-900 dark:text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {f === 'in_progress' ? 'In Progress' : f.charAt(0).toUpperCase() + f.slice(1)}
              <span className="ml-1.5 px-1.5 py-0.5 text-xs bg-slate-200 dark:bg-slate-800 rounded-full font-bold">
                {companyProjects.filter(p => p.status === f).length}
              </span>
            </button>
          ))}
        </div>
        
        {/* Post Project Trigger */}
        <button 
          onClick={() => setIsPostModalOpen(true)}
          className="flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-full hover:shadow-lg hover:shadow-cyan-500/30 transition-all active:scale-95 text-sm shrink-0 whitespace-nowrap"
        >
          <Plus size={18} />
          Post New Project
        </button>
      </div>

      {/* Posted Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProjects.map(project => (
          <div 
            key={project.id} 
            className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/30 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start mb-3 gap-2">
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white line-clamp-1">{project.title}</h3>
                {getStatusBadge(project.status)}
              </div>
              
              <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-3 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.requiredSkills.map(skill => (
                  <span key={skill} className="px-2 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-850 pt-4 mt-2">
              <div className="flex justify-between items-center text-xs text-slate-500 mb-4 gap-2">
                <span className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300"><DollarSign size={15} /> ${project.budget.toLocaleString()}</span>
                <span className="flex items-center gap-1.5"><Calendar size={15} /> Due {new Date(project.deadline).toLocaleDateString()}</span>
              </div>

              <div className="flex justify-between items-center gap-4">
                <span className="text-xs font-bold text-cyan-600 bg-cyan-50 dark:bg-cyan-950/45 px-3 py-1 rounded-full flex items-center gap-1">
                  <Users size={14} /> {project.proposals.length} Proposals
                </span>

                <button
                  onClick={() => onOpenProject(project.id)}
                  className="px-5 py-2 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-850 text-slate-800 dark:text-slate-200 font-bold rounded-full hover:shadow-md transition-all flex items-center gap-1 text-xs"
                >
                  {project.status === 'open' ? 'Review proposals' : 'Track milestones'} <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-705 flex flex-col items-center justify-center">
            <AlertCircle className="text-slate-400 mb-2" size={32} />
            <p className="text-slate-500 font-bold">No posted projects in this category.</p>
            <p className="text-slate-400 text-xs mt-1">Click top right button to launch your first RFP contract.</p>
          </div>
        )}
      </div>

      {/* Post New Project Modal */}
      {isPostModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/20">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Post New Project RFP</h2>
              <button 
                onClick={() => setIsPostModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <form id="post-project-form" onSubmit={handlePostProject} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Project Title</label>
                  <input 
                    type="text" 
                    required 
                    value={title} 
                    onChange={e => setTitle(e.target.value)} 
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-cyan-500 text-sm" 
                    placeholder="e.g. Modern Logistics Mobile App" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5"> Rpf Statement / Description</label>
                  <textarea 
                    required 
                    value={description} 
                    onChange={e => setDescription(e.target.value)} 
                    rows={4} 
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-cyan-500 text-sm resize-none" 
                    placeholder="Detail client tasks, timeline expectations, final components layout logic, etc." 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Required Skills (Press Enter to add)</label>
                  <input 
                    type="text" 
                    value={currentSkill} 
                    onChange={e => setCurrentSkill(e.target.value)}
                    onKeyDown={handleAddSkill}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-cyan-500 text-sm" 
                    placeholder="e.g. React, UI/UX, TypeScript, Node.js" 
                  />
                  {requiredSkills.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {requiredSkills.map(skill => (
                         <span key={skill} className="px-3 py-1 bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-900 rounded-full text-xs font-bold flex items-center gap-1.5">
                           {skill}
                           <button type="button" onClick={() => removeSkill(skill)} className="hover:text-cyan-900 dark:hover:text-cyan-200"><X size={13} /></button>
                         </span>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Budget Allocation ($)</label>
                    <input 
                      type="number" 
                      required 
                      min={100}
                      value={budget} 
                      onChange={e => setBudget(e.target.value === '' ? '' : Number(e.target.value))} 
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-cyan-500 text-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Target Completion Date</label>
                    <input 
                      type="date" 
                      required 
                      value={deadline} 
                      onChange={e => setDeadline(e.target.value)} 
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-cyan-500 text-sm" 
                    />
                  </div>
                </div>
              </form>
            </div>
            
            <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 flex justify-end">
              <button 
                type="submit" 
                form="post-project-form" 
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-full hover:shadow-lg hover:shadow-cyan-500/30 transition-all text-sm antialiased"
              >
                Publish RFP
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CompanyManageView;
