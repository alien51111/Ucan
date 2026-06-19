import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, Experience, Education, Skill, Certification, Language, PortfolioLink } from '../types/profile';

export interface PublishedProfile {
  cvLanguage: 'ar' | 'en'
  fullName: string
  professionalTitle: string
  email: string
  phone: string
  governorate: string
  photo: string | null
  summary: string
  skills: string[]
  experience: Experience[]
  education: Education[]
  certifications: Certification[]
  overallScore: number
  candidateId: string
  isPublishedToJobs: boolean
  isPublishedToFreelance: boolean
  publishedAt: string | null
}

interface ProfileDraftState {
  currentStep: number;
  visitedSteps: number[]; // Track steps the user has viewed
  draftProfile: UserProfile;
  cvLanguage: 'ar' | 'en';
  publishedProfile: PublishedProfile | null;
  
  // Navigation
  setStep: (step: number) => void;
  nextStep: () => boolean;
  prevStep: () => void;
  markStepVisited: (step: number) => void;
  
  // Field triggers
  updateDraftField: <K extends keyof UserProfile>(field: K, value: UserProfile[K]) => void;
  setCvLanguage: (lang: 'ar' | 'en') => void;
  publishProfile: (destinations: { jobs: boolean, freelance: boolean }) => void;
  getPublishedProfile: () => PublishedProfile | null;
  
  // Interactive array mutations
  addExperience: (exp: Omit<Experience, 'id'>) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  
  addEducation: (edu: Omit<Education, 'id'>) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  
  toggleSkill: (skill: Skill) => void;
  addCertification: (cert: Omit<Certification, 'id'>) => void;
  removeCertification: (id: string) => void;
  
  addLanguage: (lang: Omit<Language, 'id'>) => void;
  removeLanguage: (id: string) => void;
  
  addPortfolioLink: (link: Omit<PortfolioLink, 'id'>) => void;
  removePortfolioLink: (id: string) => void;
  
  // Global Actions
  resetDraft: () => void;
  loadSampleProfile: () => void;
  calculateScore: () => void;
}

const emptyProfile: UserProfile = {
  id: 'user_draft_' + Date.now(),
  fullName: '',
  headline: '',
  photoUrl: '',
  location: 'Baghdad',
  phone: '',
  phoneVisible: true,
  email: 'user@ucan.com',
  summary: '',
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  languages: [
    { id: 'l1', name: 'Arabic', proficiency: 'native' }
  ],
  portfolioLinks: [],
  portfolioFileName: '',
  visibility: 'public',
  completionScore: 10, // starts with some defaults
  rating: 4.8,
  reviewCount: 3,
  hourlyRate: 20
};

