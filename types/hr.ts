export interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  requiredSkills: string[];
  status: 'open' | 'closed' | 'draft';
  postedDate: string;
}

export interface Candidate {
  id: string;
  name: string;
  headline: string;
  photoUrl?: string;
  jobPostingId: string;
  stage: 'applied' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
  appliedDate: string;
  skills: string[];
  matchScore: number; // calculated from skill overlap with job posting
  notes?: string;
}

export interface Employee {
  id: string;
  name: string;
  title: string;
  department: string;
  status: 'active' | 'on_leave' | 'inactive';
  startDate: string;
  employmentType: string;
  manager?: string;
  leaveBalance: { used: number; total: number };
  photoUrl?: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: 'annual' | 'sick' | 'unpaid';
  startDate: string;
  endDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'denied';
}

export interface ReviewCycle {
  id: string;
  name: string;
  status: 'draft' | 'in_progress' | 'completed';
  startDate: string;
  endDate: string;
  reviews: PerformanceReview[];
}

export interface PerformanceReview {
  id: string;
  employeeId: string;
  goalsMet: string;
  strengths: string;
  improvements: string;
  rating: number; // 1-5
  status: 'draft' | 'submitted';
}
