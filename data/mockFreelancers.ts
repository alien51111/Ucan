export interface FreelancerService {
  icon: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  startingPrice: number;
}

export interface PortfolioItem {
  id: string;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  clientName?: string;
  image: string;
  descriptionAr: string;
  descriptionEn: string;
  tools: string[];
  outcomeAr: string;
  outcomeEn: string;
  testimonialAr?: string;
  testimonialEn?: string;
  testimonialAuthor?: string;
}

export interface ExperienceEntry {
  id: string;
  companyAr: string;
  companyEn: string;
  titleAr: string;
  titleEn: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  type: 'full_time' | 'freelance' | 'contract';
  bulletsAr: string[];
  bulletsEn: string[];
  skills: string[];
}

export interface EducationEntry {
  id: string;
  degreeAr: string;
  degreeEn: string;
  fieldAr: string;
  fieldEn: string;
  institutionAr: string;
  institutionEn: string;
  year: number;
  gpa?: string;
}

export interface SkillCategory {
  nameAr: string;
  nameEn: string;
  icon: string;
  skills: { name: string; level: number }[];
}

export interface Certification {
  id: string;
  nameAr: string;
  nameEn: string;
  issuerAr: string;
  issuerEn: string;
  year: number;
  verified: boolean;
}

export interface Language {
  nameAr: string;
  nameEn: string;
  levelAr: string;
  levelEn: string;
}

export interface FreelancerReview {
  id: string;
  clientName: string;
  clientCompany: string;
  rating: number;
  date: string;
  commentAr: string;
  commentEn: string;
  projectTitleAr: string;
  projectTitleEn: string;
}

export interface ServicePackage {
  tier: 'basic' | 'standard' | 'premium';
  price: number;
  features: { textAr: string; textEn: string; included: boolean }[];
  deliveryDays: number;
  revisions: number;
}

export interface FreelancerProfile {
  id: string;
  name: string;
  titleAr: string;
  titleEn: string;
  taglineAr: string;
  taglineEn: string;
  bioAr: string;
  bioEn: string;
  image: string;
  locationAr: string;
  locationEn: string;
  rating: number;
  projectCount: number;
  hourlyRate: number;
  projectRate?: number;
  rateType: 'hourly' | 'project';
  availability: 'available' | 'busy';
  verified: boolean;
  online: boolean;
  responseTimeAr: string;
  responseTimeEn: string;
  acceptanceRate: number;
  memberSince: string;
  lastActive: string;
  stats: {
    completedProjects: number;
    avgRating: number;
    repeatClients: number;
    avgDeliveryDays: number;
    totalEarned: string;
  };
  services: FreelancerService[];
  portfolio: PortfolioItem[];
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skillCategories: SkillCategory[];
  coreSkills: { categoryAr: string; categoryEn: string; skills: string[] }[];
  certifications: Certification[];
  languages: Language[];
  reviews: FreelancerReview[];
  packages: ServicePackage[];
  workTools: string[];
  trust: {
    identity: boolean;
    bank: boolean;
    phone: boolean;
    address: boolean;
    certs: boolean;
  };
}

