import { Skill } from '../../types/profile';

export const skillTaxonomy: Skill[] = [
  // Catering
  { id: 'cat1', name: 'Food Safety & Hygiene', category: 'Catering' },
  { id: 'cat2', name: 'Menu Design & Planning', category: 'Catering' },
  { id: 'cat3', name: 'Culinary Arts & Cooking', category: 'Catering' },
  { id: 'cat4', name: 'Pastry & Baking', category: 'Catering' },
  { id: 'cat5', name: 'Large-scale Event Catering', category: 'Catering' },
  { id: 'cat6', name: 'Kitchen Staff Management', category: 'Catering' },
  { id: 'cat7', name: 'Food Presentation & Plating', category: 'Catering' },
  
  // Logistics
  { id: 'log1', name: 'Supply Chain Management', category: 'Logistics' },
  { id: 'log2', name: 'Inventory & Stock Control', category: 'Logistics' },
  { id: 'log3', name: 'Warehouse Operations', category: 'Logistics' },
  { id: 'log4', name: 'Route Optimization', category: 'Logistics' },
  { id: 'log5', name: 'Fleet Management', category: 'Logistics' },
  { id: 'log6', name: 'Customs Clearance & Documentation', category: 'Logistics' },
  { id: 'log7', name: 'Freight & Cargo Handling', category: 'Logistics' },
  { id: 'log8', name: 'Procurement & Purchasing', category: 'Logistics' },

  // Tech
  { id: 'tech1', name: 'Web Development (React/Node)', category: 'Tech' },
  { id: 'tech2', name: 'Mobile App Development', category: 'Tech' },
  { id: 'tech3', name: 'Cloud Computing (AWS/Vercel)', category: 'Tech' },
  { id: 'tech4', name: 'Network Security', category: 'Tech' },
  { id: 'tech5', name: 'Database Administration (SQL/Postgres)', category: 'Tech' },
  { id: 'tech6', name: 'DevOps & CI/CD', category: 'Tech' },
  { id: 'tech7', name: 'API Design & Integration', category: 'Tech' },
  { id: 'tech8', name: 'IT Technical Support', category: 'Tech' },

  // Legal
  { id: 'leg1', name: 'Contract Drafting & Negotiation', category: 'Legal' },
  { id: 'leg2', name: 'Corporate Compliance', category: 'Legal' },
  { id: 'leg3', name: 'Intellectual Property Law', category: 'Legal' },
  { id: 'leg4', name: 'Iraqi Labor & Employment Law', category: 'Legal' },
  { id: 'leg5', name: 'Dispute Resolution & Arbitration', category: 'Legal' },
  { id: 'leg6', name: 'Regulatory Affairs', category: 'Legal' },
  { id: 'leg7', name: 'Legal Translation (Arabic/English)', category: 'Legal' },

  // Marketing
  { id: 'mkt1', name: 'Digital Marketing & Social Media', category: 'Marketing' },
  { id: 'mkt2', name: 'Search Engine Optimization (SEO)', category: 'Marketing' },
  { id: 'mkt3', name: 'Google Ads & Paid Social (SEM)', category: 'Marketing' },
  { id: 'mkt4', name: 'Content Marketing Strategy', category: 'Marketing' },
  { id: 'mkt5', name: 'Brand Identity & Strategy', category: 'Marketing' },
  { id: 'mkt6', name: 'Email Campaign Management', category: 'Marketing' },
  { id: 'mkt7', name: 'Market Research & Analytics', category: 'Marketing' },
  { id: 'mkt8', name: 'Copywriting & Content Creation', category: 'Marketing' },

  // Accounting
  { id: 'acc1', name: 'Financial Reporting', category: 'Accounting' },
  { id: 'acc2', name: 'Iraqi Tax Code & Preparation', category: 'Accounting' },
  { id: 'acc3', name: 'Bookkeeping & General Ledger', category: 'Accounting' },
  { id: 'acc4', name: 'Corporate Auditing', category: 'Accounting' },
  { id: 'acc5', name: 'Accounts Payable & Receivable', category: 'Accounting' },
  { id: 'acc6', name: 'Budget Analysis', category: 'Accounting' },
  { id: 'acc7', name: 'Profitability Analysis', category: 'Accounting' },
  { id: 'acc8', name: 'Financial Modeling & Forecasting', category: 'Accounting' },

  // Construction
  { id: 'con1', name: 'Construction Estimation & Costing', category: 'Construction' },
  { id: 'con2', name: 'On-site Construction Supervision', category: 'Construction' },
  { id: 'con3', name: 'HSE Safety Compliance', category: 'Construction' },
  { id: 'con4', name: 'Masonry & Structural Concrete', category: 'Construction' },
  { id: 'con5', name: 'Drywall, Framing & Carpentry', category: 'Construction' },
  { id: 'con6', name: 'Electrical Systems Installation', category: 'Construction' },
  { id: 'con7', name: 'Plumbing & Fluid Systems', category: 'Construction' },

  // Design
  { id: 'des1', name: 'Graphic Design & Vector Art', category: 'Design' },
  { id: 'des2', name: 'UI/UX Interface Design', category: 'Design' },
  { id: 'des3', name: 'AutoCAD Drafting', category: 'Design' },
  { id: 'des4', name: '3D Architectural Modeling (Revit)', category: 'Design' },
  { id: 'des5', name: 'Adobe Photoshop & Illustrator', category: 'Design' },
  { id: 'des6', name: 'Typography & Layout Design', category: 'Design' },
  { id: 'des7', name: 'Figma Prototyping', category: 'Design' },

  // Engineering
  { id: 'eng1', name: 'Civil & Structural Engineering', category: 'Engineering' },
  { id: 'eng2', name: 'Electrical Grid Engineering', category: 'Engineering' },
  { id: 'eng3', name: 'Mechanical & HVAC Engineering', category: 'Engineering' },
  { id: 'eng4', name: 'Architectural Design', category: 'Engineering' },
  { id: 'eng5', name: 'Structural Engineering Analysis', category: 'Engineering' },
  { id: 'eng6', name: 'Project Engineering Management', category: 'Engineering' },
  { id: 'eng7', name: 'Renewable Solar Power Design', category: 'Engineering' },

  // Education
  { id: 'edu1', name: 'Curriculum & Course Design', category: 'Education' },
  { id: 'edu2', name: 'Classroom & Group Management', category: 'Education' },
  { id: 'edu3', name: 'Bilingual Instruction Arabic/English', category: 'Education' },
  { id: 'edu4', name: 'Student Progress Assessment', category: 'Education' },
  { id: 'edu5', name: 'K-12 Instructional Delivery', category: 'Education' },
  { id: 'edu6', name: 'Corporate & Adult Training', category: 'Education' }
];

export const trendingSuggestions: string[] = [
  'AutoCAD Drafting',
  'Web Development (React/Node)',
  'Project Engineering Management',
  'Bilingual Instruction Arabic/English',
  'Financial Reporting',
  'Supply Chain Management'
];
