export const mockCompany = {
  id: "comp-001",
  name: { ar: "مجموعة دجلة للضيافة", en: "Dijlah Hospitality Group" },
  industry: { ar: "الضيافة والفنادق", en: "Hospitality & Hotels" },
  size: { ar: "200-500 موظف", en: "200-500 Employees" },
  founded: 2012,
  location: { ar: "بغداد، العراق", en: "Baghdad, Iraq" },
  website: "https://dijlah.iq",
  description: { 
    ar: "مجموعة دجلة للضيافة هي الرائدة في تقديم تجارب استثنائية في قطاع الضيافة. منذ تأسيسنا في 2012، قمنا ببناء سمعة طيبة في توفير خدمات فندقية ومطاعم فاخرة في جميع أنحاء العراق. نحن نؤمن بأن موظفينا هم سر نجاحنا، لذا نسعى دائماً لتوفير بيئة عمل محفزة وممتعة.", 
    en: "Dijlah Hospitality Group is a leader in providing exceptional experiences in the hospitality sector. Since our establishment in 2012, we have built a reputation for providing luxury hotel and restaurant services across Iraq. We believe our employees are the secret to our success, which is why we always strive to provide a stimulating and enjoyable work environment." 
  },
  logo: null, // initials fallback
  coverImage: null, // gradient fallback
  isVerified: true,
  stats: { openJobs: 7, followers: 342, employees: 280 },
  whyUs: [
    {
      icon: "🚀",
      title: { ar: "بيئة عمل ديناميكية", en: "Dynamic Work Environment" },
      description: { ar: "نحن نؤمن بالابتكار والنمو المستمر.", en: "We believe in innovation and continuous growth." }
    },
    {
      icon: "💰",
      title: { ar: "رواتب تنافسية", en: "Competitive Salaries" },
      description: { ar: "نقدم تعويضات ومزايا تنافسية.", en: "We offer competitive compensation and benefits." }
    },
    {
      icon: "📈",
      title: { ar: "مسار مهني واضح", en: "Clear Career Path" },
      description: { ar: "ندعم تطورك المهني من خلال التدريب.", en: "We support your professional development through training." }
    }
  ],
  team: [
    { name: "أحمد علي", role: "مدير عام", department: "الإدارة", avatar: null },
    { name: "سارة حسن", role: "مديرة الموارد البشرية", department: "الموارد البشرية", avatar: null },
    { name: "خالد محمد", role: "طاهي رئيسي", department: "المطبخ", avatar: null },
  ],
  reviews: [
    {
      reviewer: "Anonymous",
      type: { ar: "موظف حالي", en: "Current Employee" },
      role: "طاهي",
      rating: 5,
      date: { ar: "مارس 2026", en: "March 2026" },
      pros: "بيئة عمل ممتازة ورواتب جيدة.",
      cons: "ساعات العمل طويلة أحياناً.",
      helpful: { up: 12, down: 2 }
    }
  ],
  timeline: [
    { year: 2012, event: { ar: "تأسيس المجموعة", en: "Group Establishment" }, description: { ar: "انطلاق أول فندق لنا في بغداد.", en: "Launch of our first hotel in Baghdad." } }
  ],
  values: [
    { icon: "🤝", title: { ar: "النزاهة", en: "Integrity" }, description: { ar: "نعمل بشفافية عالية.", en: "We work with high transparency." } }
  ],
  verification: {
    identity: true,
    documents: true,
    address: true,
    premium: false
  },
  hiringStats: {
    avgResponseDays: 2,
    acceptanceRate: 15,
    totalHires: 24
  }
};
