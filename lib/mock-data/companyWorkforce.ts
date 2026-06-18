import { JobPosting, Candidate, Employee, LeaveRequest, ReviewCycle } from '../../types/hr';

// Static/initial lists stored. In a real system these might be in database, here we export arrays.
// These arrays will also have pre-seeded data so everything works seamlessly.

export const jobPostings: JobPosting[] = [
  {
    id: '1',
    title: 'Senior Catering Manager',
    department: 'Catering B2B',
    location: 'Baghdad, IQ',
    employmentType: 'Full-time',
    requiredSkills: ['Operations Management', 'Event Planning', 'Food Safety', 'Staff Scheduling', 'Budgeting'],
    status: 'open',
    postedDate: '2026-06-16'
  },
  {
    id: '2',
    title: 'Legal Assistant',
    department: 'Legal Affairs',
    location: 'Baghdad, IQ',
    employmentType: 'Full-time',
    requiredSkills: ['Contract Review', 'Civil Law', 'Bilingual Drafting', 'Client Management'],
    status: 'open',
    postedDate: '2026-06-17'
  },
  {
    id: '3',
    title: 'Head Chef',
    department: 'Culinary B2B',
    location: 'Erbil, IQ',
    employmentType: 'Contract',
    requiredSkills: ['Culinary Arts', 'Kitchen Leadership', 'Menu Design', 'Arabic Cuisine', 'High-volume'],
    status: 'open',
    postedDate: '2026-06-18'
  },
  {
    id: '4',
    title: 'Logistics Coordinator',
    department: 'Supply Chain & Logistics',
    location: 'Basra, IQ',
    employmentType: 'Full-time',
    requiredSkills: ['Fleet Management', 'Route Optimization', 'Supply Chain', 'Warehouse Operations'],
    status: 'open',
    postedDate: '2026-06-15'
  },
  {
    id: '5',
    title: 'Senior Civil Engineer',
    department: 'Engineering & Construction',
    location: 'Baghdad, IQ',
    employmentType: 'Full-time',
    requiredSkills: ['Civil Engineering', 'Project Management', 'Structural Design', 'Site Inspection', 'AutoCAD'],
    status: 'open',
    postedDate: '2026-06-12'
  }
];

export const candidates: Candidate[] = [
  {
    id: 'cand-001',
    name: 'Sarah Al-Jamil',
    headline: 'Senior Civil Engineer',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    jobPostingId: '5',
    stage: 'offer',
    appliedDate: '2026-06-16',
    skills: ['Civil Engineering', 'Project Management', 'Structural Design', 'Site Inspection', 'AutoCAD', 'Structural Engineering', 'Arabic Fluency'],
    matchScore: 95, // calculated based on required skills overlap
    notes: 'Outstanding technical presentation. Aligns perfectly with Baghdad bypass project schedule.'
  },
  {
    id: 'cand-002',
    name: 'Ahmed Hassan',
    headline: 'Logistics Operations Lead',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    jobPostingId: '4',
    stage: 'interview',
    appliedDate: '2026-06-13',
    skills: ['Fleet Management', 'Route Optimization', 'Supply Chain', 'Vendor Relations'],
    matchScore: 75,
    notes: 'Needs final background check on Basra port compliance protocols.'
  },
  {
    id: 'cand-003',
    name: 'Layla Mahmoud',
    headline: 'Contract Analyst & Legal Planner',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    jobPostingId: '2',
    stage: 'screening',
    appliedDate: '2026-06-11',
    skills: ['Contract Review', 'Civil Law', 'Bilingual Drafting', 'Legal Research'],
    matchScore: 85,
    notes: 'Excellent dual-lingual Arabic-English legal document translation credentials.'
  },
  {
    id: 'cand-004',
    name: 'Omar Farouk',
    headline: 'Catering Operations Lead',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    jobPostingId: '1',
    stage: 'applied',
    appliedDate: '2026-06-17',
    skills: ['Operations Management', 'Event Planning', 'Food Safety', 'Staff Management'],
    matchScore: 80,
    notes: 'First stage review complete. Good background with local hotels.'
  },
  {
    id: 'cand-005',
    name: 'Mustafa Al-Saeed',
    headline: 'Logistics Supervisor',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    jobPostingId: '4',
    stage: 'applied',
    appliedDate: '2026-06-15',
    skills: ['Fleet Management', 'Warehouse Operations', 'Inventory Tracking'],
    matchScore: 50,
    notes: 'A bit light on the route optimization software experience.'
  }
];