export const useProfileDraftStore = create<ProfileDraftState>()(persist((set, get) => ({
  currentStep: 1,
  visitedSteps: [1],
  draftProfile: { ...emptyProfile },
  cvLanguage: 'en',
  publishedProfile: null,

  setCvLanguage: (lang) => set({ cvLanguage: lang }),

  publishProfile: (destinations) => {
    const profile = get().draftProfile;
    const newPublished: PublishedProfile = {
      cvLanguage: get().cvLanguage,
      fullName: profile.fullName,
      professionalTitle: profile.headline,
      email: profile.email,
      phone: profile.phone,
      governorate: profile.location,
      photo: profile.photoUrl,
      summary: profile.summary,
      skills: profile.skills.map(s => s.name),
      experience: profile.experience,
      education: profile.education,
      certifications: profile.certifications,
      overallScore: profile.completionScore,
      candidateId: 'CAND-' + profile.fullName.substring(0,3).toUpperCase() + Math.floor(100 + Math.random()*900),
      isPublishedToJobs: destinations.jobs,
      isPublishedToFreelance: destinations.freelance,
      publishedAt: new Date().toISOString()
    };
    set({ publishedProfile: newPublished });
  },

  getPublishedProfile: () => get().publishedProfile,

  setStep: (step: number) => {
    if (get().visitedSteps.includes(step) || step <= Math.max(...get().visitedSteps) + 1) {
      set({ currentStep: step });
      get().markStepVisited(step);
    }
  },

  markStepVisited: (step: number) => {
    const visited = get().visitedSteps;
    if (!visited.includes(step)) {
      set({ visitedSteps: [...visited, step] });
    }
  },

  nextStep: () => {
    const current = get().currentStep;
    if (current < 7) {
      const next = current + 1;
      set({ currentStep: next });
      get().markStepVisited(next);
      return true;
    }
    return false;
  },

  prevStep: () => {
    const current = get().currentStep;
    if (current > 1) {
      set({ currentStep: current - 1 });
    }
  },

  updateDraftField: (field, value) => {
    set((state) => {
      const updatedProfile = { ...state.draftProfile, [field]: value };
      
      // Auto-save is simulated by writing directly to State
      return { draftProfile: updatedProfile };
    });
    get().calculateScore();
  },

  addExperience: (exp) => {
    const newEntry: Experience = {
      ...exp,
      id: 'exp_' + Math.random().toString(36).substring(2, 9)
    };
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        experience: [...state.draftProfile.experience, newEntry]
      }
    }));
    get().calculateScore();
  },

  updateExperience: (id, updatedFields) => {
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        experience: state.draftProfile.experience.map((exp) =>
          exp.id === id ? { ...exp, ...updatedFields } : exp
        )
      }
    }));
    get().calculateScore();
  },

  removeExperience: (id) => {
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        experience: state.draftProfile.experience.filter((exp) => exp.id !== id)
      }
    }));
    get().calculateScore();
  },

  addEducation: (edu) => {
    const newEntry: Education = {
      ...edu,
      id: 'edu_' + Math.random().toString(36).substring(2, 9)
    };
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        education: [...state.draftProfile.education, newEntry]
      }
    }));
    get().calculateScore();
  },

  updateEducation: (id, updatedFields) => {
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        education: state.draftProfile.education.map((edu) =>
          edu.id === id ? { ...edu, ...updatedFields } : edu
        )
      }
    }));
    get().calculateScore();
  },

  removeEducation: (id) => {
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        education: state.draftProfile.education.filter((edu) => edu.id !== id)
      }
    }));
    get().calculateScore();
  },

  toggleSkill: (skill) => {
    set((state) => {
      const exists = state.draftProfile.skills.some((s) => s.id === skill.id || s.name.toLowerCase() === skill.name.toLowerCase());
      const updatedSkills = exists
        ? state.draftProfile.skills.filter((s) => s.id !== skill.id && s.name.toLowerCase() !== skill.name.toLowerCase())
        : [...state.draftProfile.skills, skill];
      return {
        draftProfile: {
          ...state.draftProfile,
          skills: updatedSkills
        }
      };
    });
    get().calculateScore();
  },

  addCertification: (cert) => {
    const newEntry: Certification = {
      ...cert,
      id: 'cert_' + Math.random().toString(36).substring(2, 9)
    };
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        certifications: [...state.draftProfile.certifications, newEntry]
      }
    }));
    get().calculateScore();
  },

  removeCertification: (id) => {
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        certifications: state.draftProfile.certifications.filter((cert) => cert.id !== id)
      }
    }));
    get().calculateScore();
  },

  addLanguage: (lang) => {
    const exists = get().draftProfile.languages.some(
      (l) => l.name.toLowerCase() === lang.name.toLowerCase()
    );
    if (exists) {
      set((state) => ({
        draftProfile: {
          ...state.draftProfile,
          languages: state.draftProfile.languages.map((l) =>
            l.name.toLowerCase() === lang.name.toLowerCase()
              ? { ...l, proficiency: lang.proficiency }
              : l
          )
        }
      }));
      return;
    }
    const newEntry: Language = {
      ...lang,
      id: 'lang_' + Math.random().toString(36).substring(2, 9)
    };
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        languages: [...state.draftProfile.languages, newEntry]
      }
    }));
    get().calculateScore();
  },

  removeLanguage: (id) => {
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        languages: state.draftProfile.languages.filter((lang) => lang.id !== id)
      }
    }));
    get().calculateScore();
  },

  addPortfolioLink: (link) => {
    const newEntry: PortfolioLink = {
      ...link,
      id: 'pl_' + Math.random().toString(36).substring(2, 9)
    };
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        portfolioLinks: [...state.draftProfile.portfolioLinks, newEntry]
      }
    }));
    get().calculateScore();
  },

  removePortfolioLink: (id) => {
    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        portfolioLinks: state.draftProfile.portfolioLinks.filter((link) => link.id !== id)
      }
    }));
    get().calculateScore();
  },

  resetDraft: () => {
    set({
      currentStep: 1,
      visitedSteps: [1],
      draftProfile: { ...emptyProfile, id: 'user_draft_' + Date.now() }
    });
  },

  loadSampleProfile: () => {
    // Import dynamically or pull
    import('../lib/mock-data/sampleProfile').then((m) => {
      set({
        draftProfile: { ...m.sampleProfile, id: 'my_profile' },
        currentStep: 1,
        visitedSteps: [1, 2, 3, 4, 5, 6, 7]
      });
      get().calculateScore();
    });
  },

  calculateScore: () => {
    const profile = get().draftProfile;
    let score = 0;

    // 1. Basic Info complete: 20% (fullName and headline are filled)
    if (profile.fullName.trim() && profile.headline.trim()) {
      score += 20;
    }

    // 2. Summary written (>=100 characters): 10%
    if (profile.summary.trim().length >= 100) {
      score += 10;
    }

    // 3. At least 1 experience entry: 20%
    if (profile.experience.length >= 1) {
      score += 20;
    }

    // 4. At least 1 education entry: 10%
    if (profile.education.length >= 1) {
      score += 10;
    }

    // 5. 5+ skills added: 20%
    if (profile.skills.length >= 5) {
      score += 20;
    }

    // 6. At least 1 certification OR 1 language beyond default Arabic: 10%
    const hasCert = profile.certifications.length >= 1;
    const hasLangBeyondDefault = profile.languages.some(
      (l) => l.name.toLowerCase() !== 'arabic' || l.proficiency !== 'native'
    ) || profile.languages.length > 1;
    if (hasCert || hasLangBeyondDefault) {
      score += 10;
    }

    // 7. Portfolio link, portfolio file, or visibility set: 10%
    // since visibility defaults, let's say if they have loaded step 7 or set portfolio details
    const hasPortfolio = profile.portfolioLinks.length >= 1 || profile.portfolioFileName !== '' || profile.visibility !== undefined;
    if (hasPortfolio) {
      score += 10;
    }

    set((state) => ({
      draftProfile: {
        ...state.draftProfile,
        completionScore: score
      }
    }));
  }
}), { name: 'profile-draft-storage' }));
