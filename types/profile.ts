export interface UserProfile {
  id: string;
  fullName: string;
  headline: string;
  photoUrl?: string;
  location: string; // Iraqi governorate
  phone?: string;
  phoneVisible: boolean;
  email: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  certifications: Certification[];
  languages: Language[];
  portfolioLinks: PortfolioLink[];
  portfolioFileName?: string;
  visibility: 'public' | 'companies_only' | 'private';
  completionScore: number; // 0-100
  rating?: number;
  reviewCount?: number;
  hourlyRate?: number;
}

export interface Experience {
  id: string;
  jobTitle: string;
  companyName: string;
  employmentType: 'full_time' | 'contract' | 'freelance' | 'internship';
  startDate: string; // YYYY-MM
  endDate?: string;
  isCurrent: boolean;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startYear: number;
  endYear?: number;
  inProgress: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: number;
  verifiedViaAcademy: boolean;
}

export interface Language {
  id: string;
  name: string;
  proficiency: 'native' | 'fluent' | 'intermediate' | 'basic';
}

export interface PortfolioLink {
  id: string;
  label: string;
  url: string;
}
