import React, { useState } from 'react';
import { Plus, Users, DollarSign, Clock, ChevronRight, X, Calendar, AlertCircle, ArrowLeft, CheckCircle2, Circle, Star, MessageSquare } from 'lucide-react';
import { useFreelanceStore } from '../../store/freelanceStore';
import { useTranslationStore } from '../../store/translationStore';
import { Project, Proposal, Milestone } from '../../lib/mock-data/freelanceMarket';
import { MOCK_FREELANCERS } from '../../lib/mock-data/freelancers';
import FreelancersListView from './FreelancersListView';
import {
  getLocalizedCoverLetter,
  getLocalizedFreelancerTitle,
  formatCalendarDays,
} from '../../lib/freelanceLocalization';

const CompanyProjectMarketPanel: React.FC<{ onFreelancerSelect: (id: string) => void }> = ({ onFreelancerSelect }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const { projects, postProject } = useFreelanceStore();
  const [activeTab, setActiveTab] = useState<'my_posted_projects' | 'freelancers'>('my_posted_projects');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [selectedSubStatus, setSelectedSubStatus] = useState<'open' | 'in_progress' | 'completed'>('open');
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  // New Project form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState<number | ''>('');
  const [deadline, setDeadline] = useState('');
  const [currentSkill, setCurrentSkill] = useState('');
  const [requiredSkills, setRequiredSkills] = useState<string[]>([]);

  // Filter: ONLY projects posted by this company (Your Company)
  const myPostedProjects = projects.filter(p => p.company === 'Your Company' || p.companyLogo === 'YC');
  const filteredProjects = myPostedProjects.filter(p => p.status === selectedSubStatus);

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

  const handlePost = (e: React.FormEvent) => {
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
    
    // Reset fields
    setTitle('');
    setDescription('');
    setBudget('');
    setDeadline('');
    setRequiredSkills([]);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open': 
        return <span className="px-2.5 py-1 text-[10px] font-black rounded-full bg-emerald-105 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-405 border border-emerald-200 dark:border-emerald-800">OPEN</span>;
      case 'in_progress': 
        return <span className="px-2.5 py-1 text-[10px] font-black rounded-full bg-amber-100 text-amber-700 dark:bg-amber-955 dark:text-amber-400 border border-amber-200 dark:border-amber-800">IN PROGRESS</span>;
      case 'completed': 
        return <span className="px-2.5 py-1 text-[10px] font-black rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-202 dark:border-slate-700">COMPLETED</span>;
      default: 
        return null;
    }
  };

  if (activeProjectId) {
    return (
      <CompanyProjectDetail 
        projectId={activeProjectId} 
        onBack={() => setActiveProjectId(null)}
        onFreelancerSelect={onFreelancerSelect}
      />
    );
  }

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="space-y-6">
      
      {/* Horizontal Sub-nav (My Posted Projects | Freelancers) + "+ Post New Project" Action button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 gap-4">
        
        <div className="flex gap-6">
          <button
            id="tab-my-posted-projects"
            onClick={() => { setActiveTab('my_posted_projects'); }}
            className={`pb-2 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'my_posted_projects'
                ? 'border-cyan-500 font-extrabold text-slate-900 dark:text-white'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'
            }`}
          >
            {t('مشاريعي المنشورة', 'My Posted Projects')}
          </button>
          
          <button
            id="tab-company-freelancers"
            onClick={() => { setActiveTab('freelancers'); }}
            className={`pb-2 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'freelancers'
                ? 'border-cyan-500 font-extrabold text-slate-900 dark:text-white'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400'
            }`}
          >
            {t('المستقلون', 'Freelancers')}
          </button>
        </div>

        {/* Replaces any browse controls with the Post trigger */}
        {activeTab === 'my_posted_projects' && (
          <button 
            onClick={() => setIsPostModalOpen(true)}
            className="flex items-center justify-center gap-2 px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-extrabold rounded-full hover:shadow-lg transition-all active:scale-95 text-xs self-start md:self-auto"
          >
            <Plus size={16} />
            {t('نشر مشروع جديد', 'Post New Project')}
          </button>
        )}
      </div>

      {activeTab === 'freelancers' ? (
        <FreelancersListView role="company" onFreelancerSelect={onFreelancerSelect} />
      ) : (
        <div className="space-y-6 animate-fade-in">
          
          {/* Sub-status categories inside Posted Projects */}
          <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl w-fit border border-slate-200 dark:border-slate-800">
            {(['open', 'in_progress', 'completed'] as const).map((filterVal) => (
              <button
                key={filterVal}
                onClick={() => setSelectedSubStatus(filterVal)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedSubStatus === filterVal
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm font-black'
                    : 'text-slate-500 hover:text-slate-705 dark:text-slate-400'
                }`}
              >
                {filterVal === 'in_progress' ? 'In Progress' : filterVal.charAt(0).toUpperCase() + filterVal.slice(1)}
                <span className="ml-1.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-full text-[10px] font-black">
                  {myPostedProjects.filter(p => p.status === filterVal).length}
                </span>
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <h3 className="font-extrabold text-slate-900 dark:text-white line-clamp-1" title={project.title}>
                      {project.title}
                    </h3>
                    {getStatusBadge(project.status)}
                  </div>

                  <p className="text-slate-500 dark:text-slate-400 text-xs line-clamp-3 mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.requiredSkills.map(skill => (
                      <span key={skill} className="px-2 py-0.5 text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
                  <div className="flex justify-between items-center text-xs text-slate-505 mb-4 gap-2">
                    <span className="flex items-center gap-1 font-bold text-slate-705 dark:text-slate-300">
                      <DollarSign size={14} className="text-emerald-500" /> ${project.budget.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> Due {new Date(project.deadline).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex justify-between items-center gap-2">
                    <span className="text-[11px] font-black text-cyan-600 bg-cyan-100/40 dark:bg-cyan-950/45 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                      <Users size={12} /> {project.proposals.length} {t('عرض', 'Proposals')}
                    </span>

                    <button
                      onClick={() => setActiveProjectId(project.id)}
                      className="px-4 py-1.5 bg-gradient-to-r from-slate-100 to-slate-205 dark:from-slate-800 dark:to-slate-850 text-slate-800 dark:text-slate-200 font-extrabold rounded-full hover:shadow transition-all text-[11px] flex items-center gap-0.5"
                    >
                      {project.status === 'open' ? t('إدارة العروض', 'Manage Proposals') : t('تتبع المراحل', 'Track Milestones')} <ChevronRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredProjects.length === 0 && (
              <div className="col-span-full py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 flex flex-col items-center justify-center">
                <AlertCircle className="text-slate-400 mb-2" size={32} />
                <p className="text-slate-550 font-bold">No posted projects under this status.</p>
                <p className="text-slate-400 text-xs mt-1">Click the "Post New Project" button to create an RFP contract.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Post Modal */}
      {isPostModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden">
            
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
              <form onSubmit={handlePost} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Project Title</label>
                  <input 
                    type="text" 
                    required 
                    value={title} 
                    onChange={e => setTitle(e.target.value)} 
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 rounded-lg px-4 py-2 text-xs outline-none focus:ring-2 focus:ring-cyan-500" 
                    placeholder="e.g. Arab-Tech ERP Module Installation" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">RFP Statement / Description</label>
                  <textarea 
                    required 
                    rows={4} 
                    value={description} 
                    onChange={e => setDescription(e.target.value)} 
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 p-4 rounded-lg text-xs outline-none focus:ring-2 focus:ring-cyan-500" 
                    placeholder="Specify the context, required technologies, integrations, and milestones expectations..." 
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Contract Budget ($)</label>
                    <input 
                      type="number" 
                      required 
                      min="100"
                      value={budget} 
                      onChange={e => setBudget(e.target.value !== '' ? Number(e.target.value) : '')} 
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 px-4 py-2 text-xs outline-none focus:ring-2 focus:ring-cyan-500" 
                      placeholder="e.g. 5000" 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Handover Deadline</label>
                    <input 
                      type="date" 
                      required 
                      value={deadline} 
                      onChange={e => setDeadline(e.target.value)} 
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 px-4 py-2 text-xs outline-none focus:ring-2 focus:ring-cyan-500" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Required Skills (Write skill & press Enter)</label>
                  <input 
                    type="text" 
                    value={currentSkill} 
                    onChange={e => setCurrentSkill(e.target.value)} 
                    onKeyDown={handleAddSkill}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800 px-4 py-2 text-xs outline-none focus:ring-2 focus:ring-cyan-500 mb-2" 
                    placeholder="Write a skill and press Enter..." 
                  />
                  
                  <div className="flex flex-wrap gap-2">
                    {requiredSkills.map(skill => (
                      <span key={skill} className="flex items-center gap-1 px-3 py-1 bg-cyan-50 dark:bg-cyan-955 text-cyan-805 dark:text-cyan-300 rounded-full text-xs font-bold border border-cyan-100 dark:border-cyan-800">
                        {skill}
                        <button type="button" onClick={() => removeSkill(skill)} className="text-cyan-600 dark:text-cyan-405 hover:text-rose-500 text-xs">
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-bold">
                  <button 
                    type="button" 
                    onClick={() => setIsPostModalOpen(false)}
                    className="px-5 py-2.5 border border-slate-250 dark:border-slate-800 rounded-lg text-slate-505"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:opacity-90"
                  >
                    Publish RFP Contract
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


// Subcomponent: CompanyProjectDetail (Internal Proposals tab, Milestones tab with interactive movers)
interface DetailProps {
  projectId: string;
  onBack: () => void;
  onFreelancerSelect: (id: string) => void;
}

const CompanyProjectDetail: React.FC<DetailProps> = ({ projectId, onBack, onFreelancerSelect }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const { projects, advanceMilestone, addMilestone, submitReview, acceptProposal, rejectProposal } = useFreelanceStore();
  const project = projects.find(p => p.id === projectId);

  const [activeTab, setActiveTab] = useState<'proposals' | 'milestones'>('proposals');
  const [selectedFreelancerId, setSelectedFreelancerId] = useState<string | null>(null);

  // New Milestone Form State
  const [showAddMilestone, setShowAddMilestone] = useState(false);
  const [milestoneTitle, setMilestoneTitle] = useState('');
  const [milestoneDate, setMilestoneDate] = useState('');

  // Review Form state
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewModal, setShowReviewModal] = useState(false);

  // Auto-switch tabs based on project state
  React.useEffect(() => {
    if (project) {
      if (project.status !== 'open') {
        setActiveTab('milestones');
      } else {
        setActiveTab('proposals');
      }
    }
  }, [project?.status]);

  if (!project) {
    return (
      <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-550 font-bold">Contract project not found.</p>
        <button onClick={onBack} className="mt-4 px-4 py-2 bg-cyan-600 text-white rounded-full">Back to center</button>
      </div>
    );
  }

  const completedMilestones = project.milestones.filter(m => m.status === 'completed').length;
  const totalMilestones = project.milestones.length;
  const progressPercent = totalMilestones === 0 ? 0 : Math.round((completedMilestones / totalMilestones) * 100);

  const getFullFreelancerProfile = (id: string) => {
    const matching = MOCK_FREELANCERS.find(f => f.id === id);
    if (matching) return matching;
    return {
      id,
      name: 'Independent Contractor',
      role: 'FREELANCER' as const,
      title: 'Expert Senior Designer',
      description: 'Dedicated professional specializing in engineering, full stack development, and design services across Iraq.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
      location: 'Arbil, IQ',
      rating: 4.8,
      hourlyRate: '$44/hr',
      skills: ['Figma', 'React', 'Management']
    };
  };

  const getStatusPillInfo = (status: string) => {
    switch(status) {
      case 'completed': 
        return { color: 'bg-emerald-100 text-emerald-707 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900', icon: <CheckCircle2 size={13} /> };
      case 'in_progress': 
        return { color: 'bg-amber-100 text-amber-707 dark:bg-amber-955 dark:text-amber-405 border border-amber-202 dark:border-amber-900', icon: <Clock size={13} /> };
      default: 
        return { color: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700', icon: <Circle size={13} /> };
    }
  };

  const acceptedProposal = project.proposals.find(p => p.status === 'accepted');

  const handleCreateMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!milestoneTitle.trim() || !milestoneDate) return;
    addMilestone(project.id, milestoneTitle, milestoneDate);
    setMilestoneTitle('');
    setMilestoneDate('');
    setShowAddMilestone(false);
  };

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

  const alreadyReviewed = project.reviews?.some(r => r.fromRole === 'company');

  return (
    <div className="animate-fade-in space-y-6">
      
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-201 dark:border-slate-800 gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2.5 bg-slate-100 hover:bg-slate-205 dark:bg-slate-800 dark:hover:bg-slate-755 text-slate-700 dark:text-slate-300 rounded-full transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-909 dark:text-white">{project.title}</h2>
              <span className={`px-2.5 py-0.5 text-xs font-black rounded-full border ${
                project.status === 'completed'
                  ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200'
                  : project.status === 'in_progress'
                  ? 'bg-amber-100 text-amber-700 border-amber-202 dark:bg-amber-955'
                  : 'bg-emerald-100 text-emerald-700 border-emerald-202 dark:bg-emerald-950'
              }`}>
                {project.status.toUpperCase()}
              </span>
            </div>
            <p className="text-xs text-slate-550 mt-0.5">{project.company}</p>
          </div>
        </div>

        {/* Tab selector inside Details */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('proposals')}
            disabled={project.status !== 'open'}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'proposals'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-709 dark:text-slate-400 disabled:opacity-40 disabled:cursor-not-allowed'
            }`}
          >
            {t('العروض', 'Proposals')} ({project.proposals.length})
          </button>
          <button
            onClick={() => setActiveTab('milestones')}
            disabled={project.status === 'open'}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'milestones'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-505 hover:text-slate-709 dark:text-slate-400 disabled:opacity-40 disabled:cursor-not-allowed'
            }`}
          >
            {t('المراحل والتقدم', 'Milestones & Progress')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Drawer Card info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-850 pb-2">Contract Overview</h3>
            <p className="text-sm text-slate-655 dark:text-slate-400 leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-150 dark:border-slate-850 text-sm bg-slate-55/40 dark:bg-slate-950/25 p-2.5 rounded-lg">
                <span className="flex items-center gap-1.5 text-slate-500 font-medium">
                  <DollarSign size={17} className="text-emerald-500" /> Contract Budget
                </span>
                <span className="font-bold text-slate-900 dark:text-white text-base">${project.budget.toLocaleString()}</span>
              </div>

              <div className="flex items-center justify-between pb-3 border-b border-slate-150 dark:border-slate-850 text-sm bg-slate-55/40 dark:bg-slate-950/25 p-2.5 rounded-lg">
                <span className="flex items-center gap-1.5 text-slate-505 font-medium">
                  <Calendar size={17} className="text-blue-500" /> Target Handover
                </span>
                <span className="font-bold text-slate-900 dark:text-white">{new Date(project.deadline).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">Competency Requirements</h4>
              <div className="flex flex-wrap gap-1.5">
                {project.requiredSkills.map(skill => (
                  <span key={skill} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 rounded text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {acceptedProposal && (
              <div className="mt-6 pt-4 border-t border-slate-101">
                <h4 className="text-xs font-bold text-slate-400 mb-2.5 uppercase tracking-wider">Accepted Specialist</h4>
                <div className="flex items-center gap-3 bg-slate-55 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-201 dark:border-slate-850">
                  <img 
                    src={getFullFreelancerProfile(acceptedProposal.freelancerId).image} 
                    alt={acceptedProposal.freelancerName}
                    className="w-10 h-10 rounded-full object-cover border-2 border-cyan-500"
                  />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-xs">{acceptedProposal.freelancerName}</div>
                    <p className="text-[10px] text-slate-500 clip-clamp-1">{getLocalizedFreelancerTitle(acceptedProposal, lang)}</p>
                    <div className="text-[10px] text-yellow-500 font-extrabold flex items-center gap-0.5 mt-0.5">
                      <Star size={10} fill="currentColor" /> {acceptedProposal.freelancerRating} {t('تقييم', 'Score')}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Feedback details */}
          {project.reviews && project.reviews.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-101 pb-2">Completed Reviews</h3>
              {project.reviews.map(rev => (
                <div key={rev.id} className="bg-slate-50 dark:bg-slate-950 p-3 rounded-lg border border-slate-201 dark:border-slate-850 space-y-1.5">
                  <div className="flex justify-between items-center text-xs text-slate-705">
                    <span className="font-bold text-cyan-530 uppercase">
                      {rev.fromRole === 'company' ? "Your Feedback" : "Freelancer Feedback"}
                    </span>
                    <span className="flex items-center font-bold text-yellow-500 gap-0.5">
                      <Star size={10} fill="currentColor" /> {rev.rating}/5
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 italic">"{rev.comment}"</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Active area */}
        <div className="lg:col-span-2">
          
          {activeTab === 'proposals' ? (
            /* Proposals tab: Gated Accept/Decline list with mini profiles */
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                  {t(`مجموعة العروض النشطة (${project.proposals.length})`, `Active Bidding Pool (${project.proposals.length})`)}
                </h3>
                <p className="text-xs text-slate-550 mt-1">
                  {t('اختر أفضل مرشح لبدء مراحل العقد.', 'Select an optimal candidate to kick off the contract milestones.')}
                </p>
              </div>

              <div className="space-y-6 animate-fade-in">
                {project.proposals.map((proposal) => {
                  const prof = getFullFreelancerProfile(proposal.freelancerId);
                  const isExpanded = selectedFreelancerId === proposal.freelancerId;
                  return (
                    <div key={proposal.id} className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col gap-4">
                      
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="flex gap-3">
                          <img src={prof.image} alt={proposal.freelancerName} className="w-12 h-12 rounded-full object-cover border-2 border-slate-201 dark:border-slate-800" />
                          <div>
                            <h4 className="font-bold text-slate-900 dark:text-white text-sm">{proposal.freelancerName}</h4>
                            <p className="text-xs text-cyan-600 font-extrabold">{getLocalizedFreelancerTitle(proposal, lang)}</p>
                            <div className="flex items-center gap-1.5 text-xs text-yellow-500 mt-1">
                              <Star size={12} fill="currentColor" /> {prof.rating} {t('تقييم المتخصص', 'Specialist Score')}
                            </div>
                          </div>
                        </div>

                        <div className="sm:text-right">
                          <p className="text-[10px] text-slate-450 uppercase tracking-wider font-extrabold">{t('العرض المقترح', 'Proposed Tender')}</p>
                          <p className="text-lg font-black text-emerald-600 dark:text-emerald-450">${proposal.bidAmount.toLocaleString()}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{formatCalendarDays(proposal.deliveryDays, t)}</p>
                        </div>
                      </div>

                      <div className="p-3 bg-white dark:bg-slate-900 border border-slate-101 dark:border-slate-850 rounded-lg text-xs italic text-slate-650 dark:text-slate-350">
                        "{getLocalizedCoverLetter(proposal, lang)}"
                      </div>

                      {/* Mini profile dropdown box */}
                      {isExpanded && (
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-xs animate-fade-in">
                          <h5 className="font-bold uppercase tracking-wider text-slate-500 text-[10px]">{t('نبذة المتخصص', 'Bidder Specialist Bio')}</h5>
                          <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                            {prof.description}
                          </p>
                          <div className="flex justify-between items-center bg-slate-100/50 dark:bg-slate-950/20 p-2 rounded-lg text-[10px] text-slate-550">
                            <span>{t('الأجر بالساعة:', 'Hourly rate:')} <strong className="text-slate-800 dark:text-white">{prof.hourlyRate}</strong></span>
                            <span>{t('المنطقة:', 'Region:')} <strong className="text-slate-800 dark:text-white">{prof.location}</strong></span>
                          </div>
                          <div>
                            <span className="font-bold text-slate-450 block mb-1 text-[10px] uppercase">{t('مهارات المتخصص', 'Specialist Skills')}</span>
                            <div className="flex flex-wrap gap-1.5">
                              {prof.skills.map(sk => (
                                <span key={sk} className="px-2 py-0.5 bg-slate-100 dark:bg-slate-805 text-[10px] text-slate-550 rounded font-bold">
                                  {sk}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-101 dark:border-slate-850 pt-3">
                        <button
                          onClick={() => onFreelancerSelect(proposal.freelancerId)}
                          className="px-3.5 py-1.5 text-xs text-slate-505 dark:text-slate-400 hover:text-[#22B8C4] font-bold"
                        >
                          {t('عرض الملف الكامل', 'View Full Profile')}
                        </button>

                        {project.status === 'open' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => acceptProposal(project.id, proposal.id)}
                              className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-lg text-xs"
                            >
                              {t('قبول العرض', 'Accept Bid')}
                            </button>
                            <button
                              onClick={() => rejectProposal(project.id, proposal.id)}
                              className="px-4 py-1.5 border border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-900/40 dark:text-rose-455 transition-colors font-bold rounded-lg text-xs"
                            >
                              {t('رفض العرض', 'Decline Bid')}
                            </button>
                          </div>
                        )}
                      </div>

                    </div>
                  );
                })}

                {project.proposals.length === 0 && (
                  <div className="py-12 text-center text-slate-505 text-sm">
                    {t('لم يُقدَّم أي عرض مطابق لهذا الطلب بعد.', 'No matching proposal offers submitted yet for this RFP.')}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Milestones tab: full controls */
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-101 dark:border-slate-850 gap-4">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Active Milestone tracker</h3>
                  <p className="text-xs text-slate-550 mt-1">Establish and complete core deliverables timeline.</p>
                </div>
                <div className="text-right flex items-center sm:block gap-4">
                  <div className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                    {progressPercent}%
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">DELIVERED</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 dark:bg-slate-850 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2.5 rounded-full transition-all duration-700" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs font-bold text-slate-500">{completedMilestones} of {totalMilestones} phases completed</span>
                
                {project.status === 'in_progress' && (
                  <button
                    onClick={() => setShowAddMilestone(!showAddMilestone)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-cyan-1 bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-400 rounded-full font-black text-xs hover:opacity-90 transition-opacity"
                  >
                    <Plus size={14} /> Add Milestone
                  </button>
                )}
              </div>

              {/* Add form */}
              {showAddMilestone && (
                <form onSubmit={handleCreateMilestone} className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-201 dark:border-slate-850 space-y-4 animate-fade-in text-xs">
                  <h4 className="font-bold text-slate-550 uppercase">Define New Contract Phase</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] text-slate-450 font-bold uppercase mb-1">Phase Title / Milestone</label>
                      <input 
                        type="text" 
                        required 
                        value={milestoneTitle}
                        onChange={e => setMilestoneTitle(e.target.value)}
                        placeholder="e.g. Prototype mockup"
                        className="w-full bg-white dark:bg-slate-900 border border-slate-201 px-3 py-2 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-450 font-bold uppercase mb-1">Target date</label>
                      <input 
                        type="date" 
                        required 
                        value={milestoneDate}
                        onChange={e => setMilestoneDate(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 border border-slate-201 px-3 py-2 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 font-bold">
                    <button type="button" onClick={() => setShowAddMilestone(false)} className="px-3.5 py-1.5 border rounded-lg text-slate-500">
                      Cancel
                    </button>
                    <button type="submit" className="px-4 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg">
                      Save Milestone
                    </button>
                  </div>
                </form>
              )}

              {/* Phases List */}
              <div className="space-y-4">
                {project.milestones.map((milestone, index) => {
                  const statusInfo = getStatusPillInfo(milestone.status);
                  return (
                    <div key={milestone.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50 dark:bg-slate-955 p-4 rounded-xl border border-slate-201 dark:border-slate-850 gap-4 text-xs animate-fade-in">
                      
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
                          <h4 className={`font-bold ${milestone.status === 'completed' ? 'text-slate-405 line-through' : 'text-slate-900 dark:text-white'}`}>
                            {milestone.title}
                          </h4>
                          <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                            <Calendar size={11} /> Target: {new Date(milestone.dueDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 ${statusInfo.color}`}>
                          {statusInfo.icon} {milestone.status.toUpperCase()}
                        </span>

                        {/* Interactive Stage Movers */}
                        {project.status === 'in_progress' && milestone.status !== 'completed' && (
                          <button
                            onClick={() => advanceMilestone(project.id, milestone.id)}
                            className="px-3.5 py-1 bg-cyan-600 hover:bg-cyan-705 text-white rounded font-bold"
                          >
                            {milestone.status === 'pending' ? 'Start' : 'Complete'}
                          </button>
                        )}
                      </div>

                    </div>
                  );
                })}

                {totalMilestones === 0 && (
                  <div className="text-center py-8 text-slate-500 italic">
                    No deliverables established yet. Add phases to schedule deliverables tracker.
                  </div>
                )}
              </div>

              {/* Complete and review project button */}
              {project.status === 'in_progress' && (
                <div className="pt-6 border-t border-slate-101 flex flex-col items-center">
                  <button
                    onClick={() => {
                      setReviewComment('');
                      setReviewRating(5);
                      setShowReviewModal(true);
                    }}
                    disabled={totalMilestones > 0 && completedMilestones < totalMilestones}
                    className="w-full sm:w-auto px-8 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 disabled:from-slate-300 disabled:to-slate-400 disabled:cursor-not-allowed text-white font-extrabold rounded-full transition-all text-sm hover:shadow"
                  >
                    Mark Contract Complete & Leave Feedback
                  </button>
                  {totalMilestones > 0 && completedMilestones < totalMilestones && (
                    <p className="text-[10px] text-amber-500 font-bold mt-1.5">
                      ⚠️ Complete all {totalMilestones} contract milestone phases first
                    </p>
                  )}
                </div>
              )}

            </div>
          )}

        </div>
      </div>

      {/* Review Modal popup */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in text-xs font-bold">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            
            <div className="p-5 border-b border-slate-205 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/20">
              <h3 className="text-sm font-extrabold text-slate-90d dark:text-white uppercase tracking-wider">Complete Contract & Review</h3>
              <button onClick={() => setShowReviewModal(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCompanySubmitReview} className="p-5 space-y-4">
              <p className="text-xs text-slate-500 italic font-medium">Verify completion and write feedback to rate the freelancer's performance:</p>
              
              <div className="flex items-center gap-2">
                <span className="text-slate-500 uppercase text-[10px]">Specialist Score:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setReviewRating(star)}
                    className="text-amber-550 text-amber-500"
                  >
                    <Star size={18} fill={reviewRating >= star ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Feedback Statement</label>
                <textarea
                  required
                  rows={4}
                  value={reviewComment}
                  onChange={e => setReviewComment(e.target.value)}
                  placeholder="e.g. Ahmed Codes did an amazing job, delivered ahead of schedule and addressed all specifications flawlessly."
                  className="w-full bg-slate-55 dark:bg-slate-950 p-3 rounded-lg border focus:ring-1 outline-none text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => setShowReviewModal(false)} className="px-4 py-2 text-slate-500 border rounded-lg">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg">
                  Submit Completion
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default CompanyProjectMarketPanel;
