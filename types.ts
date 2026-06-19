
export interface BusinessListing {
  id: string;
  name: string;
  category: ServiceCategory;
  subType?: 'B2B' | 'C2B'; // specifically for catering/services distinction
  description: string;
  rating: number;
  verified: boolean;
  image: string;
}

export type ServiceCategory = 'Catering' | 'Logistics' | 'Tech' | 'Construction' | 'Oil & Gas' | 'Marketing' | 'Legal' | 'Accounting';

export interface ProductListing {
  id: string;
  name: string;
  price: string;
  category: 'Equipment' | 'Electronics' | 'Supplies' | 'Vehicles' | 'Raw Materials' | 'Consumer Goods';
  seller: string;
  image: string;
  stock: number;
  colors?: string[]; // Added for Shop Owners
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  companyId?: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Freelance';
  posted: string;
  description: string;
}

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  title?: string;
  description?: string;
  image: string;
  location: string;
  rating?: number;
  hourlyRate?: string;
  skills?: string[];
}

export interface ChartData {
  name: string;
  value: number;
}

export enum ViewState {
  HOME = 'HOME',
  JOBS = 'JOBS',               // Job board
  JOB_APPLICATION = 'JOB_APPLICATION', // Apply for a job
  PROFILE = 'PROFILE',         // User Profile View
  PROFILE_SETUP = 'PROFILE_SETUP',
  PROFILE_EDIT = 'PROFILE_EDIT',
  PROFILE_PUBLIC = 'PROFILE_PUBLIC',
  DASHBOARD = 'DASHBOARD',
  BLOG = 'BLOG',
  HR_SYSTEM = 'HR_SYSTEM',
  TRAINING_CATALOG = 'TRAINING_CATALOG',
  TRAINING_COURSE = 'TRAINING_COURSE',
  TRAINING_MY_LEARNING = 'TRAINING_MY_LEARNING',
  FREELANCE = 'FREELANCE',
  COMPANY_PAGE = 'COMPANY_PAGE',
  FREELANCER_PROFILE = 'FREELANCER_PROFILE'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export interface BlogPost {
  id: string;
  title: string | { en: string; ar: string; };
  excerpt: string | { en: string; ar: string; };
  content: string | { en: string; ar: string; };
  category: 'Technology' | 'Finance' | 'Local Business' | 'Global News' | 'Energy';
  region: 'Iraq' | 'MENA' | 'Global';
  author: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
  resources?: { title: string; url: string }[];
}

// Updated Role Definitions
export type UserRole = 
  | 'FREELANCER'       // Offers C2B/B2B services
  | 'SHOP_OWNER'       // Lists products, retail focus
  | 'COMPANY'          // Hires, B2B contracts, Export/Import items
  | 'JOB_HUNTER'       // Seeker
  | 'GUEST';