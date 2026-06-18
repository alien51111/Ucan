import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Circle, Clock, DollarSign, Calendar, Star, Users, MapPin, Briefcase, Plus, MessageSquare, X } from 'lucide-react';
import { useFreelanceStore } from '../../store/freelanceStore';
import { MOCK_FREELANCERS } from '../../lib/mock-data/freelancers';
import { Project, Proposal, Milestone } from '../../lib/mock-data/freelanceMarket';

interface Props {
  projectId: string;
  onBack: () => void;
}

const ActiveProjectView: React.FC<Props> = ({ projectId, onBack }) => {
  const { projects, advanceMilestone, addMilestone, submitReview, acceptProposal, rejectProposal, role } = useFreelanceStore();
  const project = projects.find(p => p.id === projectId);

  const [activeTab, setActiveTab] = useState<'proposals' | 'milestones'>('proposals');
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);

  // Milestone creation form state
  const [showAddMilestone, setShowAddMilestone] = useState(false);
  const [milestoneTitle, setMilestoneTitle] = useState('');
  const [milestoneDate, setMilestoneDate] = useState('');

  // Review form states
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewModal, setShowReviewModal] = useState(false);

  const MY_ID = 'f1'; // Sarah Al-Baghdadi

  if (!project) {
    return (
      <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 font-bold">RFP Contract not found.</p>
        <button onClick={onBack} className="mt-4 px-4 py-2 bg-cyan-600 text-white rounded-full">Back to center</button>
      </div>
    );
  }

  // Auto-switch tabs based on project state
  React.useEffect(() => {
    if (project.status !== 'open') {
      setActiveTab('milestones');
    } else {
      setActiveTab('proposals');
    }
  }, [project.status]);

  const completedMilestones = project.milestones.filter(m => m.status === 'completed').length;
  const totalMilestones = project.milestones.length;
  const progressPercent = totalMilestones === 0 ? 0 : Math.round((completedMilestones / totalMilestones) * 100);

  // Fetch full details of a freelancer profile
  const getFullFreelancerProfile = (freelancerId: string) => {
    const matching = MOCK_FREELANCERS.find(f => f.id === freelancerId);
    if (matching) return matching;
    
    // fallback if not directly pre-seeded
    return {
      id: freelancerId,
      name: 'Independent Contractor',
      role: 'FREELANCER' as const,
      title: 'Expert Senior Architect',
      description: 'Dedicated professional specializing in engineering, full stack development, and design services across Iraq.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
      location: 'Baghdad, IQ',
      rating: 4.8,
      hourlyRate: '$40/hr',
      skills: ['Figma', 'AutoCAD', 'Contract Planning']
    };
  };

  const getStatusPillInfo = (status: string) => {
    switch(status) {
      case 'completed': 
        return { color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900', icon: <CheckCircle2 size={15} /> };
      case 'in_progress': 
        return { color: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400 border border-amber-200 dark:border-amber-900', icon: <Clock size={15} /> };
      default: 
        return { color: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700', icon: <Circle size={15} /> };
    }
  };

  const acceptedProposal = project.proposals.find(p => p.status === 'accepted');

  // Handle addition of milestones
  const handleCreateMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!milestoneTitle.trim() || !milestoneDate) return;
    addMilestone(project.id, milestoneTitle, milestoneDate);
    setMilestoneTitle('');
    setMilestoneDate('');
    setShowAddMilestone(false);
  };

  // Handle project completion feedback from company
  const handleCompanySubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    submitReview(project.id, {
      fromRole: 'company',
      rating: reviewRating,
      comment: reviewComment
    });
    setReviewComment('');
    setShowReviewModal(false);
  };

  // Handle freelancer feedback
  const handleFreelancerSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    submitReview(project.id, {
      fromRole: 'freelancer',
      rating: reviewRating,
      comment: reviewComment
    });
    setReviewComment('');
  };

  // Has this role reviewed already?
  const alreadyReviewed = project.reviews?.some(r => r.fromRole === role);

  return (
    <div className="animate-fade-in space-y-6">
      {/* Navigation Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 rounded-full transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {project.title}
              </h2>
              <span className={`px-2.5 py-0.5 text-xs font-black rounded-full border ${
                project.status === 'completed' 
                  ? 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-705' 
                  : project.status === 'in_progress'
                  ? 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800'
                  : 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800'
              }`}>
                {project.status.toUpperCase()}
              </span>
            </div>
            <p className="text-slate-500 text-sm mt-0.5">{project.company}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Render Tabs ONLY if role is company OR project is open */}
          {role === 'company' && (
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('proposals')}
                disabled={project.status !== 'open'}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'proposals'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 disabled:opacity-40 disabled:cursor-not-allowed'
                }`}
              >
                Proposals ({project.proposals.length})
              </button>
              <button
                onClick={() => setActiveTab('milestones')}
                disabled={project.status === 'open'}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'milestones'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 disabled:opacity-40 disabled:cursor-not-allowed'
                }`}
              >
                Milestones & Progress
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Drawer Dashboard: Details & Stats */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-850 pb-2">RFP Details Overview</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              {project.description}
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-150 dark:border-slate-850 mt-1 text-sm bg-slate-50/50 dark:bg-slate-950/20 p-2.5 rounded-lg">
                <div className="flex items-center gap-2 text-slate-500 font-medium">
                  <DollarSign size={17} className="text-emerald-500" /> Contract Budget
                </div>
                <div className="font-bold text-slate-900 dark:text-white text-base">${project.budget.toLocaleString()}</div>
              </div>

              <div className="flex items-center justify-between pb-3 border-b border-slate-150 dark:border-slate-850 mt-1 text-sm bg-slate-50/50 dark:bg-slate-950/20 p-2.5 rounded-lg">
                <div className="flex items-center gap-2 text-slate-500 font-medium">
                  <Calendar size={17} className="text-blue-500" /> Final Handover
                </div>
                <div className="font-bold text-slate-950 dark:text-slate-100">{new Date(project.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
              </div>

              <div className="pt-2">
                 <h4 className="text-xs font-bold text-slate-400 mb-2.5 uppercase tracking-widest text-[#00E5FF]">Active Specialist</h4>
                 {acceptedProposal ? (
                   <div className="flex items-center gap-3 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                     <img 
                       src={getFullFreelancerProfile(acceptedProposal.freelancerId).image} 
                       alt={acceptedProposal.freelancerName}
                       className="w-11 h-11 rounded-full object-cover border-2 border-cyan-500"
                     />
                     <div>
                       <div className="font-bold text-sm text-slate-900 dark:text-white">{acceptedProposal.freelancerName}</div>
                       <p className="text-xs text-slate-500 line-clamp-1">{acceptedProposal.freelancerTitle}</p>
                       <div className="text-[11px] font-bold text-yellow-500 flex items-center gap-1 mt-0.5">
                         <Star size={11} fill="currentColor" /> {acceptedProposal.freelancerRating} Specialist Score
                       </div>
                     </div>
                   </div>
                 ) : (
                   <div className="text-sm text-slate-500 italic bg-slate-100 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-2">
                     <Users size={16} /> Bidding pool remains open
                   </div>
                 )}
              </div>
            </div>
          </div>

          {/* Feedback & Reviews Display */}
          {project.reviews && project.reviews.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-850 pb-2">Completed Reviews</h3>
              {project.reviews.map(rev => (
                <div key={rev.id} className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-150 dark:border-slate-850 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-[#00E5FF] uppercase tracking-wide">
                      {rev.fromRole === 'company' ? "Client's Feedback" : "Freelancer's Feedback"}
                    </span>
                    <div className="flex items-center gap-0.5 text-yellow-500 font-bold">
                      <Star size={12} fill="currentColor" /> {rev.rating}/5
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Active Panel: Proposals OR Milestones */}
        <div className="lg:col-span-2">
          
          {/* TAB 1: Proposals Bidding View */}
          {activeTab === 'proposals' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm h-full space-y-6">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Contract Bids ({project.proposals.length})</h3>
                <p className="text-xs text-slate-500 mt-1">Accepting an offer will transition this contract to 'In Progress' and decline all alternative bids.</p>
              </div>

              <div className="space-y-6">
                {project.proposals.map((proposal) => {
                  const prof = getFullFreelancerProfile(proposal.freelancerId);
                  return (
                    <div 
                      key={proposal.id} 
                      className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-md transition-all flex flex-col md:flex-row gap-6 justify-between items-start"
                    >
                      <div className="flex-1 space-y-4">
                        <div className="flex items-start gap-3">
                          <img 
                            src={prof.image} 
                            alt={proposal.freelancerName} 
                            className="w-12 h-12 rounded-full object-cover border-2 border-slate-200 dark:border-slate-850 shadow-sm" 
                          />
                          <div>
                            <h4 className="font-extrabold text-slate-900 dark:text-white">{proposal.freelancerName}</h4>
                            <p className="text-xs text-cyan-600 dark:text-cyan-400 font-bold">{proposal.freelancerTitle}</p>
                            <div className="flex items-center gap-1 mt-1 text-yellow-500">
                              <Star size={12} fill="currentColor" />
                              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">{prof.rating} Rating</span>
                              <span className="mx-1 text-slate-300 dark:text-slate-700">•</span>
                              <span className="text-xs text-slate-500">{prof.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 italic">
                          "{proposal.coverLetter}"
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {prof.skills.map(sk => (
                            <span key={sk} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 text-[10px] font-bold rounded">
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Side Bid Cost & Actions Area */}
                      <div className="w-full md:w-auto shrink-0 md:text-right flex flex-col md:items-end justify-between self-stretch gap-4 md:border-l border-slate-205 dark:border-slate-850 md:pl-6">
                        <div>
                          <p className="text-xs text-slate-500 font-medium">Proposed Tender</p>
                          <p className="font-black text-2xl text-emerald-600 dark:text-emerald-400">${proposal.bidAmount.toLocaleString()}</p>
                          <p className="text-xs text-slate-500 font-bold mt-0.5">{proposal.deliveryDays} Days Schedule</p>
                        </div>

                        <div className="space-y-2 w-full">
                          {/* Profile details trigger */}
                          <button
                            onClick={() => setSelectedProfileId(selectedProfileId === proposal.freelancerId ? null : proposal.freelancerId)}
                            className="w-full py-1.5 px-4 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850 rounded-xl transition-all font-bold text-xs"
                          >
                            {selectedProfileId === proposal.freelancerId ? 'Close Bio' : 'View Full Profile'}
                          </button>

                          {project.status === 'open' && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => acceptProposal(project.id, proposal.id)}
                                className="flex-1 py-1.5 px-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-xl transition-all text-xs"
                              >
                                Accept
                              </button>
                              <button
                                onClick={() => rejectProposal(project.id, proposal.id)}
                                className="flex-1 py-1.5 px-4 border border-rose-300 text-rose-600 dark:border-rose-900/60 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 font-bold rounded-xl transition-all text-xs"
                              >
                                Decline
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {project.proposals.length === 0 && (
                  <div className="py-12 text-center text-slate-500">
                    No active proposals submitted for this contract yet.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: Milestones & Progress Tracking Area */}
          {activeTab === 'milestones' && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm h-full space-y-6">
              
              {/* Tracker Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-850 gap-4">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Active Milestone Tracking</h3>
                  <p className="text-xs text-slate-500 mt-1">Progress milestones to release deliverable batches.</p>
                </div>
                
                <div className="text-right">
                  <div className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                    {progressPercent}%
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CONTRACT DELIVERED</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-100 dark:bg-slate-850 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2.5 rounded-full transition-all duration-700 ease-out" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 text-sm text-slate-600 dark:text-slate-400 font-bold">
                <span>{completedMilestones} of {totalMilestones} milestones completed</span>
                
                {/* Add Milestone Trigger (only company in progress) */}
                {role === 'company' && project.status === 'in_progress' && (
                  <button
                    onClick={() => setShowAddMilestone(!showAddMilestone)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-400 hover:opacity-90 rounded-full font-extrabold text-xs"
                  >
                    <Plus size={14} /> Add Milestone
                  </button>
                )}
              </div>

              {/* Add Milestone Inline Form */}
              {showAddMilestone && (
                <form onSubmit={handleCreateMilestone} className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4 animate-fade-in">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide">New Milestone RFP Target</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Milestone Name / Task</label>
                      <input 
                        type="text" 
                        required 
                        value={milestoneTitle}
                        onChange={e => setMilestoneTitle(e.target.value)}
                        placeholder="e.g. Wireframe submission"
                        className="w-full bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-755 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">Target Due Date</label>
                      <input 
                        type="date" 
                        required 
                        value={milestoneDate}
                        onChange={e => setMilestoneDate(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-755 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 text-xs">
                    <button 
                      type="button" 
                      onClick={() => setShowAddMilestone(false)}
                      className="px-4 py-2 border border-slate-250 dark:border-slate-800 rounded-lg text-slate-500 font-bold"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg"
                    >
                      Save Milestone
                    </button>
                  </div>
                </form>
              )}

              {/* Milestones list with progress movers */}
              <div className="space-y-4">
                {project.milestones.map((milestone, index) => {
                  const statusInfo = getStatusPillInfo(milestone.status);
                  return (
                    <div 
                      key={milestone.id} 
                      className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 gap-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 flex items-center justify-center w-6 h-6 rounded-full border-2 font-bold text-xs ${
                          milestone.status === 'completed' 
                            ? 'bg-emerald-500 border-emerald-500 text-white' 
                            : milestone.status === 'in_progress'
                            ? 'border-amber-500 text-amber-500'
                            : 'border-slate-300 dark:border-slate-600 text-slate-400'
                        }`}>
                          {milestone.status === 'completed' ? <CheckCircle2 size={13} /> : index + 1}
                        </div>
                        <div>
                          <h4 className={`font-bold text-sm ${milestone.status === 'completed' ? 'text-slate-500 line-through' : 'text-slate-900 dark:text-white'}`}>
                            {milestone.title}
                          </h4>
                          <span className="text-[11px] text-slate-500 inline-flex items-center gap-1.5 mt-0.5">
                            <Calendar size={11} /> Target: {new Date(milestone.dueDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 p-2 sm:p-0">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 ${statusInfo.color}`}>
                          {statusInfo.icon} {milestone.status === 'completed' ? 'COMPLETED' : milestone.status === 'in_progress' ? 'IN PROGRESS' : 'PENDING'}
                        </span>

                        {/* Stage Movers: pending -> in_progress -> completed */}
                        {role === 'company' && project.status === 'in_progress' && milestone.status !== 'completed' && (
                          <button
                            onClick={() => advanceMilestone(project.id, milestone.id)}
                            className="px-3 py-1 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold rounded-lg transition-all"
                          >
                            {milestone.status === 'pending' ? 'Start' : 'Complete'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}

                {project.milestones.length === 0 && (
                  <div className="text-center py-8 text-slate-500 text-sm italic">
                    No deliverables defined yet. Add milestones to track deliverables schedule.
                  </div>
                )}
              </div>

              {/* Complete project trigger for company reviews */}
              {role === 'company' && project.status === 'in_progress' && (
                <div className="pt-6 border-t border-slate-100 dark:border-slate-850 flex flex-col items-center">
                  <p className="text-xs text-slate-500 text-center mb-3">
                    Progress metrics: {completedMilestones} of {totalMilestones} completed milestones.
                  </p>
                  <button
                    onClick={() => {
                      setReviewComment('');
                      setReviewRating(5);
                      setShowReviewModal(true);
                    }}
                    disabled={totalMilestones > 0 && completedMilestones < totalMilestones}
                    className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed text-white font-extrabold rounded-full hover:shadow-lg transition-all text-sm"
                  >
                    Mark Project Complete & Leave Feedback
                  </button>
                  {totalMilestones > 0 && completedMilestones < totalMilestones && (
                    <p className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold mt-1">
                      ⚠️ Complete all {totalMilestones} milestone phases first
                    </p>
                  )}
                </div>
              )}

              {/* Freelancer rating feedback trigger */}
              {role === 'freelancer' && project.status === 'completed' && !alreadyReviewed && (
                <div className="pt-6 border-t border-slate-150 dark:border-slate-850 bg-cyan-500/10 p-5 rounded-2xl mt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="text-[#00E5FF]" size={20} />
                    <h4 className="font-extrabold text-slate-900 dark:text-white text-sm uppercase tracking-wide">Leave feedback for this Client</h4>
                  </div>
                  <p className="text-xs text-slate-500 mb-4">Rate your working experience with Your Company / Client on this contract.</p>
                  <form onSubmit={handleFreelancerSubmitReview} className="space-y-3">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-500 mr-2">Deliverable Rating:</span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setReviewRating(star)}
                          className="text-amber-500 focus:outline-none"
                        >
                          <Star size={20} fill={reviewRating >= star ? 'currentColor' : 'none'} />
                        </button>
                      ))}
                    </div>
                    <div>
                      <textarea
                        required
                        rows={3}
                        value={reviewComment}
                        onChange={e => setReviewComment(e.target.value)}
                        placeholder="Write dynamic logs, working harmony feedback, budget transparency..."
                        className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-xs outline-none focus:ring-1 focus:ring-cyan-500 resize-none text-slate-800 dark:text-slate-100"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#00E5FF] hover:opacity-90 text-slate-950 font-bold rounded-lg text-xs"
                    >
                      Send Feedback
                    </button>
                  </form>
                </div>
              )}

            </div>
          )}

        </div>

      </div>

      {/* Specialist Full Profile Modal */}
      {selectedProfileId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          {(() => {
            const prof = getFullFreelancerProfile(selectedProfileId);
            return (
              <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col border border-slate-250 dark:border-slate-800 animate-slide-in">
                <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/20 flex justify-between items-center">
                  <h3 className="font-extrabold text-slate-900 dark:text-white">Expert Profile Dossier</h3>
                  <button 
                    onClick={() => setSelectedProfileId(null)}
                    className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-850 rounded-full transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="p-6 space-y-6 overflow-y-auto">
                  <div className="flex items-center gap-4">
                    <img 
                      src={prof.image} 
                      alt={prof.name} 
                      className="w-16 h-16 rounded-full object-cover border-4 border-slate-100 dark:border-slate-800 shadow-sm" 
                    />
                    <div>
                      <h4 className="text-xl font-extrabold text-slate-900 dark:text-white leading-tight">{prof.name}</h4>
                      <p className="text-sm text-cyan-600 dark:text-cyan-400 font-bold">{prof.title}</p>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-semibold mt-1">
                        <MapPin size={13} /> {prof.location}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-150 dark:border-slate-850">
                       <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Tender Rate</p>
                       <p className="font-bold text-slate-900 dark:text-white text-sm">{prof.hourlyRate || 'N/A'}</p>
                     </div>
                     <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-150 dark:border-slate-850">
                       <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Deliverable Score</p>
                       <p className="font-bold text-yellow-500 text-xs flex items-center gap-1.5 mt-0.5">
                         <Star size={13} fill="currentColor" /> {prof.rating} / 5.0
                       </p>
                     </div>
                  </div>

                  <div>
                     <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Brief Biography</h5>
                     <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                       {prof.description}
                     </p>
                  </div>

                  <div>
                     <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2.5">Skills Taxonomy</h5>
                     <div className="flex flex-wrap gap-1.5">
                       {prof.skills.map((s: string) => (
                         <span key={s} className="px-2.5 py-1 bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 rounded text-xs font-semibold">
                           {s}
                         </span>
                       ))}
                     </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Company Rate Freelancer Feedback Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl w-full max-w-md overflow-hidden flex flex-col border border-slate-200 dark:border-slate-800">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/20 flex justify-between items-center">
              <h3 className="font-extrabold text-slate-900 dark:text-white">Review Contract Performance</h3>
              <button 
                onClick={() => setShowReviewModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-850 rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCompanySubmitReview} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Performance Rating Score</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setReviewRating(star)}
                      className="text-amber-500 hover:scale-110 transition-transform focus:outline-none"
                    >
                      <Star size={26} fill={reviewRating >= star ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Detailed Comments</label>
                <textarea
                  required
                  rows={4}
                  value={reviewComment}
                  onChange={e => setReviewComment(e.target.value)}
                  placeholder="Review working efficiency, communication rating, speed of milestone compliance..."
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 text-xs outline-none focus:ring-2 focus:ring-cyan-500 text-slate-800 dark:text-slate-100 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-full text-slate-500 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold rounded-full hover:shadow-lg text-xs"
                >
                  Submit & Complete RFP
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ActiveProjectView;