export const MOCK_FREELANCER_PROFILES: FreelancerProfile[] = [
  {
    id: 'f4',
    name: 'Zaid "FixIt"',
    titleAr: 'فني ميكانيكي',
    titleEn: 'Mechanical Technician',
    taglineAr: 'حلول صيانة صناعية موثوقة لمصانع العراق',
    taglineEn: 'Reliable industrial maintenance solutions for Iraqi factories',
    bioAr: 'فني ميكانيكي محترف بخبرة تزيد عن 10 سنوات في صيانة الآلات الثقيلة وخطوط الإنتاج. أتخصص في تشخيص الأعطال، الإصلاح الوقائي، وتركيب المعدات الصناعية. عملت مع مصانع الأسمنت والبتروكيماويات في بغداد والبصرة.',
    bioEn: 'Professional mechanical technician with 10+ years maintaining heavy machinery and production lines. I specialize in fault diagnosis, preventive maintenance, and industrial equipment installation across cement and petrochemical plants in Baghdad and Basra.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    locationAr: 'بغداد، العراق',
    locationEn: 'Baghdad, Iraq',
    rating: 4.5,
    projectCount: 18,
    hourlyRate: 25,
    rateType: 'hourly',
    availability: 'available',
    verified: true,
    online: true,
    responseTimeAr: 'يرد خلال ساعتين',
    responseTimeEn: 'Replies within 2 hrs',
    acceptanceRate: 82,
    memberSince: 'مارس 2023',
    lastActive: 'منذ 15 دقيقة',
    stats: { completedProjects: 18, avgRating: 4.5, repeatClients: 65, avgDeliveryDays: 4, totalEarned: '$8k+' },
    services: [
      { icon: '🔧', titleAr: 'صيانة وقائية', titleEn: 'Preventive Maintenance', descAr: 'جداول صيانة دورية للمعدات', descEn: 'Scheduled equipment maintenance plans', startingPrice: 150 },
      { icon: '⚙️', titleAr: 'إصلاح طوارئ', titleEn: 'Emergency Repairs', descAr: 'استجابة سريعة للأعطال الحرجة', descEn: 'Rapid response for critical breakdowns', startingPrice: 200 },
      { icon: '🏭', titleAr: 'تركيب معدات', titleEn: 'Equipment Installation', descAr: 'تركيب ومعايرة آلات جديدة', descEn: 'New machinery setup and calibration', startingPrice: 350 },
    ],
    portfolio: [
      { id: 'p1', titleAr: 'صيانة خط إنتاج الأسمنت', titleEn: 'Cement Plant Line Maintenance', categoryAr: 'صناعي', categoryEn: 'Industrial', clientName: 'مصنع الرافدين', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=600', descriptionAr: 'صيانة شاملة لخط إنتاج بقدرة 500 طن/يوم', descriptionEn: 'Full maintenance of 500 ton/day production line', tools: ['AutoCAD', 'Hydraulics', 'Welding'], outcomeAr: 'تقليل التوقف بنسبة 40%', outcomeEn: '40% downtime reduction', testimonialAr: 'زيد محترف ويحل المشاكل بسرعة', testimonialEn: 'Zaid is professional and solves problems fast', testimonialAuthor: 'مدير المصنع' },
      { id: 'p2', titleAr: 'تركيب مضخات هيدروليكية', titleEn: 'Hydraulic Pump Installation', categoryAr: 'هيدروليك', categoryEn: 'Hydraulics', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600', descriptionAr: 'تركيب 6 مضخات هيدروليكية جديدة', descriptionEn: 'Installation of 6 new hydraulic pumps', tools: ['Hydraulics', 'Pneumatics'], outcomeAr: 'تحسين الكفاءة بنسبة 25%', outcomeEn: '25% efficiency improvement' },
      { id: 'p3', titleAr: 'معايرة آلات التعبئة', titleEn: 'Packaging Machine Calibration', categoryAr: 'تعبئة', categoryEn: 'Packaging', clientName: 'شركة النخيل', image: 'https://images.unsplash.com/photo-1565793298595-6d273e83a931?q=80&w=600', descriptionAr: 'معايرة دقيقة لآلات التعبئة والتغليف', descriptionEn: 'Precision calibration of packaging machines', tools: ['Calibration', 'PLC'], outcomeAr: 'دقة 99.5% في التعبئة', outcomeEn: '99.5% packaging accuracy' },
      { id: 'p4', titleAr: 'تدقيق سلامة المصنع', titleEn: 'Factory Safety Audit', categoryAr: 'سلامة', categoryEn: 'Safety', image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3787?q=80&w=600', descriptionAr: 'تدقيق شامل لمعايير السلامة الصناعية', descriptionEn: 'Comprehensive industrial safety standards audit', tools: ['HSE', 'Inspection'], outcomeAr: 'اعتماد ISO 45001', outcomeEn: 'ISO 45001 certification achieved' },
    ],
    experience: [
      { id: 'e1', companyAr: 'مجموعة الرافدين الصناعية', companyEn: 'Al-Rafidain Industrial Group', titleAr: 'فني ميكانيكي أول', titleEn: 'Senior Mechanical Technician', startDate: '2020-01', isCurrent: true, type: 'full_time', bulletsAr: ['إدارة صيانة 12 خط إنتاج', 'تدريب فريق من 4 فنيين', 'تقليل تكاليف الصيانة 30%'], bulletsEn: ['Managed maintenance of 12 production lines', 'Trained team of 4 technicians', 'Reduced maintenance costs by 30%'], skills: ['Hydraulics', 'Welding', 'PLC'] },
      { id: 'e2', companyAr: 'مصنع البصرة للبتروكيماويات', companyEn: 'Basra Petrochemical Plant', titleAr: 'فني صيانة', titleEn: 'Maintenance Technician', startDate: '2016-06', endDate: '2019-12', type: 'full_time', bulletsAr: ['صيانة المضخات والضواغط', 'تنفيذ جداول الصيانة الوقائية', 'توثيق الأعطال والإصلاحات'], bulletsEn: ['Maintained pumps and compressors', 'Executed preventive maintenance schedules', 'Documented faults and repairs'], skills: ['Pneumatics', 'Diagnostics'] },
    ],
    education: [{ id: 'ed1', degreeAr: 'دبلوم', degreeEn: 'Diploma', fieldAr: 'هندسة ميكانيكية', fieldEn: 'Mechanical Engineering', institutionAr: 'المعهد التقني بغداد', institutionEn: 'Baghdad Technical Institute', year: 2015, gpa: '3.6' }],
    skillCategories: [
      { nameAr: 'ميكانيك', nameEn: 'Mechanical', icon: '🔧', skills: [{ name: 'Hydraulics', level: 90 }, { name: 'Pneumatics', level: 85 }, { name: 'Welding', level: 80 }, { name: 'Bearings', level: 88 }] },
      { nameAr: 'تشخيص', nameEn: 'Diagnostics', icon: '🔍', skills: [{ name: 'Vibration Analysis', level: 75 }, { name: 'Thermal Imaging', level: 70 }, { name: 'Root Cause Analysis', level: 82 }] },
    ],
    coreSkills: [
      { categoryAr: 'ميكانيك', categoryEn: 'Mechanical', skills: ['Hydraulics', 'Pneumatics', 'Welding', 'Bearings'] },
      { categoryAr: 'صيانة', categoryEn: 'Maintenance', skills: ['Preventive', 'Predictive', 'Emergency Repair'] },
    ],
    certifications: [
      { id: 'c1', nameAr: 'شهادة السلامة الصناعية', nameEn: 'Industrial Safety Certificate', issuerAr: 'وزارة العمل', issuerEn: 'Ministry of Labour', year: 2021, verified: true },
      { id: 'c2', nameAr: 'هيدروليك متقدم', nameEn: 'Advanced Hydraulics', issuerAr: 'أكاديمية يوكان', issuerEn: 'UCAN Academy', year: 2023, verified: true },
    ],
    languages: [
      { nameAr: 'العربية', nameEn: 'Arabic', levelAr: 'لغة أم', levelEn: 'Native' },
      { nameAr: 'الإنجليزية', nameEn: 'English', levelAr: 'متوسط', levelEn: 'Intermediate' },
    ],
    reviews: [
      { id: 'r1', clientName: 'أحمد الراوي', clientCompany: 'مصنع الرافدين', rating: 5, date: '2025-11', commentAr: 'عمل ممتاز وإنجاز سريع', commentEn: 'Excellent work and fast delivery', projectTitleAr: 'صيانة خط الإنتاج', projectTitleEn: 'Production Line Maintenance' },
      { id: 'r2', clientName: 'سارة محمود', clientCompany: 'شركة النخيل', rating: 4, date: '2025-09', commentAr: 'محترف ومنظم', commentEn: 'Professional and organized', projectTitleAr: 'معايرة آلات', projectTitleEn: 'Machine Calibration' },
      { id: 'r3', clientName: 'كريم الجبوري', clientCompany: 'مجموعة الصناعات', rating: 5, date: '2025-07', commentAr: 'أفضل فني تعاملنا معه', commentEn: 'Best technician we have worked with', projectTitleAr: 'تركيب مضخات', projectTitleEn: 'Pump Installation' },
    ],
    packages: [
      { tier: 'basic', price: 100, features: [{ textAr: 'فحص معدات واحد', textEn: '1 equipment inspection', included: true }, { textAr: 'تقرير مفصل', textEn: 'Detailed report', included: true }, { textAr: 'قطع غيار', textEn: 'Spare parts', included: false }], deliveryDays: 2, revisions: 0 },
      { tier: 'standard', price: 250, features: [{ textAr: 'صيانة وقائية', textEn: 'Preventive maintenance', included: true }, { textAr: 'تقرير + توصيات', textEn: 'Report + recommendations', included: true }, { textAr: 'قطع غيار أساسية', textEn: 'Basic spare parts', included: true }], deliveryDays: 3, revisions: 1 },
      { tier: 'premium', price: 500, features: [{ textAr: 'صيانة شاملة', textEn: 'Full maintenance', included: true }, { textAr: 'قطع غيار كاملة', textEn: 'Full spare parts', included: true }, { textAr: 'ضمان 30 يوم', textEn: '30-day warranty', included: true }], deliveryDays: 5, revisions: 2 },
    ],
    workTools: ['AutoCAD', 'PLC', 'Thermal Camera', 'Vibration Meter'],
    trust: { identity: true, bank: true, phone: true, address: true, certs: false },
  },
  {
    id: 'f3',
    name: 'Noor The Creative',
    titleAr: 'متخصصة هوية بصرية',
    titleEn: 'Brand Identity Specialist',
    taglineAr: 'أصمم هويات بصرية تروي قصة علامتك التجارية',
    taglineEn: 'I design visual identities that tell your brand story',
    bioAr: 'مصممة جرافيك ومتخصصة هوية بصرية بخبرة 6 سنوات في مساعدة الشركات العراقية على بناء حضور بصري مميز. أجمع بين الجماليات الحديثة والعناصر الثقافية العراقية لإنشاء علامات تجارية لا تُنسى.',
    bioEn: 'Graphic designer and brand identity specialist with 6 years helping Iraqi businesses build distinctive visual presence. I blend modern aesthetics with Iraqi cultural elements to create unforgettable brands.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    locationAr: 'بغداد، العراق',
    locationEn: 'Baghdad, Iraq',
    rating: 4.8,
    projectCount: 31,
    hourlyRate: 35,
    projectRate: 300,
    rateType: 'project',
    availability: 'available',
    verified: true,
    online: true,
    responseTimeAr: 'يرد خلال ساعة',
    responseTimeEn: 'Replies within 1 hr',
    acceptanceRate: 88,
    memberSince: 'يناير 2022',
    lastActive: 'منذ 5 دقائق',
    stats: { completedProjects: 31, avgRating: 4.8, repeatClients: 72, avgDeliveryDays: 7, totalEarned: '$15k+' },
    services: [
      { icon: '🎨', titleAr: 'تصميم هوية بصرية', titleEn: 'Brand Identity Design', descAr: 'شعار + ألوان + خطوط + دليل', descEn: 'Logo + colors + typography + guide', startingPrice: 300 },
      { icon: '📱', titleAr: 'تصميم واجهات تطبيقات', titleEn: 'App UI/UX Design', descAr: 'تصميم واجهات حديثة وسهلة', descEn: 'Modern, intuitive interface design', startingPrice: 200 },
      { icon: '🖼', titleAr: 'تصميم مواد تسويقية', titleEn: 'Marketing Materials', descAr: 'بروشورات، بوسترات، سوشيال ميديا', descEn: 'Brochures, posters, social media', startingPrice: 80 },
    ],
    portfolio: [
      { id: 'p1', titleAr: 'هوية مطعم دجلة', titleEn: 'Dijlah Restaurant Branding', categoryAr: 'هوية بصرية', categoryEn: 'Brand Identity', clientName: 'مطعم دجلة', image: 'https://images.unsplash.com/photo-1626785774573-4b799314346d?q=80&w=600', descriptionAr: 'هوية بصرية كاملة لمطعم عراقي فاخر', descriptionEn: 'Complete visual identity for upscale Iraqi restaurant', tools: ['Illustrator', 'Photoshop', 'Figma'], outcomeAr: 'زيادة الوعي بالعلامة 60%', outcomeEn: '60% brand awareness increase', testimonialAr: 'تصميم يعكس روح المطعم بامتياز', testimonialEn: 'Design perfectly captures our restaurant spirit', testimonialAuthor: 'مالك المطعم' },
      { id: 'p2', titleAr: 'تطبيق توصيل طعام', titleEn: 'Food Delivery App UI', categoryAr: 'واجهات', categoryEn: 'UI/UX', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600', descriptionAr: 'تصميم واجهات تطبيق توصيل عراقي', descriptionEn: 'UI design for Iraqi food delivery app', tools: ['Figma', 'Prototyping'], outcomeAr: 'تقييم 4.8 في المتجر', outcomeEn: '4.8 app store rating' },
      { id: 'p3', titleAr: 'حملة تسويقية رمضان', titleEn: 'Ramadan Marketing Campaign', categoryAr: 'تسويق', categoryEn: 'Marketing', clientName: 'سوبرماركت النور', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=600', descriptionAr: 'مواد تسويقية لحملة رمضان', descriptionEn: 'Marketing materials for Ramadan campaign', tools: ['Photoshop', 'Canva'], outcomeAr: 'زيادة المبيعات 35%', outcomeEn: '35% sales increase' },
      { id: 'p4', titleAr: 'هوية عيادة طبية', titleEn: 'Medical Clinic Identity', categoryAr: 'هوية بصرية', categoryEn: 'Brand Identity', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600', descriptionAr: 'هوية بصرية لعيادة طبية حديثة', descriptionEn: 'Visual identity for modern medical clinic', tools: ['Illustrator', 'InDesign'], outcomeAr: 'ثقة المرضى ارتفعت 45%', outcomeEn: '45% patient trust increase' },
    ],
    experience: [
      { id: 'e1', companyAr: 'استوديو نور للتصميم', companyEn: 'Noor Design Studio', titleAr: 'مصممة هوية بصرية', titleEn: 'Brand Identity Designer', startDate: '2022-03', isCurrent: true, type: 'freelance', bulletsAr: ['تصميم 25+ هوية بصرية', 'إدارة مشاريع متعددة', 'بناء قاعدة عملاء دولية'], bulletsEn: ['Designed 25+ brand identities', 'Managed multiple projects', 'Built international client base'], skills: ['Branding', 'Illustrator', 'Figma'] },
      { id: 'e2', companyAr: 'وكالة الإبداع بغداد', companyEn: 'Baghdad Creative Agency', titleAr: 'مصممة جرافيك', titleEn: 'Graphic Designer', startDate: '2019-01', endDate: '2022-02', type: 'full_time', bulletsAr: ['تصميم حملات إعلانية', 'إنتاج مواد مطبوعة', 'التعاون مع فرق التسويق'], bulletsEn: ['Designed ad campaigns', 'Produced print materials', 'Collaborated with marketing teams'], skills: ['Photoshop', 'InDesign'] },
    ],
    education: [{ id: 'ed1', degreeAr: 'بكالوريوس', degreeEn: "Bachelor's", fieldAr: 'فنون جميلة', fieldEn: 'Fine Arts', institutionAr: 'جامعة بغداد', institutionEn: 'University of Baghdad', year: 2018, gpa: '3.8' }],
    skillCategories: [
      { nameAr: 'تصميم', nameEn: 'Design', icon: '🎨', skills: [{ name: 'Brand Identity', level: 95 }, { name: 'Logo Design', level: 92 }, { name: 'Typography', level: 88 }, { name: 'Color Theory', level: 90 }] },
      { nameAr: 'أدوات', nameEn: 'Tools', icon: '🖥', skills: [{ name: 'Adobe Illustrator', level: 95 }, { name: 'Photoshop', level: 90 }, { name: 'Figma', level: 85 }] },
    ],
    coreSkills: [
      { categoryAr: 'تصميم', categoryEn: 'Design', skills: ['Branding', 'Logo Design', 'Typography', 'Illustration'] },
      { categoryAr: 'رقمي', categoryEn: 'Digital', skills: ['UI/UX', 'Social Media', 'Web Graphics'] },
    ],
    certifications: [
      { id: 'c1', nameAr: 'Adobe Certified Expert', nameEn: 'Adobe Certified Expert', issuerAr: 'Adobe', issuerEn: 'Adobe', year: 2020, verified: true },
      { id: 'c2', nameAr: 'تصميم هوية بصرية', nameEn: 'Brand Identity Design', issuerAr: 'أكاديمية يوكان', issuerEn: 'UCAN Academy', year: 2024, verified: true },
    ],
    languages: [
      { nameAr: 'العربية', nameEn: 'Arabic', levelAr: 'لغة أم', levelEn: 'Native' },
      { nameAr: 'الإنجليزية', nameEn: 'English', levelAr: 'متقدم', levelEn: 'Advanced' },
    ],
    reviews: [
      { id: 'r1', clientName: 'علي الحسيني', clientCompany: 'مطعم دجلة', rating: 5, date: '2025-12', commentAr: 'هوية بصرية رائعة تعكس هويتنا', commentEn: 'Amazing identity that reflects who we are', projectTitleAr: 'هوية مطعم', projectTitleEn: 'Restaurant Branding' },
      { id: 'r2', clientName: 'ليلى كريم', clientCompany: 'تطبيق طلباتي', rating: 5, date: '2025-10', commentAr: 'واجهات جميلة وسهلة الاستخدام', commentEn: 'Beautiful and easy-to-use interfaces', projectTitleAr: 'تصميم تطبيق', projectTitleEn: 'App Design' },
      { id: 'r3', clientName: 'محمد العبيدي', clientCompany: 'عيادة الشفاء', rating: 4, date: '2025-08', commentAr: 'عمل احترافي ومتقن', commentEn: 'Professional and polished work', projectTitleAr: 'هوية عيادة', projectTitleEn: 'Clinic Identity' },
    ],
    packages: [
      { tier: 'basic', price: 150, features: [{ textAr: 'شعار واحد', textEn: '1 logo concept', included: true }, { textAr: '3 تعديلات', textEn: '3 revisions', included: true }, { textAr: 'دليل هوية', textEn: 'Brand guide', included: false }], deliveryDays: 5, revisions: 3 },
      { tier: 'standard', price: 300, features: [{ textAr: '3 مفاهيم شعار', textEn: '3 logo concepts', included: true }, { textAr: 'دليل هوية', textEn: 'Brand guide', included: true }, { textAr: 'بطاقة عمل', textEn: 'Business card', included: true }], deliveryDays: 7, revisions: 5 },
      { tier: 'premium', price: 600, features: [{ textAr: 'هوية كاملة', textEn: 'Full identity', included: true }, { textAr: 'مواد تسويقية', textEn: 'Marketing materials', included: true }, { textAr: 'دعم 30 يوم', textEn: '30-day support', included: true }], deliveryDays: 14, revisions: 10 },
    ],
    workTools: ['Figma', 'Illustrator', 'Photoshop', 'InDesign', 'Canva'],
    trust: { identity: true, bank: true, phone: true, address: true, certs: true },
  },
  {
    id: 'f2',
    name: 'Ahmed Codes',
    titleAr: 'مطور Full Stack',
    titleEn: 'Full Stack Developer',
    taglineAr: 'أبني تطبيقات ويب قابلة للتوسع للشركات الناشئة',
    taglineEn: 'I build scalable web apps for startups',
    bioAr: 'مطور Full Stack بخبرة 7 سنوات في React و Node.js والبنية السحابية. أساعد الشركات العراقية والإقليمية على بناء منتجات رقمية عالية الجودة من الفكرة إلى الإطلاق. متخصص في تطبيقات SaaS والتجارة الإلكترونية.',
    bioEn: 'Full Stack developer with 7 years in React, Node.js, and cloud infrastructure. I help Iraqi and regional companies build quality digital products from idea to launch, specializing in SaaS and e-commerce applications.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    locationAr: 'أربيل، العراق',
    locationEn: 'Erbil, Iraq',
    rating: 5.0,
    projectCount: 23,
    hourlyRate: 60,
    rateType: 'hourly',
    availability: 'busy',
    verified: true,
    online: false,
    responseTimeAr: 'يرد خلال 4 ساعات',
    responseTimeEn: 'Replies within 4 hrs',
    acceptanceRate: 75,
    memberSince: 'يونيو 2021',
    lastActive: 'منذ ساعتين',
    stats: { completedProjects: 23, avgRating: 5.0, repeatClients: 78, avgDeliveryDays: 14, totalEarned: '$28k+' },
    services: [
      { icon: '💻', titleAr: 'تطوير تطبيقات ويب', titleEn: 'Web App Development', descAr: 'React + Node.js تطبيقات كاملة', descEn: 'Full React + Node.js applications', startingPrice: 1500 },
      { icon: '☁️', titleAr: 'بنية سحابية', titleEn: 'Cloud Infrastructure', descAr: 'AWS/Azure نشر وإدارة', descEn: 'AWS/Azure deployment & management', startingPrice: 500 },
      { icon: '🛒', titleAr: 'متاجر إلكترونية', titleEn: 'E-Commerce Stores', descAr: 'متاجر كاملة مع دفع محلي', descEn: 'Full stores with local payment', startingPrice: 2000 },
    ],
    portfolio: [
      { id: 'p1', titleAr: 'منصة إدارة المخزون', titleEn: 'Inventory Management Platform', categoryAr: 'SaaS', categoryEn: 'SaaS', clientName: 'شركة الرافدين', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600', descriptionAr: 'منصة SaaS لإدارة المخزون متعددة الفروع', descriptionEn: 'Multi-branch SaaS inventory management platform', tools: ['React', 'Node.js', 'PostgreSQL', 'AWS'], outcomeAr: 'تقليل أخطاء المخزون 90%', outcomeEn: '90% inventory error reduction', testimonialAr: 'أحمد بنى منصة ممتازة', testimonialEn: 'Ahmed built an excellent platform', testimonialAuthor: 'مدير العمليات' },
      { id: 'p2', titleAr: 'متجر إلكتروني عراقي', titleEn: 'Iraqi E-Commerce Store', categoryAr: 'تجارة', categoryEn: 'E-Commerce', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600', descriptionAr: 'متجر إلكتروني مع دفع زين كاش', descriptionEn: 'E-commerce store with Zain Cash payment', tools: ['Next.js', 'Stripe', 'Zain Cash API'], outcomeAr: 'مبيعات $50k في الشهر الأول', outcomeEn: '$50k sales in first month' },
      { id: 'p3', titleAr: 'تطبيق حجز مواعيد', titleEn: 'Appointment Booking App', categoryAr: 'تطبيق', categoryEn: 'App', clientName: 'عيادات أربيل', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600', descriptionAr: 'تطبيق حجز مواعيد طبية', descriptionEn: 'Medical appointment booking application', tools: ['React Native', 'Firebase'], outcomeAr: '5000+ حجز شهرياً', outcomeEn: '5000+ monthly bookings' },
      { id: 'p4', titleAr: 'لوحة تحكم تحليلات', titleEn: 'Analytics Dashboard', categoryAr: 'تحليلات', categoryEn: 'Analytics', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600', descriptionAr: 'لوحة تحكم بيانات في الوقت الفعلي', descriptionEn: 'Real-time data analytics dashboard', tools: ['React', 'D3.js', 'WebSocket'], outcomeAr: 'قرارات أسرع بنسبة 50%', outcomeEn: '50% faster decision making' },
    ],
    experience: [
      { id: 'e1', companyAr: 'TechHub Erbil', companyEn: 'TechHub Erbil', titleAr: 'مطور Full Stack أول', titleEn: 'Senior Full Stack Developer', startDate: '2022-01', isCurrent: true, type: 'freelance', bulletsAr: ['قيادة 8 مشاريع تقنية', 'بناء فريق من 3 مطورين', 'اعتماد معمارية microservices'], bulletsEn: ['Led 8 technical projects', 'Built team of 3 developers', 'Adopted microservices architecture'], skills: ['React', 'Node.js', 'AWS', 'Docker'] },
      { id: 'e2', companyAr: 'Startup Baghdad', companyEn: 'Startup Baghdad', titleAr: 'مطور ويب', titleEn: 'Web Developer', startDate: '2018-03', endDate: '2021-12', type: 'full_time', bulletsAr: ['تطوير 5 تطبيقات ويب', 'تحسين الأداء 60%', 'تطبيق CI/CD'], bulletsEn: ['Developed 5 web applications', 'Improved performance 60%', 'Implemented CI/CD'], skills: ['JavaScript', 'MongoDB', 'Express'] },
    ],
    education: [{ id: 'ed1', degreeAr: 'بكالوريوس', degreeEn: "Bachelor's", fieldAr: 'علوم حاسوب', fieldEn: 'Computer Science', institutionAr: 'جامعة صلاح الدين', institutionEn: 'Salahaddin University', year: 2017, gpa: '3.9' }],
    skillCategories: [
      { nameAr: 'واجهة أمامية', nameEn: 'Frontend', icon: '⚛️', skills: [{ name: 'React', level: 95 }, { name: 'TypeScript', level: 90 }, { name: 'Next.js', level: 88 }, { name: 'TailwindCSS', level: 92 }] },
      { nameAr: 'خلفية', nameEn: 'Backend', icon: '🖥', skills: [{ name: 'Node.js', level: 93 }, { name: 'PostgreSQL', level: 85 }, { name: 'GraphQL', level: 80 }, { name: 'Redis', level: 78 }] },
      { nameAr: 'سحابة', nameEn: 'Cloud', icon: '☁️', skills: [{ name: 'AWS', level: 85 }, { name: 'Docker', level: 82 }, { name: 'CI/CD', level: 80 }] },
    ],
    coreSkills: [
      { categoryAr: 'واجهة', categoryEn: 'Frontend', skills: ['React', 'TypeScript', 'Next.js', 'TailwindCSS'] },
      { categoryAr: 'خلفية', categoryEn: 'Backend', skills: ['Node.js', 'PostgreSQL', 'GraphQL', 'REST APIs'] },
      { categoryAr: 'سحابة', categoryEn: 'Cloud', skills: ['AWS', 'Docker', 'CI/CD'] },
    ],
    certifications: [
      { id: 'c1', nameAr: 'AWS Solutions Architect', nameEn: 'AWS Solutions Architect', issuerAr: 'Amazon', issuerEn: 'Amazon', year: 2023, verified: true },
      { id: 'c2', nameAr: 'React Advanced', nameEn: 'React Advanced', issuerAr: 'أكاديمية يوكان', issuerEn: 'UCAN Academy', year: 2024, verified: true },
    ],
    languages: [
      { nameAr: 'العربية', nameEn: 'Arabic', levelAr: 'لغة أم', levelEn: 'Native' },
      { nameAr: 'الإنجليزية', nameEn: 'English', levelAr: 'متقدم', levelEn: 'Advanced' },
      { nameAr: 'الكردية', nameEn: 'Kurdish', levelAr: 'متوسط', levelEn: 'Intermediate' },
    ],
    reviews: [
      { id: 'r1', clientName: 'حسن البياتي', clientCompany: 'شركة الرافدين', rating: 5, date: '2025-12', commentAr: 'مطور استثنائي، أنجز المشروع قبل الموعد', commentEn: 'Exceptional developer, delivered ahead of schedule', projectTitleAr: 'منصة مخزون', projectTitleEn: 'Inventory Platform' },
      { id: 'r2', clientName: 'نور الهاشمي', clientCompany: 'متجر بغداد', rating: 5, date: '2025-11', commentAr: 'متجر إلكتروني ممتاز', commentEn: 'Excellent e-commerce store', projectTitleAr: 'متجر إلكتروني', projectTitleEn: 'E-Commerce Store' },
      { id: 'r3', clientName: 'رامي صالح', clientCompany: 'عيادات أربيل', rating: 5, date: '2025-09', commentAr: 'تطبيق سلس وسريع', commentEn: 'Smooth and fast application', projectTitleAr: 'تطبيق حجز', projectTitleEn: 'Booking App' },
    ],
    packages: [
      { tier: 'basic', price: 500, features: [{ textAr: 'صفحة هبوط', textEn: 'Landing page', included: true }, { textAr: 'تصميم متجاوب', textEn: 'Responsive design', included: true }, { textAr: 'لوحة تحكم', textEn: 'Admin panel', included: false }], deliveryDays: 7, revisions: 2 },
      { tier: 'standard', price: 1500, features: [{ textAr: 'تطبيق ويب كامل', textEn: 'Full web app', included: true }, { textAr: 'لوحة تحكم', textEn: 'Admin panel', included: true }, { textAr: 'نشر سحابي', textEn: 'Cloud deployment', included: true }], deliveryDays: 21, revisions: 5 },
      { tier: 'premium', price: 3500, features: [{ textAr: 'تطبيق + موبايل', textEn: 'Web + mobile app', included: true }, { textAr: 'بنية سحابية', textEn: 'Cloud infrastructure', included: true }, { textAr: 'دعم 60 يوم', textEn: '60-day support', included: true }], deliveryDays: 45, revisions: 10 },
    ],
    workTools: ['VS Code', 'Figma', 'GitHub', 'Docker', 'Postman'],
    trust: { identity: true, bank: true, phone: true, address: false, certs: true },
  },
  {
    id: 'f1',
    name: 'Sarah Al-Baghdadi',
    titleAr: 'مصممة معمارية أولى',
    titleEn: 'Senior Architectural Designer',
    taglineAr: 'تصاميم معمارية مستدامة تجمع بين الحداثة والتراث العراقي',
    taglineEn: 'Sustainable architecture blending modernity with Iraqi heritage',
    bioAr: 'مصممة معمارية أولى بخبرة 8+ سنوات في التخطيط الحضري المستدام والعمارة الإسلامية الحديثة. أقود مشاريع سكنية وتجارية في بغداد وأربيل، مع التركيز على الحفاظ الثقافي والكفاءة الطاقية.',
    bioEn: 'Senior architectural designer with 8+ years in sustainable urban planning and modern Islamic architecture. I lead residential and commercial projects in Baghdad and Erbil, focusing on cultural preservation and energy efficiency.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
    locationAr: 'بغداد، العراق',
    locationEn: 'Baghdad, Iraq',
    rating: 4.9,
    projectCount: 23,
    hourlyRate: 45,
    rateType: 'hourly',
    availability: 'available',
    verified: true,
    online: true,
    responseTimeAr: 'يرد خلال ساعتين',
    responseTimeEn: 'Replies within 2 hrs',
    acceptanceRate: 85,
    memberSince: 'أغسطس 2021',
    lastActive: 'منذ 10 دقائق',
    stats: { completedProjects: 23, avgRating: 4.9, repeatClients: 78, avgDeliveryDays: 5, totalEarned: '$12k+' },
    services: [
      { icon: '🏛', titleAr: 'تصميم معماري', titleEn: 'Architectural Design', descAr: 'مخططات ومخططات ثلاثية الأبعاد', descEn: 'Plans and 3D visualizations', startingPrice: 500 },
      { icon: '🏠', titleAr: 'تصميم داخلي', titleEn: 'Interior Design', descAr: 'تصاميم داخلية فاخرة ومستدامة', descEn: 'Luxury sustainable interior designs', startingPrice: 350 },
      { icon: '📐', titleAr: 'تخطيط حضري', titleEn: 'Urban Planning', descAr: 'مخططات تطوير حضري', descEn: 'Urban development master plans', startingPrice: 800 },
    ],
    portfolio: [
      { id: 'p1', titleAr: 'مجمع سكني الكرادة', titleEn: 'Karrada Residential Complex', categoryAr: 'سكني', categoryEn: 'Residential', clientName: 'مجموعة بغداد العقارية', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600', descriptionAr: 'مجمع سكني فاخر 120 وحدة', descriptionEn: 'Luxury residential complex with 120 units', tools: ['Revit', 'AutoCAD', '3ds Max'], outcomeAr: 'بيع 80% خلال 6 أشهر', outcomeEn: '80% sold within 6 months', testimonialAr: 'تصميم يعكس روح بغداد', testimonialEn: 'Design that captures the spirit of Baghdad', testimonialAuthor: 'مدير المشروع' },
      { id: 'p2', titleAr: 'مقر شركة تقنية', titleEn: 'Tech Company HQ', categoryAr: 'تجاري', categoryEn: 'Commercial', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600', descriptionAr: 'مقر مكاتب حديث بتصميم مستدام', descriptionEn: 'Modern sustainable office headquarters', tools: ['Revit', 'SketchUp'], outcomeAr: 'توفير طاقة 35%', outcomeEn: '35% energy savings' },
      { id: 'p3', titleAr: 'فيلا عائلية أربيل', titleEn: 'Erbil Family Villa', categoryAr: 'سكني', categoryEn: 'Residential', clientName: 'عائلة كردستان', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=600', descriptionAr: 'فيلا فاخرة بتصميم معاصر', descriptionEn: 'Luxury villa with contemporary design', tools: ['AutoCAD', 'Lumion'], outcomeAr: 'تقييم 5 نجوم من العميل', outcomeEn: '5-star client rating' },
      { id: 'p4', titleAr: 'مركز ثقافي بغداد', titleEn: 'Baghdad Cultural Center', categoryAr: 'ثقافي', categoryEn: 'Cultural', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=600', descriptionAr: 'مركز ثقافي يجمع التراث والحداثة', descriptionEn: 'Cultural center blending heritage and modernity', tools: ['Revit', 'Rhino'], outcomeAr: 'فوز بجائزة التصميم العراقي', outcomeEn: 'Won Iraqi Design Award' },
    ],
    experience: [
      { id: 'e1', companyAr: 'مجموعة بغداد الحضرية', companyEn: 'Baghdad Urban Construction Group', titleAr: 'مهندسة معمارية رئيسية', titleEn: 'Lead Architect', startDate: '2021-03', isCurrent: true, type: 'full_time', bulletsAr: ['قيادة مخططات معمارية لمكاتب حكومية', 'إدارة فريق 6 مساعدين', 'تنسيق مع الموردين والمقاولين'], bulletsEn: ['Led architectural schematics for government offices', 'Managed team of 6 assistants', 'Coordinated with suppliers and contractors'], skills: ['Revit', 'AutoCAD', 'Project Management'] },
      { id: 'e2', companyAr: 'أفق أربيل للمقاولات', companyEn: 'Erbil Horizons Contracting', titleAr: 'استشارية معمارية', titleEn: 'Architectural Consultant', startDate: '2018-06', endDate: '2021-02', type: 'contract', bulletsAr: ['تصاميم داخلية للمشاريع السكنية', 'تدقيق امتثال السلامة', 'إنجاز الموافقات 15% أسرع'], bulletsEn: ['Interior layouts for residential projects', 'Safety compliance audits', 'Approvals 15% ahead of schedule'], skills: ['Interior Design', 'HSE'] },
    ],
    education: [{ id: 'ed1', degreeAr: 'بكالوريوس', degreeEn: "Bachelor's", fieldAr: 'هندسة معمارية', fieldEn: 'Architectural Engineering', institutionAr: 'جامعة بغداد', institutionEn: 'University of Baghdad', year: 2018, gpa: '3.7' }],
    skillCategories: [
      { nameAr: 'تصميم', nameEn: 'Design', icon: '📐', skills: [{ name: 'AutoCAD', level: 95 }, { name: 'Revit', level: 92 }, { name: '3D Modeling', level: 88 }, { name: 'SketchUp', level: 85 }] },
      { nameAr: 'إدارة', nameEn: 'Management', icon: '📋', skills: [{ name: 'Project Management', level: 85 }, { name: 'HSE Compliance', level: 80 }, { name: 'Client Relations', level: 90 }] },
    ],
    coreSkills: [
      { categoryAr: 'تصميم', categoryEn: 'Design', skills: ['AutoCAD', 'Revit', '3D Modeling', 'Interior Design'] },
      { categoryAr: 'هندسة', categoryEn: 'Engineering', skills: ['Structural Planning', 'HSE', 'Sustainability'] },
    ],
    certifications: [
      { id: 'c1', nameAr: 'شهادة Revit المتقدمة', nameEn: 'Advanced Revit Certification', issuerAr: 'Autodesk', issuerEn: 'Autodesk', year: 2019, verified: true },
      { id: 'c2', nameAr: 'إعادة الإعمار المكاني', nameEn: 'Spatial Reconstruction Specialist', issuerAr: 'أكاديمية يوكان', issuerEn: 'UCAN Academy', year: 2024, verified: true },
      { id: 'c3', nameAr: 'LEED Green Associate', nameEn: 'LEED Green Associate', issuerAr: 'USGBC', issuerEn: 'USGBC', year: 2022, verified: false },
    ],
    languages: [
      { nameAr: 'العربية', nameEn: 'Arabic', levelAr: 'لغة أم', levelEn: 'Native' },
      { nameAr: 'الإنجليزية', nameEn: 'English', levelAr: 'متقدم', levelEn: 'Advanced' },
      { nameAr: 'الكردية', nameEn: 'Kurdish', levelAr: 'متوسط', levelEn: 'Intermediate' },
    ],
    reviews: [
      { id: 'r1', clientName: 'عمر الفياض', clientCompany: 'مجموعة بغداد العقارية', rating: 5, date: '2025-12', commentAr: 'تصميم استثنائي يعكس هوية المشروع', commentEn: 'Exceptional design reflecting project identity', projectTitleAr: 'مجمع الكرادة', projectTitleEn: 'Karrada Complex' },
      { id: 'r2', clientName: 'دينا الحكيم', clientCompany: 'TechHub Iraq', rating: 5, date: '2025-10', commentAr: 'مقر مكاتب عصري ومستدام', commentEn: 'Modern and sustainable office HQ', projectTitleAr: 'مقر تقني', projectTitleEn: 'Tech HQ' },
      { id: 'r3', clientName: 'كريم أحمد', clientCompany: 'عائلة كردستان', rating: 4, date: '2025-08', commentAr: 'فيلا جميلة وتنفيذ دقيق', commentEn: 'Beautiful villa with precise execution', projectTitleAr: 'فيلا أربيل', projectTitleEn: 'Erbil Villa' },
    ],
    packages: [
      { tier: 'basic', price: 300, features: [{ textAr: 'مخطط أرضي', textEn: 'Floor plan', included: true }, { textAr: 'واجهات 2D', textEn: '2D elevations', included: true }, { textAr: 'تصور 3D', textEn: '3D visualization', included: false }], deliveryDays: 7, revisions: 2 },
      { tier: 'standard', price: 600, features: [{ textAr: 'مخططات كاملة', textEn: 'Full plans', included: true }, { textAr: 'تصور 3D', textEn: '3D visualization', included: true }, { textAr: 'مواصفات فنية', textEn: 'Technical specs', included: true }], deliveryDays: 14, revisions: 4 },
      { tier: 'premium', price: 1200, features: [{ textAr: 'تصميم شامل', textEn: 'Full design package', included: true }, { textAr: 'إشراف تنفيذ', textEn: 'Construction supervision', included: true }, { textAr: 'دعم 90 يوم', textEn: '90-day support', included: true }], deliveryDays: 30, revisions: 8 },
    ],
    workTools: ['AutoCAD', 'Revit', 'SketchUp', '3ds Max', 'Lumion'],
    trust: { identity: true, bank: true, phone: true, address: true, certs: true },
  },
];

export function getFreelancerById(id: string): FreelancerProfile | undefined {
  return MOCK_FREELANCER_PROFILES.find((f) => f.id === id);
}
