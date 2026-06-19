import React, { useState } from 'react';
import { Search, MapPin, Clock, DollarSign, ChevronRight, X, AlertCircle, Briefcase, Users, ArrowLeft, CheckCircle2, Circle, Calendar, Star, MessageSquare } from 'lucide-react';
import { useFreelanceStore } from '../../store/freelanceStore';
import { useTranslationStore } from '../../store/translationStore';
import { Project, Proposal, Milestone } from '../../lib/mock-data/freelanceMarket';
import { MOCK_FREELANCERS } from '../../lib/mock-data/freelancers';
import FreelancersListView from './FreelancersListView';
import { ViewState } from '../../types';
import {
  getLocalizedCoverLetter,
  getLocalizedFreelancerTitle,
  getProposalStatusLabel,
  formatCalendarDays,
} from '../../lib/freelanceLocalization';

interface FreelancerProjectMarketPanelProps {
  setView: (view: ViewState) => void;
  setSelectedCompanyId: (id: string | null) => void;
  onFreelancerSelect: (id: string) => void;
}

const FreelancerProjectMarketPanel: React.FC<FreelancerProjectMarketPanelProps> = ({ setView, setSelectedCompanyId, onFreelancerSelect }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const { projects, submitProposal, submitReview } = useFreelanceStore();
  const [activeTab, setActiveTab] = useState<'open_projects' | 'my_proposals' | 'freelancers'>('open_projects');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock Freelancer account details
  const MY_ID = 'f1'; // Sarah Al-Baghdadi
  const MY_NAME = 'Sarah Al-Baghdadi';
  const MY_TITLE = 'Senior Architectural Designer';
  const MY_RATING = 4.9;

  // Filter projects for open browse market
  const openProjects = projects.filter(p => p.status === 'open' || p.selectedFreelancerId === MY_ID);

  // Search filtered projects
  const filteredOpenProjects = openProjects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.requiredSkills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  const handleCompanyClick = (companyName: string) => {
    // Assuming companyId mapping
    const companyId = 'comp-001'; 
    setSelectedCompanyId(companyId);
    setView(ViewState.COMPANY_PAGE);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800';
      case 'in_progress': return 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800';
      case 'completed': return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-705';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const hasSubmittedProposal = (project: Project) => {
    return project.proposals.some(p => p.freelancerId === MY_ID);
  };

  const myProposals = projects.filter(p => hasSubmittedProposal(p));

  const getProposalBadge = (project: Project) => {
    const prop = project.proposals.find(pr => pr.freelancerId === MY_ID);
    if (!prop) return null;

    switch (prop.status) {
      case 'accepted':
        return (
          <span className="px-2.5 py-0.5 text-[10px] font-black rounded-md bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300">
            {t('عرضي: مقبول', 'My Proposal: ACCEPTED')}
          </span>
        );
      case 'declined':
      case 'rejected':
        return (
          <span className="px-2.5 py-0.5 text-[10px] font-black rounded-md bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">
            {t('عرضي: مرفوض', 'My Proposal: DECLINED')}
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 text-[10px] font-black rounded-md bg-blue-105 text-blue-800 dark:bg-blue-900/45 dark:text-blue-300">
            {t(`عرضي: قيد المراجعة ($${prop.bidAmount})`, `My Proposal: PENDING ($${prop.bidAmount})`)}
          </span>
        );
    }
  };

  // Main UI render logic
  if (activeProjectId) {
    return (
      <FreelancerProjectDetail 
        projectId={activeProjectId} 
        onBack={() => setActiveProjectId(null)} 
        myId={MY_ID}
        myName={MY_NAME}
        myTitle={MY_TITLE}
        myRating={MY_RATING}
        submitProposal={submitProposal}
        submitReview={submitReview}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Horizontal horizontal Sub-nav */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 pb-px">
        <div className="flex gap-6">
          <button
            id="tab-open-projects"
            onClick={() => { setActiveTab('open_projects'); }}
            className={`pb-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'open_projects'
                ? 'border-cyan-500 font-extrabold text-slate-900 dark:text-white'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {t('مشاريع مفتوحة', 'Open Projects')}
          </button>
          
          <button
            id="tab-my-proposals"
            onClick={() => { setActiveTab('my_proposals'); }}
            className={`pb-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'my_proposals'
                ? 'border-cyan-500 font-extrabold text-slate-900 dark:text-white'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {t('مقترحاتي', 'My Proposals')}
          </button>

          <button
            id="tab-freelancers"
            onClick={() => { setActiveTab('freelancers'); }}
            className={`pb-4 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'freelancers'
                ? 'border-cyan-500 font-extrabold text-slate-900 dark:text-white'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {t('المستقلون', 'Freelancers')}
          </button>
        </div>
      </div>

      {activeTab === 'freelancers' ? (
        <FreelancersListView role="freelancer" onFreelancerSelect={onFreelancerSelect} />
      ) : activeTab === 'my_proposals' ? (
        <div className="space-y-6 animate-fade-in">
          {/* Header Stats info */}
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm text-sm font-bold text-slate-700 dark:text-slate-300 w-fit">
            <span>{t('الطلبات المُقدمة:', 'Submitted applications:')}</span>
            <span className="bg-cyan-600 text-white px-2.5 py-0.5 rounded-full text-xs font-black shadow-sm">
              {myProposals.length}
            </span>
          </div>

          {/* Proposals List Card representation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {myProposals.map((project) => {
              const myBid = project.proposals.find(p => p.freelancerId === MY_ID);
              return (
                <div key={project.id} className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex gap-3 items-center">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                          {project.companyLogo}
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-905 dark:text-white line-clamp-1" title={project.title}>
                            {project.title}
                          </h3>
                          <p className="text-xs text-slate-500">{project.company}</p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(project.status)}`}>
                        {project.status === 'open' ? t('مفتوح', 'OPEN') : project.status === 'in_progress' ? t('قيد التنفيذ', 'IN PROGRESS') : t('مكتمل', 'COMPLETED')}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">
                      {project.description}
                    </p>

                    <div className="mb-4">
                      {getProposalBadge(project)}
                    </div>
                  </div>

                  <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
                    <div className="flex items-center justify-between text-xs text-slate-505 mb-4">
                      <div className="font-bold text-slate-700 dark:text-slate-300">
                        {t('عرضي:', 'My Bid:')} <span className="text-emerald-500">${myBid?.bidAmount}</span>
                      </div>
                      <div>
                        {t('الإطار الزمني:', 'Timeline:')} <span className="font-bold text-slate-705 dark:text-slate-300">{myBid?.deliveryDays} {t('يوم', 'Days')}</span>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      {project.status === 'in_progress' || project.status === 'completed' ? (
                        <button 
                          onClick={() => setActiveProjectId(project.id)}
                          className="flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors"
                        >
                          {t('عرض التتبع', 'View Tracker')} <ChevronRight size={14} />
                        </button>
                      ) : (
                        <button 
                          onClick={() => setActiveProjectId(project.id)}
                          className="flex items-center gap-1 text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 transition-colors"
                        >
                          {t('عرض العرض', 'View Bid')} <ChevronRight size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {myProposals.length === 0 && (
              <div className="col-span-full py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 flex flex-col items-center justify-center">
                <AlertCircle className="text-slate-400 mb-2" size={32} />
                <p className="text-slate-500 font-medium font-bold">
                  {t('لم تقدّم أي عروض بعد.', "You haven't submitted any proposals yet.")}
                </p>
                <p className="text-slate-400 text-xs mt-1">
                  {t('تصفّح المشاريع المفتوحة في تبويب "مشاريع مفتوحة" للتقديم.', 'Browse open projects on the "Open Projects" tab to apply.')}
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Filters & Search */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm text-sm font-bold text-slate-700 dark:text-slate-300">
              <span>{t('عقود السوق المفتوحة:', 'Open market contracts:')}</span>
              <span className="bg-cyan-600 text-white px-2.5 py-0.5 rounded-full text-xs font-black shadow-sm">
                {filteredOpenProjects.length}
              </span>
            </div>
            
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text"
                placeholder={t('ابحث عن عقود أو مهارات...', 'Search contracts or skills...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-sm"
              />
            </div>
          </div>

          {/* Open contracts List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredOpenProjects.map((project) => (
              <div key={project.id} className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-colors flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-3 items-center">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                        {project.companyLogo}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white line-clamp-1" title={project.title}>
                          {project.title}
                        </h3>
                        <p className="text-xs text-slate-505 hover:underline cursor-pointer" onClick={(e) => { e.stopPropagation(); handleCompanyClick(project.company); }}>{project.company}</p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(project.status)}`}>
                      {project.status.toUpperCase()}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.requiredSkills.slice(0, 3).map(skill => (
                      <span key={skill} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-605 dark:text-slate-300 rounded text-xs leading-none">
                        {skill}
                      </span>
                    ))}
                    {project.requiredSkills.length > 3 && (
                      <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-505 dark:text-slate-305 rounded text-xs leading-none">
                        +{project.requiredSkills.length - 3}
                      </span>
                    )}
                  </div>

                  {hasSubmittedProposal(project) && (
                    <div className="mb-4">
                      {getProposalBadge(project)}
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
                  <div className="flex items-center justify-between text-sm text-slate-500 mb-4 font-bold">
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <DollarSign size={16} className="text-emerald-500" />
                      ${project.budget.toLocaleString()} 
                    </div>
                    <div className="flex items-center gap-1.5 font-medium text-xs">
                      <Clock size={16} />
                      {new Date(project.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 bg-slate-105 dark:bg-slate-850 px-2.5 py-1 rounded-full">
                      {project.proposals.length} {t('عرض', 'Proposals')}
                    </span>
                    
                    {project.status === 'open' ? (
                      <button 
                        onClick={() => setActiveProjectId(project.id)}
                        className="flex items-center gap-1 text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 transition-colors"
                      >
                        {hasSubmittedProposal(project) ? t('عرض العرض', 'View Bid') : t('عرض وتقديم', 'View & Apply')} <ChevronRight size={16} />
                      </button>
                    ) : (
                      <button 
                        onClick={() => setActiveProjectId(project.id)}
                        className="flex items-center gap-1 text-sm font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors"
                      >
                        {t('عرض التتبع', 'View Tracker')} <ChevronRight size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {filteredOpenProjects.length === 0 && (
              <div className="col-span-full py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 flex flex-col items-center justify-center">
                <AlertCircle className="text-slate-400 mb-2" size={32} />
                <p className="text-slate-500 font-medium font-bold">{t('لا توجد مشاريع مفتوحة.', 'No open market projects found.')}</p>
                <p className="text-slate-400 text-xs mt-1">{t('جرّب معايير بحث أخرى.', 'Try searching for other criteria.')}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Subcomponent: FreelancerProjectDetail
interface DetailProps {
  projectId: string;
  onBack: () => void;
  myId: string;
  myName: string;
  myTitle: string;
  myRating: number;
  submitProposal: any;
  submitReview: any;
}

const FreelancerProjectDetail: React.FC<DetailProps> = ({ 
  projectId, 
  onBack, 
  myId, 
  myName, 
  myTitle, 
  myRating,
  submitProposal,
  submitReview
}) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);
  const { projects } = useFreelanceStore();
  const project = projects.find(p => p.id === projectId);

  const [bidAmount, setBidAmount] = useState<number>(0);
  const [deliveryDays, setDeliveryDays] = useState<number>(14);
  const [coverLetter, setCoverLetter] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Review state
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState('');

  // Set default bid state
  React.useEffect(() => {
    if (project) {
      setBidAmount(project.budget);
    }
  }, [project]);

  if (!project) {
    return (
      <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
        <p className="text-slate-500 font-bold">{t('المشروع غير موجود.', 'Contract project not found.')}</p>
        <button onClick={onBack} className="mt-4 px-4 py-2 bg-cyan-600 text-white rounded-full">{t('العودة للقائمة', 'Back to list')}</button>
      </div>
    );
  }

  const hasApplied = project.proposals.some(p => p.freelancerId === myId);
  const myProposal = project.proposals.find(p => p.freelancerId === myId);
  const isAccepted = project.status !== 'open' && project.selectedFreelancerId === myId;

  // Milestone calculations
  const totalMilestones = project.milestones.length;
  const completedMilestones = project.milestones.filter(m => m.status === 'completed').length;
  const progressPercent = totalMilestones === 0 ? 0 : Math.round((completedMilestones / totalMilestones) * 100);

  const getStatusPillInfo = (status: string) => {
    switch(status) {
      case 'completed': 
        return { color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900', icon: <CheckCircle2 size={13} /> };
      case 'in_progress': 
        return { color: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400 border border-amber-200 dark:border-amber-900', icon: <Clock size={13} /> };
      default: 
        return { color: 'bg-slate-100 text-slate-505 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700', icon: <Circle size={13} /> };
    }
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    submitProposal(project.id, {
      freelancerId: myId,
      freelancerName: myName,
      freelancerTitle: myTitle,
      freelancerRating: myRating,
      coverLetter,
      bidAmount,
      deliveryDays
    });
    setSubmitSuccess(true);
    setTimeout(() => {
      onBack();
    }, 1500);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    submitReview(project.id, {
      fromRole: 'freelancer',
      rating: reviewRating,
      comment: reviewComment
    });
    setReviewComment('');
  };

  const alreadyReviewed = project.reviews?.some(r => r.fromRole === 'freelancer');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back Header navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-755 text-slate-700 dark:text-slate-300 rounded-full transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {project.title}
              </h2>
              <span className={`px-2.5 py-0.5 text-xs font-black rounded-full border ${
                project.status === 'completed' 
                  ? 'bg-slate-150 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700' 
                  : project.status === 'in_progress'
                  ? 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-400'
                  : 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-400'
              }`}>
                {project.status.toUpperCase()}
              </span>
            </div>
            <p className="text-slate-505 text-sm mt-0.5">{project.company}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Card: Details overview */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-b border-slate-100 dark:border-slate-850 pb-2">RFP Details</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-150 dark:border-slate-850 text-sm bg-slate-55/40 dark:bg-slate-950/20 p-2.5 rounded-lg">
                <span className="flex items-center gap-2 text-slate-500 font-medium">
                  <DollarSign size={17} className="text-emerald-500" /> Budget Allocation
                </span>
                <span className="font-bold text-slate-900 dark:text-white">${project.budget.toLocaleString()}</span>
              </div>

              <div className="flex items-center justify-between pb-3 border-b border-slate-150 dark:border-slate-850 text-sm bg-slate-55/40 dark:bg-slate-950/20 p-2.5 rounded-lg">
                <span className="flex items-center gap-2 text-slate-500 font-medium">
                  <Calendar size={17} className="text-blue-500" /> Deadline Date
                </span>
                <span className="font-bold text-slate-900 dark:text-white">{new Date(project.deadline).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">Required Competencies</h4>
              <div className="flex flex-wrap gap-2">
                {project.requiredSkills.map(skill => (
                  <span key={skill} className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews list if completed */}
          {project.reviews && project.reviews.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-101 pb-2">Contract Reviews</h3>
              {project.reviews.map(rev => (
                <div key={rev.id} className="bg-slate-50 dark:bg-slate-955 p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-cyan-600 uppercase">
                      {rev.fromRole === 'company' ? "Client Feedback" : "Your Feedback"}
                    </span>
                    <span className="flex items-center font-bold text-amber-500">
                      <Star size={11} fill="currentColor" /> {rev.rating}/5
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 italic">"{rev.comment}"</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right side: Interactive Area */}
        <div className="lg:col-span-2">
          
          {isAccepted ? (
            /* Accepted: Read-Only Tracker! */
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800 gap-4">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">Milestone Tracking (Read-Only)</h3>
                  <p className="text-xs text-slate-500 mt-1">The company manages completion and releases deliverable phases.</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                    {progressPercent}%
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">DELIVERED STATUS</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 dark:bg-slate-850 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2.5 rounded-full transition-all duration-700" 
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="text-sm font-bold text-slate-600 dark:text-slate-400 pb-2">
                {completedMilestones} of {totalMilestones} phases signed off
              </div>

              {/* Milestones list (only status pills, no stage mover button!) */}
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
                          <h4 className={`font-bold text-sm ${milestone.status === 'completed' ? 'text-slate-40; line-through' : 'text-slate-900'}`}>
                            {milestone.title}
                          </h4>
                          <span className="text-[11px] text-slate-500 inline-flex items-center gap-1 mt-0.5">
                            <Calendar size={11} /> Target: {new Date(milestone.dueDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 ${statusInfo.color}`}>
                          {statusInfo.icon} {milestone.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {totalMilestones === 0 && (
                  <div className="text-center py-8 text-slate-500 text-sm italic">
                    No milestones defined yet by the client company.
                  </div>
                )}
              </div>

              {/* On completion leave feedback prompt */}
              {project.status === 'completed' && !alreadyReviewed && (
                <div className="pt-6 border-t border-slate-200 dark:border-slate-800 bg-cyan-55 dark:bg-cyan-950/20 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare size={18} className="text-cyan-500" />
                    <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">Leave a review for {project.company}</h4>
                  </div>
                  <p className="text-xs text-slate-500 mb-4">You have successfully completed this contract. Share your collaboration experience!</p>
                  <form onSubmit={handleReviewSubmit} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500 font-bold uppercase">Collaboratore rating:</span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setReviewRating(star)}
                          className="text-amber-500"
                        >
                          <Star size={18} fill={reviewRating >= star ? 'currentColor' : 'none'} />
                        </button>
                      ))}
                    </div>
                    <div>
                      <textarea
                        required
                        rows={3}
                        value={reviewComment}
                        onChange={e => setReviewComment(e.target.value)}
                        placeholder="Describe your collaboration (e.g. Excellent guidance, precise specifications, timely payments...)"
                        className="w-full bg-slate-50 dark:bg-slate-905 border border-slate-200 dark:border-slate-800 rounded-lg p-3 text-xs outline-none focus:ring-2 focus:ring-cyan-555"
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="px-5 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl text-xs hover:shadow-md"
                    >
                      Submit Review
                    </button>
                  </form>
                </div>
              )}
            </div>
          ) : hasApplied ? (
            /* Applied: Pitch Details view */
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{t('عرضك المُقدَّم', 'Your Submitted Pitch')}</h3>
              <p className="text-sm text-slate-500">{t('عرضك مقفل. يمكنك مراجعة التفاصيل أدناه:', 'Your proposal is locked. View the details below:')}</p>
              
              <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
                <div>
                  <label className="text-xs text-slate-400 uppercase font-bold block mb-1">{t('مبلغ عرضك', 'Your Proposed Budget Bid')}</label>
                  <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">${myProposal?.bidAmount.toLocaleString()}</div>
                </div>

                <div>
                  <label className="text-xs text-slate-400 uppercase font-bold block mb-1">{t('الجدول الزمني المقدّر', 'Estimated Schedule Timeline')}</label>
                  <div className="font-bold text-slate-800 dark:text-slate-200">
                    {myProposal ? formatCalendarDays(myProposal.deliveryDays, t) : ''}
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-400 uppercase font-bold block mb-1">{t('رسالة العرض', 'Cover Pitch Statement')}</label>
                  <p className="text-xs text-slate-600 dark:text-slate-300 italic p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800">
                    "{myProposal ? getLocalizedCoverLetter(myProposal, lang) : ''}"
                  </p>
                </div>

                <div className="pt-2">
                  <span className="px-3 py-1.5 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 rounded font-bold uppercase text-xs">
                    {t('حالة العرض:', 'PROPOSAL STATUS:')} {myProposal ? getProposalStatusLabel(myProposal.status, t) : ''}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Not Applied: Action Form */
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{t('تقديم عرض للمشروع', 'Submit Proposal Application')}</h3>
              <p className="text-xs text-slate-500 mb-6">{t('أدخل عرضك والجدول الزمني ورسالة التقديم لإكمال الطلب.', 'Enter your proposed bid schedule and pitch to secure the contract.')}</p>

              {submitSuccess ? (
                <div className="min-h-[220px] flex flex-col items-center justify-center text-center animate-fade-in">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">{t('تم إرسال العرض!', 'Proposal Appended!')}</h4>
                  <p className="text-sm text-slate-500">{t('تم تسجيل عرضك بنجاح.', 'Your proposal was successfully registered.')}</p>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{t('مبلغ العرض ($)', 'Proposed Tender Bid ($)')}</label>
                      <input 
                        type="number" 
                        required
                        min="50"
                        value={bidAmount || ''}
                        onChange={e => setBidAmount(Number(e.target.value))}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 rounded-lg text-xs outline-none focus:ring-2 focus:ring-cyan-500"
                        placeholder={t('مثال: 3000', 'e.g. 3000')}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{t('المدة (أيام)', 'Timeline Schedule (Days)')}</label>
                      <input 
                        type="number" 
                        required
                        min="1"
                        value={deliveryDays || ''}
                        onChange={e => setDeliveryDays(Number(e.target.value))}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 px-4 py-2.5 rounded-lg text-xs outline-none focus:ring-2 focus:ring-cyan-505"
                        placeholder={t('مثال: 15', 'e.g. 15')}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">{t('رسالة العرض / التقديم', 'Cover Pitch Letter / Statement')}</label>
                    <textarea 
                      required
                      rows={5}
                      value={coverLetter}
                      onChange={e => setCoverLetter(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-lg text-xs outline-none focus:ring-2 focus:ring-cyan-500"
                      placeholder={t('اشرح لماذا أنت أفضل متخصص لهذا العقد...', 'Explain why you are the best specialist for this contract...')}
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-extrabold rounded-xl text-xs hover:shadow-lg transition-all transform active:scale-98"
                  >
                    {t('إرسال العرض', 'Submit Proposal Bid')}
                  </button>
                </form>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default FreelancerProjectMarketPanel;