export const employees: Employee[] = [
  {
    id: 'emp-001',
    name: 'Ali Karim',
    title: 'Senior Contract Negotiator',
    department: 'Sales & Pipeline',
    status: 'active',
    startDate: '2024-03-15',
    employmentType: 'Full-time',
    manager: 'Sarah Al-Jamil',
    leaveBalance: { used: 4, total: 21 },
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'emp-002',
    name: 'Noor Salim',
    title: 'Sales Execution Lead',
    department: 'Sales & Pipeline',
    status: 'active',
    startDate: '2025-01-10',
    employmentType: 'Full-time',
    manager: 'Sarah Al-Jamil',
    leaveBalance: { used: 2, total: 21 },
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'emp-003',
    name: 'Zaid Salman',
    title: 'Culinary Operations Lead',
    department: 'Culinary B2B',
    status: 'active',
    startDate: '2024-08-01',
    employmentType: 'Full-time',
    manager: 'Ahmed Hassan',
    leaveBalance: { used: 12, total: 21 },
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'emp-004',
    name: 'Mona Al-Azzawi',
    title: 'Head of Recruiting',
    department: 'People Operations',
    status: 'active',
    startDate: '2023-05-20',
    employmentType: 'Full-time',
    leaveBalance: { used: 8, total: 21 },
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 'emp-005',
    name: 'Hassan Al-Sadr',
    title: 'Procurement Specialist',
    department: 'Supply Chain & Logistics',
    status: 'on_leave',
    startDate: '2024-11-15',
    employmentType: 'Full-time',
    manager: 'Ali Karim',
    leaveBalance: { used: 15, total: 21 },
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200'
  }
];

export const leaveRequests: LeaveRequest[] = [
  {
    id: 'leave-001',
    employeeId: 'emp-005',
    type: 'annual',
    startDate: '2026-06-15',
    endDate: '2026-06-22',
    reason: 'Family visiting from Basra and medical follow-up.',
    status: 'pending'
  },
  {
    id: 'leave-002',
    employeeId: 'emp-003',
    type: 'sick',
    startDate: '2026-06-10',
    endDate: '2026-06-12',
    reason: 'Flu symptoms, resting at home.',
    status: 'approved'
  },
  {
    id: 'leave-003',
    employeeId: 'emp-001',
    type: 'annual',
    startDate: '2026-07-01',
    endDate: '2026-07-05',
    reason: 'Summer break with family near Erbil.',
    status: 'pending'
  }
];

export const reviewCycles: ReviewCycle[] = [
  {
    id: 'cycle-001',
    name: 'Q2 2026 Evaluation',
    status: 'in_progress',
    startDate: '2026-06-01',
    endDate: '2026-06-30',
    reviews: [
      {
        id: 'rev-001',
        employeeId: 'emp-001',
        goalsMet: 'Ali closed 4 high-value deals with Baghdad regional catering distributors exceeding sales goals by 15%.',
        strengths: 'Outstanding bilingual contract articulation and negotiating presence in Baghdad districts.',
        improvements: 'Ensure timely syncs inside CRM tracker so other B2B teams stay updated.',
        rating: 5,
        status: 'submitted'
      },
      {
        id: 'rev-002',
        employeeId: 'emp-002',
        goalsMet: 'Noor reached 90% of active lead targets and coordinated 2 logistics pitches.',
        strengths: 'Great presentation focus, highly active with Erbil prospects.',
        improvements: 'Work on pipeline pricing autonomy models.',
        rating: 4,
        status: 'submitted'
      },
      {
        id: 'rev-003',
        employeeId: 'emp-003',
        goalsMet: 'Manage high-volume food quality during peak catering events in Q2.',
        strengths: 'Incredible taste profiling and high speed under kitchen stress.',
        improvements: 'Standardize the portions tracking log to reduce waste percentages.',
        rating: 3,
        status: 'draft'
      }
    ]
  },
  {
    id: 'cycle-002',
    name: 'Annual Review 2025',
    status: 'completed',
    startDate: '2025-11-01',
    endDate: '2025-12-15',
    reviews: [
      {
        id: 'rev-201',
        employeeId: 'emp-001',
        goalsMet: 'Fully met 2025 team sales thresholds.',
        strengths: 'Extremely loyal, strong team player.',
        improvements: 'None noted.',
        rating: 4,
        status: 'submitted'
      },
      {
        id: 'rev-202',
        employeeId: 'emp-004',
        goalsMet: 'Scaled the hiring team from 2 to 5 members smoothly.',
        strengths: 'Strategic people-leader, optimized screening pipeline.',
        improvements: 'Integrate automatic tracking software.',
        rating: 5,
        status: 'submitted'
      }
    ]
  }
];
