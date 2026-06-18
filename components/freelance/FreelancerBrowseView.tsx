import React, { useState } from 'react';
import { Search, MapPin, Clock, DollarSign, ChevronRight, X, AlertCircle } from 'lucide-react';
import { useFreelanceStore } from '../../store/freelanceStore';
import { Project } from '../../lib/mock-data/freelanceMarket';

interface Props {
  onOpenProject: (id: string) => void;
}

const FreelancerBrowseView: React.FC<Props> = ({ onOpenProject }) => {
  const { projects, submitProposal } = useFreelanceStore();
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [bidAmount, setBidAmount] = useState<number>(0);
  const [deliveryDays, setDeliveryDays] = useState<number>(0);
  const [coverLetter, setCoverLetter] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const MY_ID = 'f1'; // Sarah Al-Baghdadi

  // Filter projects by search query
  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.requiredSkills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800';
      case 'in_progress': return 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800';
      case 'completed': return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-705';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getProposalBadge = (project: Project) => {
    const prop = project.proposals.find(pr => pr.freelancerId === MY_ID);
    if (!prop) return null;

    switch (prop.status) {
      case 'accepted':
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300">My Proposal: ACCEPTED</span>;
      case 'declined':
      case 'rejected':
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">My Proposal: DECLINED</span>;
      default:
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">My Proposal: PENDING (${prop.bidAmount})</span>;
    }
  };

  const handleOpenProjectModal = (project: Project) => {
    setSelectedProject(project);
    setBidAmount(project.budget);
    setDeliveryDays(14);
    setCoverLetter('');
    setSubmitSuccess(false);
  };

  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;
    
    submitProposal(selectedProject.id, {
      freelancerId: MY_ID,
      freelancerName: 'Sarah Al-Baghdadi',
      freelancerTitle: 'Senior Architectural Designer',
      freelancerRating: 4.9,
      coverLetter,
      bidAmount,
      deliveryDays
    });
    
    setSubmitSuccess(true);
    setTimeout(() => {
      setSelectedProject(null);
    }, 1800);
  };

  const hasSubmittedProposal = (project: Project) => {
    return project.proposals.some(p => p.freelancerId === MY_ID);
  };

  return (
    <div className="space-y-6">
      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm text-sm font-bold text-slate-700 dark:text-slate-300">
          <span>Number of projects:</span>
          <span className="bg-cyan-600 text-white px-2.5 py-0.5 rounded-full text-xs font-black shadow-sm">
            {filteredProjects.length}
          </span>
        </div>
        
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="Search projects or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
          />
        </div>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProjects.map((project) => (
          <div key={project.id} className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-colors flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-3 items-center">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                  {project.companyLogo}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white line-clamp-1" title={project.title}>
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-500">{project.company}</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(project.status)}`}>
                {project.status.toUpperCase()}
              </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 flex-1">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.requiredSkills.slice(0, 3).map(skill => (
                <span key={skill} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded text-xs leading-none">
                  {skill}
                </span>
              ))}
              {project.requiredSkills.length > 3 && (
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded text-xs leading-none">
                  +{project.requiredSkills.length - 3}
                </span>
              )}
            </div>

            {/* Proposal Feedback Details */}
            {hasSubmittedProposal(project) && (
              <div className="mb-4">
                {getProposalBadge(project)}
              </div>
            )}

            <div className="flex items-center justify-between text-sm text-slate-500 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
                <DollarSign size={16} className="text-emerald-500" />
                ${project.budget.toLocaleString()} 
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={16} />
                {new Date(project.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              </div>
            </div>

            <div className="flex items-center justify-between mt-auto">
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 dark:bg-slate-850 px-2.5 py-1 rounded-full">
                {project.proposals.length} Proposals
              </span>
              
              {project.status === 'open' ? (
                <button 
                  onClick={() => handleOpenProjectModal(project)}
                  className="flex items-center gap-1 text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 transition-colors"
                >
                  {hasSubmittedProposal(project) ? 'View Bid' : 'View & Apply'} <ChevronRight size={16} />
                </button>
              ) : (
                <button 
                  onClick={() => onOpenProject(project.id)}
                  className="flex items-center gap-1 text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors"
                >
                  View Tracker <ChevronRight size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
        {filteredProjects.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center">
            <AlertCircle className="text-slate-400 mb-2" size={32} />
            <p className="text-slate-500 font-medium">No projects found matching your criteria.</p>
            <p className="text-slate-400 text-xs mt-1">Try switching tabs or searching for other services.</p>
          </div>
        )}
      </div>

      {/* Project Detail & Proposal Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-start bg-slate-50 dark:bg-slate-950/20">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                  {selectedProject.companyLogo}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedProject.title}</h2>
                  <p className="text-slate-500 text-sm">{selectedProject.company}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedProject(null)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-850 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Left Column: Details */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider mb-2">Project Description</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider mb-2">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.requiredSkills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-cyan-50 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-300 border border-cyan-100 dark:border-cyan-800/50 rounded-full text-xs font-semibold">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                     <p className="text-xs text-slate-500 mb-1">Budget Allocation</p>
                     <p className="font-extrabold text-slate-900 dark:text-white text-xl">${selectedProject.budget.toLocaleString()}</p>
                   </div>
                   <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                     <p className="text-xs text-slate-500 mb-1">Target Submission</p>
                     <p className="font-extrabold text-slate-900 dark:text-white text-sm py-1">
                       {new Date(selectedProject.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                     </p>
                   </div>
                </div>
              </div>

              {/* Right Column: Proposal Form */}
              <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1">
                  {hasSubmittedProposal(selectedProject) ? 'Your Submitted Pitch' : 'Apply Now'}
                </h3>
                <p className="text-xs text-slate-500 mb-6">
                  {hasSubmittedProposal(selectedProject) ? 'You have applied for this contract.' : 'Deliver your profile to secure this contract.'}
                </p>

                {submitSuccess ? (
                  <div className="min-h-[250px] flex flex-col items-center justify-center text-center animate-fade-in">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                      <Clock size={32} />
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">Proposal Submitted!</h4>
                    <p className="text-sm text-slate-500">Your bid is safely locked. The client has been apprised.</p>
                  </div>
                ) : hasSubmittedProposal(selectedProject) ? (
                  <div className="space-y-4">
                    {(() => {
                      const prop = selectedProject.proposals.find(p => p.freelancerId === MY_ID);
                      if (!prop) return null;
                      return (
                        <>
                          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
                            <div>
                              <p className="text-xs font-semibold text-slate-500">Your Proposed Bid</p>
                              <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">${prop.bidAmount.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-slate-500">Timeline / Days</p>
                              <p className="text-sm font-bold text-slate-900 dark:text-white">{prop.deliveryDays} Calendar Days</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-slate-500">Cover Pitch</p>
                              <p className="text-xs text-slate-600 dark:text-slate-400 italic bg-slate-50 dark:bg-slate-950 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 mt-1">
                                "{prop.coverLetter}"
                              </p>
                            </div>
                          </div>
                          
                          <div className="text-center py-2">
                            {getProposalBadge(selectedProject)}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                ) : (
                  <form onSubmit={handleSubmitProposal} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Your Proposed Budget ($)</label>
                      <input 
                        type="number" 
                        required
                        min={100}
                        value={bidAmount || ''}
                        onChange={(e) => setBidAmount(Number(e.target.value))}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Delivery Schedule (Days)</label>
                      <input 
                        type="number" 
                        required
                        min={1}
                        value={deliveryDays || ''}
                        onChange={(e) => setDeliveryDays(Number(e.target.value))}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Pitch / Cover Letter</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Explain why you are the perfect fit for this contract! Cite similar successful undertakings..."
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none text-xs"
                      />
                    </div>
                    
                    <button 
                      type="submit"
                      className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-full hover:shadow-lg hover:shadow-cyan-500/30 transition-all active:scale-[0.98] mt-2 text-sm"
                    >
                      Submit Proposal
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FreelancerBrowseView;
