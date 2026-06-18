import { create } from 'zustand';
import { Project, Proposal, Milestone, Review, initialMockProjects } from '../lib/mock-data/freelanceMarket';

export type FreelanceRole = 'company' | 'freelancer';

interface FreelanceStore {
  role: FreelanceRole;
  projects: Project[];
  setRole: (role: FreelanceRole) => void;
  submitProposal: (projectId: string, proposal: Omit<Proposal, 'id' | 'status'>) => void;
  acceptProposal: (projectId: string, proposalId: string) => void;
  rejectProposal: (projectId: string, proposalId: string) => void;
  postProject: (project: Omit<Project, 'id' | 'status' | 'proposals' | 'milestones' | 'reviews'>) => void;
  addMilestone: (projectId: string, title: string, dueDate: string) => void;
  advanceMilestone: (projectId: string, milestoneId: string) => void;
  submitReview: (projectId: string, review: Omit<Review, 'id' | 'projectId'>) => void;
}

export const useFreelanceStore = create<FreelanceStore>((set) => ({
  role: 'freelancer', // default role for preview purposes
  projects: initialMockProjects,
  
  setRole: (role) => set({ role }),
  
  submitProposal: (projectId, proposalData) => set((state) => {
    const updatedProjects = state.projects.map(p => {
      if (p.id === projectId) {
        const newProposal: Proposal = {
          ...proposalData,
          id: `prop-${Math.random().toString(36).substr(2, 9)}`,
          status: 'pending'
        };
        return {
          ...p,
          proposals: [...p.proposals, newProposal]
        };
      }
      return p;
    });
    return { projects: updatedProjects };
  }),
  
  acceptProposal: (projectId, proposalId) => set((state) => {
    const updatedProjects = state.projects.map(p => {
      if (p.id === projectId) {
        let acceptedFreelancerId: string | undefined;
        
        const updatedProposals = p.proposals.map(prop => {
          if (prop.id === proposalId) {
            acceptedFreelancerId = prop.freelancerId;
            return { ...prop, status: 'accepted' as const };
          }
          return { ...prop, status: 'declined' as const }; // auto-decline all others
        });
        
        return {
          ...p,
          status: 'in_progress' as const,
          selectedFreelancerId: acceptedFreelancerId,
          proposals: updatedProposals,
          milestones: [ // generate default kickoff milestones
            { id: `m-${Math.random().toString(36).substr(2, 5)}`, title: 'Project Kickoff & Alignment', dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], status: 'pending' as const },
            { id: `m-${Math.random().toString(36).substr(2, 5)}`, title: 'Main Deliverables Draft', dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], status: 'pending' as const },
            { id: `m-${Math.random().toString(36).substr(2, 5)}`, title: 'Final Revision & Signoff', dueDate: p.deadline, status: 'pending' as const }
          ]
        };
      }
      return p;
    });
    return { projects: updatedProjects };
  }),
  
  rejectProposal: (projectId, proposalId) => set((state) => {
    const updatedProjects = state.projects.map(p => {
      if (p.id === projectId) {
        return {
          ...p,
          proposals: p.proposals.map(prop => 
            prop.id === proposalId ? { ...prop, status: 'declined' as const } : prop
          )
        };
      }
      return p;
    });
    return { projects: updatedProjects };
  }),
  
  postProject: (projectData) => set((state) => {
    const newProject: Project = {
      ...projectData,
      id: `proj-${Math.random().toString(36).substr(2, 9)}`,
      status: 'open',
      proposals: [],
      milestones: [],
      reviews: []
    };
    return { projects: [newProject, ...state.projects] };
  }),

  addMilestone: (projectId, title, dueDate) => set((state) => {
    const updatedProjects = state.projects.map(p => {
      if (p.id === projectId) {
        const newMilestone: Milestone = {
          id: `m-${Math.random().toString(36).substr(2, 5)}`,
          title,
          dueDate,
          status: 'pending'
        };
        return {
          ...p,
          milestones: [...p.milestones, newMilestone]
        };
      }
      return p;
    });
    return { projects: updatedProjects };
  }),
  
  advanceMilestone: (projectId, milestoneId) => set((state) => {
    const updatedProjects = state.projects.map(p => {
      if (p.id === projectId) {
        const updatedMilestones = p.milestones.map(m => {
          if (m.id === milestoneId) {
            const nextStatus = m.status === 'pending' ? 'in_progress' : m.status === 'in_progress' ? 'completed' : 'completed';
            return { ...m, status: nextStatus as Milestone['status'] };
          }
          return m;
        });
        
        return {
          ...p,
          milestones: updatedMilestones
        };
      }
      return p;
    });
    return { projects: updatedProjects };
  }),

  submitReview: (projectId, reviewData) => set((state) => {
    const updatedProjects = state.projects.map(p => {
      if (p.id === projectId) {
        const newReview: Review = {
          ...reviewData,
          id: `rev-${Math.random().toString(36).substr(2, 9)}`,
          projectId
        };
        const currentReviews = p.reviews || [];
        const nextStatus = reviewData.fromRole === 'company' ? 'completed' : p.status;
        return {
          ...p,
          reviews: [...currentReviews, newReview],
          status: nextStatus as Project['status']
        };
      }
      return p;
    });
    return { projects: updatedProjects };
  })
}));
