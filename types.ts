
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
  MARKETPLACE = 'MARKETPLACE', // Items only
  SERVICES = 'SERVICES',       // Service providers (Catering B2B/C2B etc)
  JOBS = 'JOBS',               // Job board
  JOB_APPLICATION = 'JOB_APPLICATION', // Apply for a job
  PROFILE = 'PROFILE',         // User Profile View
  PROFILE_SETUP = 'PROFILE_SETUP',
  PROFILE_EDIT = 'PROFILE_EDIT',
  PROFILE_PUBLIC = 'PROFILE_PUBLIC',
  SCANNER = 'SCANNER',
  AI_HUB = 'AI_HUB',
  DASHBOARD = 'DASHBOARD',
  BLOG = 'BLOG',
  HR_SYSTEM = 'HR_SYSTEM',
  TRAINING_CATALOG = 'TRAINING_CATALOG',
  TRAINING_COURSE = 'TRAINING_COURSE',
  TRAINING_MY_LEARNING = 'TRAINING_MY_LEARNING'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Full content for the modal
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
  | 'BUSINESS_OWNER'   // Service Providers (Restaurant, Legal, Accounting)
  | 'GUEST';