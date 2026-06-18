import { Course } from '../../types/training';

export const mockCourses: Course[] = [
  {
    id: 'course-1',
    title: 'Modern Web Development with Next.js',
    category: 'Tech',
    instructor: {
      name: 'Sarah Al-Majid',
      title: 'Senior Frontend Engineer',
      avatarUrl: 'https://i.pravatar.cc/150?u=sarah'
    },
    description: 'Learn to build modern, fast, and scalable web applications using Next.js, React, and Tailwind CSS. Perfect for absolute beginners and intermediate developers looking to upgrade their skills.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 0, // Free
    rating: 4.8,
    enrolledCount: 3420,
    durationMinutes: 280,
    skillTags: ['React', 'Next.js', 'Tailwind', 'TypeScript'],
    curriculum: [
      {
        id: 'mod-1',
        title: 'Introduction to Next.js',
        lessons: [
          { id: 'l-1-1', title: 'Why Next.js?', type: 'video', durationMinutes: 15 },
          { id: 'l-1-2', title: 'Setting up your environment', type: 'reading', durationMinutes: 10 },
          { id: 'l-1-3', title: 'Folder structure explained', type: 'video', durationMinutes: 20 },
          { id: 'l-1-4', title: 'Module 1 Quiz', type: 'quiz', durationMinutes: 5 }
        ]
      },
      {
        id: 'mod-2',
        title: 'Routing & Pages',
        lessons: [
          { id: 'l-2-1', title: 'App Router basics', type: 'video', durationMinutes: 25 },
          { id: 'l-2-2', title: 'Dynamic Routes', type: 'video', durationMinutes: 30 }
        ]
      }
    ]
  },
  {
    id: 'course-2',
    title: 'Advanced Construction Management',
    category: 'Construction',
    instructor: {
      name: 'Ahmed Tariq',
      title: 'Head of Civil Engineering, Basra Construction Co.',
      avatarUrl: 'https://i.pravatar.cc/150?u=ahmed'
    },
    description: 'Master the principles of managing large-scale construction projects in the MENA region. Covers risk management, supply chain logistics, and health & safety compliance.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541888081180-87a32fd9de36?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 150,
    rating: 4.6,
    enrolledCount: 1205,
    durationMinutes: 450,
    skillTags: ['Project Management', 'Safety', 'Logistics'],
    curriculum: [
      {
        id: 'c2-mod-1',
        title: 'Site Safety Foundations',
        lessons: [
          { id: 'c2-l-1', title: 'OSHA Standards Overview', type: 'video', durationMinutes: 45 },
          { id: 'c2-l-2', title: 'Safety Protocol Quiz', type: 'quiz', durationMinutes: 15 }
        ]
      }
    ]
  },
  {
    id: 'course-3',
    title: 'Digital Marketing Fundamentals',
    category: 'Marketing',
    instructor: {
      name: 'Layla Hussein',
      title: 'Marketing Director',
      avatarUrl: 'https://i.pravatar.cc/150?u=layla'
    },
    description: 'A comprehensive guide to digital marketing covering SEO, Social Media, and Performance Marketing.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 49,
    rating: 4.9,
    enrolledCount: 5600,
    durationMinutes: 180,
    skillTags: ['SEO', 'Social Media', 'Analytics'],
    curriculum: [
      {
        id: 'c3-mod-1',
        title: 'SEO Basics',
        lessons: [
          { id: 'c3-l-1', title: 'How Search Engines Work', type: 'video', durationMinutes: 20 },
          { id: 'c3-l-2', title: 'Keyword Research', type: 'reading', durationMinutes: 15 }
        ]
      }
    ]
  },
  {
    id: 'course-4',
    title: 'Accounting for Small Businesses',
    category: 'Accounting',
    instructor: { name: 'Omar Ali', title: 'CPA', avatarUrl: 'https://i.pravatar.cc/150?u=omar' },
    description: 'Learn how to manage your business finances, read balance sheets, and prepare for tax season.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 0,
    rating: 4.7,
    enrolledCount: 2100,
    durationMinutes: 150,
    skillTags: ['Bookkeeping', 'Excel', 'Taxes'],
    curriculum: [{ id: 'c4-m1', title: 'Basics', lessons: [{ id: 'c4-l1', title: 'Intro', type: 'video', durationMinutes: 10 }] }]
  },
  {
    id: 'course-5',
    title: 'Commercial Catering Essentials',
    category: 'Catering',
    instructor: { name: 'Chef Dina', title: 'Executive Chef' },
    description: 'Scaling up your recipes for events and commercial kitchens.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 25,
    rating: 4.5,
    enrolledCount: 890,
    durationMinutes: 120,
    skillTags: ['Food Safety', 'Prep', 'Menu Planning'],
    curriculum: [{ id: 'c5-m1', title: 'Basics', lessons: [{ id: 'c5-l1', title: 'Intro', type: 'video', durationMinutes: 10 }] }]
  },
  {
    id: 'course-6',
    title: 'Supply Chain & Logistics',
    category: 'Logistics',
    instructor: { name: 'Zaid Hassan', title: 'Logistics Commander' },
    description: 'Modern logistics tracking, fleet management, and supply chain optimization.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1586528116311-ad8ed7c1590a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 99,
    rating: 4.8,
    enrolledCount: 1500,
    durationMinutes: 300,
    skillTags: ['Fleet Management', 'Inventory', 'Import/Export'],
    curriculum: [{ id: 'c6-m1', title: 'Basics', lessons: [{ id: 'c6-l1', title: 'Intro', type: 'video', durationMinutes: 10 }] }]
  },
  {
    id: 'course-7',
    title: 'UI/UX Design Masterclass',
    category: 'Design',
    instructor: { name: 'Amina Kareem', title: 'Product Designer' },
    description: 'Design beautiful, usable interfaces using Figma.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 0,
    rating: 4.9,
    enrolledCount: 4200,
    durationMinutes: 400,
    skillTags: ['Figma', 'UX Research', 'Prototyping'],
    curriculum: [{ id: 'c7-m1', title: 'Basics', lessons: [{ id: 'c7-l1', title: 'Intro', type: 'video', durationMinutes: 10 }] }]
  },
  {
    id: 'course-8',
    title: 'Business Law in Iraq',
    category: 'Legal',
    instructor: { name: 'Mustafa Legal', title: 'Corporate Attorney' },
    description: 'Understanding corporate structures, contracts, and employment law.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 199,
    rating: 4.6,
    enrolledCount: 450,
    durationMinutes: 200,
    skillTags: ['Contracts', 'Corporate Law', 'Compliance'],
    curriculum: [{ id: 'c8-m1', title: 'Basics', lessons: [{ id: 'c8-l1', title: 'Intro', type: 'reading', durationMinutes: 20 }] }]
  },
  {
    id: 'course-9',
    title: 'Heavy Machinery Operation',
    category: 'Engineering',
    instructor: { name: 'Tariq Engineering', title: 'Site Supervisor' },
    description: 'Theoretical fundamentals for operating excavators and bulldozers.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1579243734005-59b5890c5ecf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 50,
    rating: 4.7,
    enrolledCount: 920,
    durationMinutes: 180,
    skillTags: ['Safety', 'Heavy Duty', 'Maintenance'],
    curriculum: [{ id: 'c9-m1', title: 'Basics', lessons: [{ id: 'c9-l1', title: 'Intro', type: 'video', durationMinutes: 30 }] }]
  },
  {
    id: 'course-10',
    title: 'Advanced Teaching Methodologies',
    category: 'Education',
    instructor: { name: 'Dr. Zainab', title: 'Professor of Education' },
    description: 'Modern pedagogical approaches for adult learners.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 30,
    rating: 4.9,
    enrolledCount: 1100,
    durationMinutes: 160,
    skillTags: ['Pedagogy', 'Instructional Design'],
    curriculum: [{ id: 'c10-m1', title: 'Basics', lessons: [{ id: 'c10-l1', title: 'Intro', type: 'video', durationMinutes: 15 }] }]
  },
  {
    id: 'course-11',
    title: 'Fullstack JavaScript Bootcamp',
    category: 'Tech',
    instructor: { name: 'Ali Dev', title: 'Software Engineer' },
    description: 'Node.js, Express, and React from scratch.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 0,
    rating: 4.8,
    enrolledCount: 2200,
    durationMinutes: 800,
    skillTags: ['Node.js', 'React', 'MongoDB'],
    curriculum: [{ id: 'c11-m1', title: 'Basics', lessons: [{ id: 'c11-l1', title: 'Intro', type: 'video', durationMinutes: 40 }] }]
  },
  {
    id: 'course-12',
    title: 'Architectural Drafting with AutoCAD',
    category: 'Engineering',
    instructor: { name: 'Yousef Architect', title: 'Senior Architect' },
    description: '2D and 3D drafting for modern building projects.',
    thumbnailUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    price: 120,
    rating: 4.7,
    enrolledCount: 880,
    durationMinutes: 420,
    skillTags: ['AutoCAD', 'Drafting', '3D Modeling'],
    curriculum: [{ id: 'c12-m1', title: 'Basics', lessons: [{ id: 'c12-l1', title: 'Intro', type: 'video', durationMinutes: 25 }] }]
  }
];
