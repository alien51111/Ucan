import { UserProfile } from '../../types';

export const MOCK_FREELANCERS: UserProfile[] = [
  {
    id: 'f1',
    name: 'Sarah Al-Baghdadi',
    role: 'FREELANCER',
    title: 'Senior Architectural Designer',
    description: 'Specializing in sustainable urban planning and modern Islamic architecture. 8+ years experience with AutoCAD and Revit.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
    location: 'Baghdad, IQ',
    rating: 4.9,
    hourlyRate: '$45/hr',
    skills: ['Architecture', 'AutoCAD', '3D Modeling', 'Interior Design']
  },
  {
    id: 'f2',
    name: 'Ahmed Codes',
    role: 'FREELANCER',
    title: 'Full Stack Developer',
    description: 'Expert in React, Node.js, and Cloud Infrastructure. I build scalable web applications for startups.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    location: 'Erbil, IQ',
    rating: 5.0,
    hourlyRate: '$60/hr',
    skills: ['React', 'Node.js', 'AWS', 'TypeScript']
  },
  {
    id: 'f3',
    name: 'Noor The Creative',
    role: 'FREELANCER',
    title: 'Brand Identity Specialist',
    description: 'Helping Iraqi businesses find their voice through visual storytelling and logo design.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    location: 'Baghdad, IQ',
    rating: 4.8,
    hourlyRate: '$35/hr',
    skills: ['Graphic Design', 'Branding', 'Adobe Suite', 'Illustration']
  },
  {
    id: 'f4',
    name: 'Zaid "FixIt"',
    role: 'JOB_HUNTER',
    title: 'Mechanical Technician', 
    description: 'Specializing in heavy machinery and industrial plant maintenance.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    location: 'Baghdad, IQ',
    rating: 4.5,
    hourlyRate: '$25/hr',
    skills: ['Mechanical Engineering', 'Maintenance']
  }
];
