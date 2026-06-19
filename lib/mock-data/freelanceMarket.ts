export type ProjectStatus = 'open' | 'in_progress' | 'completed';

export type Milestone = {
  id: string;
  title: string;
  dueDate: string;
  status: 'pending' | 'in_progress' | 'completed';
};

export type Review = {
  id: string;
  projectId: string;
  fromRole: 'company' | 'freelancer';
  rating: number;
  comment: string;
};

export type Proposal = {
  id: string;
  freelancerId: string;
  freelancerName: string;
  freelancerTitle: string;
  freelancerTitleAr?: string;
  freelancerRating: number;
  coverLetter: string;
  coverLetterAr?: string;
  bidAmount: number;
  deliveryDays: number;
  status: 'pending' | 'accepted' | 'rejected' | 'declined';
};

export type Project = {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  description: string;
  requiredSkills: string[];
  budget: number;
  deadline: string;
  status: ProjectStatus;
  proposals: Proposal[];
  milestones: Milestone[];
  selectedFreelancerId?: string;
  reviews?: Review[];
};

export const initialMockProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'E-commerce App Redesign',
    company: 'Najaf Tech Solutions',
    companyLogo: 'NT',
    description: 'We are looking for an experienced UX/UI designer to redesign our existing e-commerce mobile application. The app currently has a 3.2 rating and we want to modernize the interface to increase conversion rates.',
    requiredSkills: ['UI/UX Design', 'Figma', 'Mobile Design'],
    budget: 3500,
    deadline: '2026-08-01',
    status: 'open',
    milestones: [],
    proposals: [
      {
        id: 'prop-1',
        freelancerId: 'f1', // Maps to Sarah Al-Baghdadi
        freelancerName: 'Sarah Al-Baghdadi',
        freelancerTitle: 'Senior Architectural Designer',
        freelancerTitleAr: 'مصممة معمارية أولى',
        freelancerRating: 4.9,
        coverLetter: 'I have successfully redesigned 3 similar e-commerce apps resulting in an average 40% increase in user retention. I would love to tackle this.',
        coverLetterAr: 'أعدت تصميم 3 تطبيقات تجارة إلكترونية مشابهة بنجاح، مما أدى إلى زيادة متوسط الاحتفاظ بالمستخدمين بنسبة 40%. يسعدني العمل على هذا المشروع.',
        bidAmount: 3200,
        deliveryDays: 20,
        status: 'pending'
      },
      {
        id: 'prop-2',
        freelancerId: 'f2',
        freelancerName: 'Ahmed Codes',
        freelancerTitle: 'Full Stack Developer',
        freelancerTitleAr: 'مطور Full Stack',
        freelancerRating: 5.0,
        coverLetter: 'My focus is on conversion-driven design. Let me show you a quick prototype I drafted based on your current app.',
        coverLetterAr: 'تركيزي على التصميم الموجّه لزيادة التحويل. دعني أعرض عليك نموذجاً أولياً سريعاً أعددته بناءً على تطبيقكم الحالي.',
        bidAmount: 3500,
        deliveryDays: 25,
        status: 'pending'
      }
    ]
  },
  {
    id: 'proj-2',
    title: 'Custom ERP Module Development',
    company: 'Your Company', // Made this Your Company so company managing can see it pre-seeded!
    companyLogo: 'YC',
    description: 'Need a custom logistics tracking module built in React and Node.js that integrates with our legacy ERP via REST API.',
    requiredSkills: ['React', 'Node.js', 'API Integration'],
    budget: 8000,
    deadline: '2026-09-15',
    status: 'in_progress',
    selectedFreelancerId: 'f2',
    milestones: [
      { id: 'm-1', title: 'API Discovery & Architecture', dueDate: '2026-07-01', status: 'completed' },
      { id: 'm-2', title: 'Backend Implementation', dueDate: '2026-08-01', status: 'in_progress' },
      { id: 'm-3', title: 'Frontend Integration & QA', dueDate: '2026-09-01', status: 'pending' },
    ],
    proposals: [
      {
        id: 'prop-3',
        freelancerId: 'f2',
        freelancerName: 'Ahmed Codes',
        freelancerTitle: 'Full Stack Developer',
        freelancerTitleAr: 'مطور Full Stack',
        freelancerRating: 5.0,
        coverLetter: 'I specialize in React and Node.js enterprise applications. Let\'s get this done.',
        coverLetterAr: 'أتخصص في تطبيقات React و Node.js للمؤسسات. لننجز هذا المشروع معاً.',
        bidAmount: 7800,
        deliveryDays: 45,
        status: 'accepted'
      }
    ]
  },
  {
    id: 'proj-3',
    title: 'Brand Identity & Logo Design',
    company: 'Basra Coffee Co.',
    companyLogo: 'BC',
    description: 'Starting a new premium coffee chain in Basra. Need a complete brand identity including logo, packaging guidelines, and social media templates.',
    requiredSkills: ['Brand Identity', 'Graphic Design', 'Illustrator'],
    budget: 1500,
    deadline: '2026-07-20',
    status: 'open',
    milestones: [],
    proposals: [
      {
        id: 'prop-4',
        freelancerId: 'f3',
        freelancerName: 'Noor The Creative',
        freelancerTitle: 'Brand Identity Specialist',
        freelancerTitleAr: 'متخصصة الهوية البصرية',
        freelancerRating: 4.8,
        coverLetter: 'I love coffee and I love design. Check out my portfolio for 5 previous cafe branding projects.',
        coverLetterAr: 'أحب القهوة وأحب التصميم. تصفّح معرض أعمالي لـ 5 مشاريع هوية بصرية لمقاهٍ سابقة.',
        bidAmount: 1500,
        deliveryDays: 14,
        status: 'pending'
      }
    ]
  },
  {
    id: 'proj-4',
    title: 'SEO Optimization & Content Strategy',
    company: 'Erbil Real Estate',
    companyLogo: 'ER',
    description: 'Our organic traffic has dropped. We need an SEO expert to audit our site, fix technical issues, and provide a 3-month content strategy.',
    requiredSkills: ['SEO', 'Content Strategy', 'Google Analytics'],
    budget: 2000,
    deadline: '2026-07-10',
    status: 'open',
    milestones: [],
    proposals: [
      {
        id: 'prop-5',
        freelancerId: 'f1', // Sarah Al-Baghdadi
        freelancerName: 'Sarah Al-Baghdadi',
        freelancerTitle: 'Senior Architectural Designer',
        freelancerTitleAr: 'مصممة معمارية أولى',
        freelancerRating: 4.9,
        coverLetter: 'I can deliver a comprehensive audit within 5 days and a full strategy map within 10 days.',
        coverLetterAr: 'يمكنني تقديم تدقيق شامل خلال 5 أيام وخريطة استراتيجية كاملة خلال 10 أيام.',
        bidAmount: 2200,
        deliveryDays: 10,
        status: 'pending'
      }
    ]
  },
  {
    id: 'proj-5',
    title: 'Financial Dashboard Development',
    company: 'Your Company',
    companyLogo: 'YC',
    description: 'Looking for a React developer to build an interactive dashboard using Recharts to display user financial transactions clearly.',
    requiredSkills: ['React', 'Recharts', 'TypeScript'],
    budget: 4500,
    deadline: '2026-06-30',
    status: 'completed',
    selectedFreelancerId: 'f2',
    milestones: [
      { id: 'm-4', title: 'UI Implementation', dueDate: '2026-06-10', status: 'completed' },
      { id: 'm-5', title: 'Data Integration', dueDate: '2026-06-20', status: 'completed' },
      { id: 'm-6', title: 'Testing & Polish', dueDate: '2026-06-25', status: 'completed' },
    ],
    proposals: [
      {
        id: 'prop-7',
        freelancerId: 'f2',
        freelancerName: 'Ahmed Codes',
        freelancerTitle: 'Full Stack Developer',
        freelancerTitleAr: 'مطور Full Stack',
        freelancerRating: 5.0,
        coverLetter: 'I just finished a similar dashboard project. I can set this up quickly and cleanly.',
        coverLetterAr: 'أنهيت للتو مشروع لوحة تحكم مشابهاً. يمكنني إنجاز هذا المشروع بسرعة وبجودة عالية.',
        bidAmount: 4500,
        deliveryDays: 20,
        status: 'accepted'
      }
    ],
    reviews: [
      {
        id: 'rev-1',
        projectId: 'proj-5',
        fromRole: 'company',
        rating: 5,
        comment: 'Ahmed is a marvelous full stack coder! Completed all layout widgets exactly matching our request ahead of time.'
      }
    ]
  },
  {
    id: 'proj-6',
    title: 'Social Media Management',
    company: 'Kurdish Delights',
    companyLogo: 'KD',
    description: 'Need a social media manager for our restaurant chain. 3 posts per week + stories on Instagram and Facebook.',
    requiredSkills: ['Social Media', 'Content Creation', 'Marketing'],
    budget: 800,
    deadline: '2026-12-31',
    status: 'in_progress',
    selectedFreelancerId: 'f3',
    milestones: [
      { id: 'm-7', title: 'Month 1 Plan', dueDate: '2026-06-01', status: 'completed' },
      { id: 'm-8', title: 'Month 1 Content Delivery', dueDate: '2026-06-30', status: 'in_progress' },
      { id: 'm-9', title: 'Month 2 Plan', dueDate: '2026-07-01', status: 'pending' },
    ],
    proposals: [
      {
        id: 'prop-8',
        freelancerId: 'f3',
        freelancerName: 'Noor The Creative',
        freelancerTitle: 'Brand Identity Specialist',
        freelancerTitleAr: 'متخصصة الهوية البصرية',
        freelancerRating: 4.8,
        coverLetter: 'I manage 5 other successful restaurant accounts in the region. I know exactly what works.',
        coverLetterAr: 'أدير 5 حسابات مطاعم ناجحة أخرى في المنطقة. أعرف تماماً ما ينجح في هذا المجال.',
        bidAmount: 800,
        deliveryDays: 30,
        status: 'accepted'
      }
    ]
  },
  {
    id: 'proj-7',
    title: 'Erbil Corporate Headquarters CAD Drafting',
    company: 'Your Company',
    companyLogo: 'YC',
    description: 'We are seeking an architectural technician or expert drafter to compile high-precision blueprints and comprehensive Revit schematics for our upcoming corporate headquarters expansion in Erbil. Must align with local municipal codes and architectural motifs.',
    requiredSkills: ['Architecture', 'AutoCAD', '3D Modeling', 'Interior Design'],
    budget: 6500,
    deadline: '2026-09-30',
    status: 'open',
    milestones: [],
    proposals: [
      {
        id: 'prop-9',
        freelancerId: 'f1',
        freelancerName: 'Sarah Al-Baghdadi',
        freelancerTitle: 'Senior Architectural Designer',
        freelancerTitleAr: 'مصممة معمارية أولى',
        freelancerRating: 4.9,
        coverLetter: 'I am highly passionate about modern sustainable architecture in Iraq. Having worked on several commercial zoning layouts in Erbil, I am deeply familiar with regional development codes and HVAC integration workflows. I would love to complete this layout draft.',
        coverLetterAr: 'شغوفة جداً بالعمارة المستدامة الحديثة في العراق. بعد العمل على عدة مخططات تجارية في أربيل، أمتلك معرفة عميقة بقوانين التطوير الإقليمية ودمج أنظمة التكييف. يسعدني إنجاز مسودة هذا المخطط.',
        bidAmount: 6200,
        deliveryDays: 25,
        status: 'pending'
      },
      {
        id: 'prop-10',
        freelancerId: 'f3',
        freelancerName: 'Noor The Creative',
        freelancerTitle: 'Brand Identity Specialist',
        freelancerTitleAr: 'متخصصة الهوية البصرية',
        freelancerRating: 4.8,
        coverLetter: 'While my primary specialty is brand graphics, I can design and render beautiful high-fidelity 3D aesthetic models, spatial walkthrough animations, and creative signage specifications for your headquarters.',
        coverLetterAr: 'رغم أن تخصصي الأساسي هو الهوية البصرية، يمكنني تصميم وعرض نماذج ثلاثية الأبعاد عالية الدقة، ورسوم متحركة للجولة الافتراضية، ومواصفات لافتات إبداعية لمقركم.',
        bidAmount: 5800,
        deliveryDays: 18,
        status: 'pending'
      }
    ]
  }
];
