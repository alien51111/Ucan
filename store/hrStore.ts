import { create } from 'zustand';
import { JobPosting, Candidate, Employee, LeaveRequest, ReviewCycle, PerformanceReview } from '../types/hr';
import {
  jobPostings as initialJobs,
  candidates as initialCandidates,
  employees as initialEmployees,
  leaveRequests as initialLeaves,
  reviewCycles as initialCycles
} from '../lib/mock-data/companyWorkforce';

interface HRState {
  jobPostings: JobPosting[];
  candidates: Candidate[];
  employees: Employee[];
  leaveRequests: LeaveRequest[];
  reviewCycles: ReviewCycle[];
  preselectedJobIdForATS: string | null;
  activeHRTab: 'applicants' | 'employees' | 'attendance' | 'performance';

  // Actions
  setActiveHRTab: (tab: 'applicants' | 'employees' | 'attendance' | 'performance') => void;
  setPreselectedJobId: (id: string | null) => void;
  updateCandidateStage: (candidateId: string, stage: Candidate['stage']) => void;
  updateBulkStage: (candidateIds: string[], stage: Candidate['stage']) => void;
  saveCandidateNotes: (candidateId: string, notes: string) => void;
  addEmployee: (employee: Omit<Employee, 'id'>, candidateToRemoveId?: string) => void;
  approveLeaveRequest: (leaveId: string) => void;
  denyLeaveRequest: (leaveId: string) => void;
  savePerformanceReview: (cycleId: string, review: PerformanceReview) => void;
}

export const useHRStore = create<HRState>((set, get) => ({
  jobPostings: [...initialJobs],
  candidates: [...initialCandidates],
  employees: [...initialEmployees],
  leaveRequests: [...initialLeaves],
  reviewCycles: [...initialCycles],
  preselectedJobIdForATS: null,
  activeHRTab: 'applicants',

  setActiveHRTab: (tab) => set({ activeHRTab: tab }),
  setPreselectedJobId: (id) => set({ preselectedJobIdForATS: id }),

  updateCandidateStage: (candidateId, stage) => {
    set((state) => ({
      candidates: state.candidates.map((c) =>
        c.id === candidateId ? { ...c, stage } : c
      ),
    }));
  },

  updateBulkStage: (candidateIds, stage) => {
    set((state) => ({
      candidates: state.candidates.map((c) =>
        candidateIds.includes(c.id) ? { ...c, stage } : c
      ),
    }));
  },

  saveCandidateNotes: (candidateId, notes) => {
    set((state) => ({
      candidates: state.candidates.map((c) =>
        c.id === candidateId ? { ...c, notes } : c
      ),
    }));
  },

  addEmployee: (newEmp, candidateToRemoveId) => {
    const nextId = 'emp-' + Math.random().toString(36).substring(2, 9);
    const employeeWithId: Employee = {
      ...newEmp,
      id: nextId,
    };

    set((state) => {
      // If promoted from candidate, change candidate's stage to 'hired'
      const updatedCandidates = candidateToRemoveId
        ? state.candidates.map((c) =>
            c.id === candidateToRemoveId ? { ...c, stage: 'hired' as const } : c
          )
        : state.candidates;

      return {
        employees: [...state.employees, employeeWithId],
        candidates: updatedCandidates,
      };
    });
  },

  approveLeaveRequest: (leaveId) => {
    set((state) => {
      const targetRequest = state.leaveRequests.find((l) => l.id === leaveId);
      if (!targetRequest || targetRequest.status === 'approved') return {};

      // Compute subtraction of remaining leaves for employee
      const days = Math.max(
        1,
        Math.ceil(
          (new Date(targetRequest.endDate).getTime() -
            new Date(targetRequest.startDate).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      );

      const updatedEmployees = state.employees.map((emp) => {
        if (emp.id === targetRequest.employeeId) {
          return {
            ...emp,
            status: 'on_leave' as const, // Put them on leave immediately
            leaveBalance: {
              ...emp.leaveBalance,
              used: emp.leaveBalance.used + days,
            },
          };
        }
        return emp;
      });

      const updatedRequests = state.leaveRequests.map((req) =>
        req.id === leaveId ? { ...req, status: 'approved' as const } : req
      );

      return {
        employees: updatedEmployees,
        leaveRequests: updatedRequests,
      };
    });
  },

  denyLeaveRequest: (leaveId) => {
    set((state) => ({
      leaveRequests: state.leaveRequests.map((req) =>
        req.id === leaveId ? { ...req, status: 'denied' as const } : req
      ),
    }));
  },

  savePerformanceReview: (cycleId, review) => {
    set((state) => ({
      reviewCycles: state.reviewCycles.map((cycle) => {
        if (cycle.id !== cycleId) return cycle;

        const exists = cycle.reviews.some((r) => r.id === review.id || r.employeeId === review.employeeId);
        const updatedReviews = exists
          ? cycle.reviews.map((r) =>
              r.id === review.id || r.employeeId === review.employeeId ? review : r
            )
          : [...cycle.reviews, review];

        return {
          ...cycle,
          reviews: updatedReviews,
        };
      }),
    }));
  },
}));
