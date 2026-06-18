import { UserProfile } from '../../types/profile';

export const sampleProfile: UserProfile = {
  id: 'usr_sarah_al_baghdadi',
  fullName: 'Sarah Al-Baghdadi',
  headline: 'Senior Architectural Designer',
  photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&h=200&fit=crop',
  location: 'Baghdad',
  phone: '+964 770 123 4567',
  phoneVisible: true,
  email: 'sarah.baghdadi@ucan.com',
  summary: 'Passionate and results-driven Senior Architectural Designer with 8+ years of experience leading residential and commercial architectural projects in Iraq. Expert in sustainable urban designs, AutoCAD mapping, and modern Revit modeling. Committed to reconstructing urban spaces with elegant aesthetics and cultural preservation.',
  experience: [
    {
      id: 'exp1',
      jobTitle: 'Lead Architect',
      companyName: 'Baghdad Urban Construction Group',
      employmentType: 'full_time',
      startDate: '2021-03',
      isCurrent: true,
      description: 'Heading architectural schematics and development plans for state-of-the-art office spaces in Baghdad city center.\nLeading a team of 6 architectural drafting assistants and coordinating with logistics suppliers.\nManaging project life cycle from initial concept sketches up to AutoCAD technical sign-offs.'
    },
    {
      id: 'exp2',
      jobTitle: 'Intermediate Architectural Consultant',
      companyName: 'Erbil Horizons Contracting',
      employmentType: 'contract',
      startDate: '2018-06',
      endDate: '2021-02',
      isCurrent: false,
      description: 'Delivered interior layouts and safety compliance audits for residential developments in Erbil.\nIntegrated sustainable insulation practices matching Iraqi climate and energy regulations.\nAchieved safety compliance approvals 15% ahead of standard schedules.'
    }
  ],
  education: [
    {
      id: 'edu1',
      institution: 'University of Baghdad',
      degree: "Bachelor's",
      fieldOfStudy: 'Architectural Engineering',
      startYear: 2013,
      endYear: 2018,
      inProgress: false
    }
  ],
  skills: [
    { id: 'des3', name: 'AutoCAD Drafting', category: 'Design' },
    { id: 'des4', name: '3D Architectural Modeling (Revit)', category: 'Design' },
    { id: 'eng4', name: 'Architectural Design', category: 'Engineering' },
    { id: 'eng6', name: 'Project Engineering Management', category: 'Engineering' },
    { id: 'con3', name: 'HSE Safety Compliance', category: 'Construction' },
    { id: 'des5', name: 'Adobe Photoshop & Illustrator', category: 'Design' },
    { id: 'tech1', name: 'Web Development (React/Node)', category: 'Tech' }
  ],
  certifications: [
    {
      id: 'cert1',
      name: 'Advanced Revit Certification',
      issuer: 'Autodesk Authorized Training',
      year: 2019,
      verifiedViaAcademy: false
    },
    {
      id: 'cert2',
      name: 'Modern Spatial Reconstruction Specialist',
      issuer: 'UCAN Training Academy',
      year: 2024,
      verifiedViaAcademy: true
    }
  ],
  languages: [
    { id: 'lang1', name: 'Arabic', proficiency: 'native' },
    { id: 'lang2', name: 'English', proficiency: 'fluent' },
    { id: 'lang3', name: 'Kurdish', proficiency: 'intermediate' }
  ],
  portfolioLinks: [
    { id: 'pl1', label: 'Behance Workspace', url: 'https://behance.net/sarah_baghdadi' },
    { id: 'pl2', label: 'Personal Architecture Studio', url: 'https://saraharch.iq' }
  ],
  portfolioFileName: 'Sarah_AlBaghdadi_Architectural_Portfolio.pdf',
  visibility: 'public',
  completionScore: 100,
  rating: 4.9,
  reviewCount: 34,
  hourlyRate: 45
};
