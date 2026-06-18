import { Course } from '../../types/training';

export const mockCourses: Course[] = [
  {
    id: 'course-1',
    title: {
      en: 'Modern Web Development with Next.js',
      ar: 'تحت المجهر: تطوير الويب الحديث باستخدام Next.js'
    },
    category: 'Tech',
    instructor: {
      name: { en: 'Sarah Al-Majid', ar: 'سارة الماجد' },
      title: { en: 'Senior Frontend Engineer', ar: 'مهندسة واجهات أمامية أولى' },
      avatarUrl: 'https://i.pravatar.cc/150?u=sarah'
    },
    description: {
      en: 'Learn to build modern, fast, and scalable web applications using Next.js, React, and Tailwind CSS. Perfect for absolute beginners and intermediate developers looking to upgrade their skills.',
      ar: 'تعلم كيفية بناء تطبيقات ويب حديثة وسريعة وقابلة للتوسع باستخدام Next.js و React و Tailwind CSS. مثالية للمبتدئين والمطورين ذوي المستوى المتوسط لترقية مهاراتهم.'
    },
    thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 0, // Free
    rating: 4.8,
    enrolledCount: 3420,
    durationMinutes: 280,
    skillTags: ['React', 'Next.js', 'Tailwind', 'TypeScript'],
    curriculum: [
      {
        id: 'mod-1',
        title: { en: 'Introduction to Next.js', ar: 'مقدمة في تقنية Next.js' },
        lessons: [
          { id: 'l-1-1', title: { en: 'Why Next.js?', ar: 'لماذا نستخدم Next.js؟' }, type: 'video', durationMinutes: 15 },
          { id: 'l-1-2', title: { en: 'Setting up your environment', ar: 'تهيئة بيئة العمل والتطوير' }, type: 'reading', durationMinutes: 10 },
          { id: 'l-1-3', title: { en: 'Folder structure explained', ar: 'شرح الهيكل البرمجي للمجلدات' }, type: 'video', durationMinutes: 20 },
          { id: 'l-1-4', title: { en: 'Module 1 Quiz', ar: 'اختبار الوحدة الأولى الفوري' }, type: 'quiz', durationMinutes: 5 }
        ]
      },
      {
        id: 'mod-2',
        title: { en: 'Routing & Pages', ar: 'إدارة المسارات والصفحات' },
        lessons: [
          { id: 'l-2-1', title: { en: 'App Router basics', ar: 'أساسيات نظام توجيه التطبيق' }, type: 'video', durationMinutes: 25 },
          { id: 'l-2-2', title: { en: 'Dynamic Routes', ar: 'المسارات الديناميكية المتغيرة' }, type: 'video', durationMinutes: 30 }
        ]
      }
    ]
  },
  {
    id: 'course-2',
    title: {
      en: 'Advanced Construction Management',
      ar: 'إدارة المشروعات الإنشائية المتقدمة'
    },
    category: 'Construction',
    instructor: {
      name: { en: 'Ahmed Tariq', ar: 'أحمد طارق' },
      title: { en: 'Head of Civil Engineering, Basra Construction Co.', ar: 'رئيس الهندسة المدنية، شركة إنشاءات البصرة' },
      avatarUrl: 'https://i.pravatar.cc/150?u=ahmed'
    },
    description: {
      en: 'Master the principles of managing large-scale construction projects in the MENA region. Covers risk management, supply chain logistics, and health & safety compliance.',
      ar: 'احترف مبادئ إدارة مشاريع البناء الضخمة في منطقة الشرق الأوسط وشمال إفريقيا. تشمل إدارة المخاطر، واللوجستيات، والامتثال لمعايير الصحة والسلامة.'
    },
    thumbnailUrl: 'https://images.unsplash.com/photo-1541888081180-87a32fd9de36?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 150,
    rating: 4.6,
    enrolledCount: 1205,
    durationMinutes: 450,
    skillTags: ['Project Management', 'Safety', 'Logistics'],
    curriculum: [
      {
        id: 'c2-mod-1',
        title: { en: 'Site Safety Foundations', ar: 'أساسيات السلامة العامة في مواقع البناء' },
        lessons: [
          { id: 'c2-l-1', title: { en: 'OSHA Standards Overview', ar: 'نظرة عامة على معايير الأوشا (OSHA)' }, type: 'video', durationMinutes: 45 },
          { id: 'c2-l-2', title: { en: 'Safety Protocol Quiz', ar: 'اختبار بروتوكول وإجراءات السلامة' }, type: 'quiz', durationMinutes: 15 }
        ]
      }
    ]
  },
  {
    id: 'course-3',
    title: {
      en: 'Digital Marketing Fundamentals',
      ar: 'أساسيات التسويق الرقمي الحديث'
    },
    category: 'Marketing',
    instructor: {
      name: { en: 'Layla Hussein', ar: 'ليلى حسين' },
      title: { en: 'Marketing Director', ar: 'مديرة قطاع التسويق الرقمي' },
      avatarUrl: 'https://i.pravatar.cc/150?u=layla'
    },
    description: {
      en: 'A comprehensive guide to digital marketing covering SEO, Social Media, and Performance Marketing.',
      ar: 'دليل شامل لكل ما يخص التسويق الرقمي متضمناً تحسين محركات البحث، شبكات التواصل الاجتماعي، وفنون إدارة الإعلانات المدفوعة.'
    },
    thumbnailUrl: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 49,
    rating: 4.9,
    enrolledCount: 5600,
    durationMinutes: 180,
    skillTags: ['SEO', 'Social Media', 'Analytics'],
    curriculum: [
      {
        id: 'c3-mod-1',
        title: { en: 'SEO Basics', ar: 'أساسيات محرك البحث السيو (SEO)' },
        lessons: [
          { id: 'c3-l-1', title: { en: 'How Search Engines Work', ar: 'آلية عمل محركات البحث بالتفصيل' }, type: 'video', durationMinutes: 20 },
          { id: 'c3-l-2', title: { en: 'Keyword Research', ar: 'طرق البحث واستهداف الكلمات المفتاحية' }, type: 'reading', durationMinutes: 15 }
        ]
      }
    ]
  },
  {
    id: 'course-4',
    title: {
      en: 'Accounting for Small Businesses',
      ar: 'المحاسبة والمسك المالي للمشاريع الصغيرة'
    },
    category: 'Accounting',
    instructor: {
      name: { en: 'Omar Ali', ar: 'عمر علي' },
      title: { en: 'Certified Public Accountant', ar: 'محاسب قانوني معتمد' },
      avatarUrl: 'https://i.pravatar.cc/150?u=omar'
    },
    description: {
      en: 'Learn how to manage your business finances, read balance sheets, and prepare for tax season.',
      ar: 'تعلم كيفية إدارة الشؤون المالية لعملك وتدقيق الميزانيات العمومية والتحضير للضرائب والتقارير المالية بدقة.'
    },
    thumbnailUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 0,
    rating: 4.7,
    enrolledCount: 2100,
    durationMinutes: 150,
    skillTags: ['Bookkeeping', 'Excel', 'Taxes'],
    curriculum: [
      {
        id: 'c4-m1',
        title: { en: 'Accounting Basics', ar: 'أساسيات ومبادئ المحاسبة' },
        lessons: [
          { id: 'c4-l1', title: { en: 'Introduction to Accounting', ar: 'مقدمة تمهيدية للمسك المالي والقيود المزدوجة' }, type: 'video', durationMinutes: 10 }
        ]
      }
    ]
  },
  {
    id: 'course-5',
    title: {
      en: 'Commercial Catering Essentials',
      ar: 'أساسيات الطهي التجاري والضيافة الكبرى'
    },
    category: 'Catering',
    instructor: {
      name: { en: 'Chef Dina', ar: 'الشيف دينا' },
      title: { en: 'Executive Catering Chef', ar: 'شيف تنفيذي أول ومطورة طعام' },
      avatarUrl: 'https://i.pravatar.cc/150?u=dina'
    },
    description: {
      en: 'Scaling up your recipes for events, corporate parties, and commercial kitchens efficiently.',
      ar: 'الارتقاء بمستوى وصفاتك والتخطيط لتقديم الوجبات للمناسبات الكبرى ومطابخ الشركات بكفاءة متناهية.'
    },
    thumbnailUrl: 'https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 25,
    rating: 4.5,
    enrolledCount: 890,
    durationMinutes: 120,
    skillTags: ['Food Safety', 'Prep', 'Menu Planning'],
    curriculum: [
      {
        id: 'c5-m1',
        title: { en: 'Commercial Setup', ar: 'إجراءات تشغيل المطابخ الكبرى' },
        lessons: [
          { id: 'c5-l1', title: { en: 'Intro to Safety Standards', ar: 'مقدمة في معايير جودة الغذاء والسلامة العالمية' }, type: 'video', durationMinutes: 10 }
        ]
      }
    ]
  },
  {
    id: 'course-6',
    title: {
      en: 'Supply Chain & Logistics Management',
      ar: 'إدارة سلاسل الإمداد والخدمات اللوجستية'
    },
    category: 'Logistics',
    instructor: {
      name: { en: 'Zaid Hassan', ar: 'زيد حسن' },
      title: { en: 'Logistics Commander & Expert', ar: 'خبير لوجستي ومخطط نقل إمدادات' },
      avatarUrl: 'https://i.pravatar.cc/150?u=zaid'
    },
    description: {
      en: 'Modern logistics tracking, fleet management, international shipping rules, and supply chain optimization.',
      ar: 'أنظمة التتبع الحديثة، وإدارة الأساطيل البحرية والبرية، وقواعد الشحن الجمركي الدولي، وتحسين كفاءة موارد سلسلة التوريد.'
    },
    thumbnailUrl: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c1590a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 99,
    rating: 4.8,
    enrolledCount: 1500,
    durationMinutes: 300,
    skillTags: ['Fleet Management', 'Inventory', 'Import/Export'],
    curriculum: [
      {
        id: 'c6-m1',
        title: { en: 'Fundamentals of Logistics', ar: 'أركان ومرتكزات هندسة النقل واللوجستيك' },
        lessons: [
          { id: 'c6-l1', title: { en: 'Role of Warehouses', ar: 'دور المستودعات والمراكز اللوجستية في سلاسل الإمداد' }, type: 'video', durationMinutes: 10 }
        ]
      }
    ]
  },
  {
    id: 'course-7',
    title: {
      en: 'UI/UX Design Masterclass',
      ar: 'ماستر كلاس تصميم واجهات وتجربة المستخدم (UI/UX)'
    },
    category: 'Design',
    instructor: {
      name: { en: 'Amina Kareem', ar: 'أمينة كريم' },
      title: { en: 'Senior Product Designer', ar: 'مصممة منتجات رقمية محترفة' },
      avatarUrl: 'https://i.pravatar.cc/150?u=amina'
    },
    description: {
      en: 'Design beautiful, intuitive, and highly functional user interfaces using Figma and expert workflows.',
      ar: 'صمم واجهات مستخدم مذهلة وسهلة الاستخدام عبر برنامج فيغما الشهير محاكياً أحدث المعايير ومناهج دراسة تجربة المستخدم.'
    },
    thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 0,
    rating: 4.9,
    enrolledCount: 4200,
    durationMinutes: 400,
    skillTags: ['Figma', 'UX Research', 'Prototyping'],
    curriculum: [
      {
        id: 'c7-m1',
        title: { en: 'Design Foundations', ar: 'أركان التصميم البصري الرقمي' },
        lessons: [
          { id: 'c7-l1', title: { en: 'Figma Tooling Masterclass', ar: 'شرح أدوات Figma وبناء النماذج المرنة والأولية' }, type: 'video', durationMinutes: 10 }
        ]
      }
    ]
  }
];
