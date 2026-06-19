import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  companyId: string;
  appliedAt: string;
  status: 'pending' | 'reviewed' | 'interview' | 'rejected' | 'hired';
  coverNote: string | null;
  availability: string;
  expectedSalary: { min: number; max: number; currency: 'USD' | 'IQD' } | null;
  profileSnapshot: {
    candidateId: string;
    fullName: string;
    score: number;
  };
}

interface ApplicationsState {
  applications: Application[];
  submitApplication: (data: Omit<Application, 'id'>) => void;
  hasApplied: (jobId: string) => boolean;
  getApplications: () => Application[];
}

export const useApplicationsStore = create<ApplicationsState>()(
  persist(
    (set, get) => ({
      applications: [],

      submitApplication: (data) => {
        const application: Application = {
          ...data,
          id: `app_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        };
        set((state) => ({
          applications: [application, ...state.applications],
        }));
      },

      hasApplied: (jobId) => {
        return get().applications.some((a) => a.jobId === jobId);
      },

      getApplications: () => get().applications,
    }),
    { name: 'ucan-applications' }
  )
);
