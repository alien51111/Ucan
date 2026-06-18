import React, { useState } from 'react';
import { Search, Star, Building2, Utensils, Truck, Cpu, PenTool, CheckCircle, Scale, Calculator, Construction, ArrowRight, UserCircle, Users } from 'lucide-react';
import { BusinessListing, ServiceCategory, UserProfile } from '../types';

// Mock Services (Businesses)
const MOCK_SERVICES: BusinessListing[] = [
  // Catering
  { id: '1', name: 'Dijlah Catering', category: 'Catering', subType: 'B2B', description: 'Industrial-scale catering for oil fields.', rating: 4.9, verified: true, image: 'https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=800&auto=format&fit=crop' },
  { id: '1b', name: 'Baghdad Feast', category: 'Catering', subType: 'C2B', description: 'Weddings and private events.', rating: 4.7, verified: true, image: 'https://images.unsplash.com/photo-1519225421980-715cb0202128?q=80&w=800&auto=format&fit=crop' },
  
  // Logistics
  { id: '2', name: 'Express Logistics IQ', category: 'Logistics', subType: 'B2B', description: 'Cold chain transport fleet.', rating: 4.5, verified: true, image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop' },
  { id: '2b', name: 'Basra Port Services', category: 'Logistics', subType: 'B2B', description: 'Import clearance and handling.', rating: 4.8, verified: true, image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop' },

  // Tech
  { id: '3', name: 'Babylon Tech Hub', category: 'Tech', subType: 'B2B', description: 'Custom software & IT infrastructure.', rating: 4.9, verified: true, image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop' },
  
  // Legal
  { id: '4', name: 'Al-Mansour Law', category: 'Legal', subType: 'B2B', description: 'Corporate law and contract review.', rating: 4.9, verified: true, image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop' },
];

// Mock Freelancers (Talent)
const MOCK_FREELANCERS: UserProfile[] = [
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
    location: 'Basra, IQ',
    rating: 4.8,
    hourlyRate: '$35/hr',
    skills: ['Graphic Design', 'Branding', 'Adobe Suite', 'Illustration']
  },
  {
    id: 'f4',
    name: 'Zaid "FixIt"',
    role: 'JOB_HUNTER',
    title: '', // Testing empty state
    description: '', // Testing empty state
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    location: 'Mosul, IQ',
    skills: ['Mechanical Engineering', 'Maintenance']
  }
];

const CATEGORIES: { name: string; value: ServiceCategory | 'All'; icon: any }[] = [
  { name: 'All', value: 'All', icon: Building2 },
  { name: 'Catering', value: 'Catering', icon: Utensils },
  { name: 'Logistics', value: 'Logistics', icon: Truck },
  { name: 'Tech', value: 'Tech', icon: Cpu },
  { name: 'Legal', value: 'Legal', icon: Scale },
  { name: 'Marketing', value: 'Marketing', icon: PenTool },
  { name: 'Account', value: 'Accounting', icon: Calculator },
  { name: 'Construct', value: 'Construction', icon: Construction },
];

interface ServicesProps {
  onViewProfile: (profile: UserProfile) => void;
}

const Services: React.FC<ServicesProps> = ({ onViewProfile }) => {
  const [viewMode, setViewMode] = useState<'CORPORATE' | 'TALENT'>('CORPORATE');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Corporate Filter Logic
  const getFilteredServices = () => {
    let baseList = MOCK_SERVICES.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
    if (selectedCategory === 'All') return baseList;
    return baseList.filter(s => s.category === selectedCategory);
  };

  // Freelancer Filter Logic
  const getFilteredFreelancers = () => {
    return MOCK_FREELANCERS.filter(f => 
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (f.title && f.title.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  };

  const filteredServices = getFilteredServices();
  const filteredFreelancers = getFilteredFreelancers();

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      
      {/* HEADER SECTION */}
      <div className="relative mb-12 text-center">
         <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white brand-font mb-4">
           {viewMode === 'CORPORATE' ? 'STRATEGIC PARTNERS' : 'TOP TIER TALENT'}
         </h1>
         <p className="text-slate-500 max-w-2xl mx-auto text-lg">
           {viewMode === 'CORPORATE' 
             ? "Connect with verified companies and service providers." 
             : "Hire Iraq's best freelancers and creative professionals."}
         </p>
      </div>

      {/* VIEW TOGGLE */}
      <div className="flex justify-center mb-12">
        <div className="bg-slate-200 dark:bg-slate-800 p-1 rounded-full flex relative">
           {/* Animated Background Slider */}
           <div 
             className={`absolute top-1 bottom-1 w-[48%] bg-white dark:bg-cyan-600 rounded-full shadow-md transition-all duration-300 ${viewMode === 'CORPORATE' ? 'left-1' : 'left-[51%]'}`}
           ></div>
           
           <button 
             onClick={() => setViewMode('CORPORATE')}
             className={`relative z-10 px-8 py-3 rounded-full font-bold text-sm flex items-center gap-2 transition-colors ${viewMode === 'CORPORATE' ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'}`}
           >
             <Building2 size={18} /> CORPORATE
           </button>
           <button 
             onClick={() => setViewMode('TALENT')}
             className={`relative z-10 px-8 py-3 rounded-full font-bold text-sm flex items-center gap-2 transition-colors ${viewMode === 'TALENT' ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'}`}
           >
             <Users size={18} /> FREELANCERS
           </button>
        </div>
      </div>

      {/* SEARCH & FILTERS */}
      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" size={18} />
           <input 
              type="text" 
              placeholder={viewMode === 'CORPORATE' ? "Search companies..." : "Search people or skills..."} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 outline-none focus:border-cyan-500 transition-colors shadow-sm"
           />
        </div>
        
        {viewMode === 'CORPORATE' && (
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto scrollbar-hide pb-2 md:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all border text-xs font-bold ${
                  selectedCategory === cat.value
                    ? 'bg-slate-800 dark:bg-cyan-600 text-white border-transparent'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <cat.icon size={14} />
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* GRID VIEW */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
        
        {/* CORPORATE MODE */}
        {viewMode === 'CORPORATE' && filteredServices.map((service) => (
          <div 
            key={service.id} 
            className="group flex flex-col h-full bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden hover:border-cyan-500/50 transition-all hover:shadow-xl hover:-translate-y-1"
          >
            <div className="h-48 relative overflow-hidden">
               <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent opacity-80"></div>
               <div className="absolute top-3 right-3">
                 <span className="px-2 py-1 rounded-lg text-[10px] font-bold uppercase bg-black/40 text-white border border-white/10 backdrop-blur-md">
                   {service.category}
                 </span>
               </div>
               <div className="absolute bottom-4 left-4">
                 <h3 className="text-xl font-bold text-white drop-shadow-md">{service.name}</h3>
               </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
               <div className="flex justify-between items-start mb-4">
                  <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase text-white ${service.subType === 'B2B' ? 'bg-blue-600' : 'bg-purple-600'}`}>
                    {service.subType} Service
                  </div>
                  {service.verified && <CheckCircle size={16} className="text-cyan-500" />}
               </div>
               <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-1 leading-relaxed">
                 {service.description}
               </p>
               <button className="w-full py-3 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl font-bold text-xs transition-colors uppercase flex items-center justify-center gap-2">
                 View Company Profile <ArrowRight size={14} />
               </button>
            </div>
          </div>
        ))}

        {/* TALENT MODE */}
        {viewMode === 'TALENT' && filteredFreelancers.map((profile) => (
           <div 
             key={profile.id}
             onClick={() => onViewProfile(profile)}
             className="group bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col items-center text-center cursor-pointer hover:border-cyan-500 transition-all hover:shadow-2xl hover:-translate-y-2"
           >
              <div className="relative mb-4">
                 <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-100 dark:border-slate-700 group-hover:border-cyan-500 transition-colors">
                    <img src={profile.image} alt={profile.name} className="w-full h-full object-cover" />
                 </div>
                 {profile.rating && (
                   <div className="absolute -bottom-2 -right-2 bg-white dark:bg-slate-800 px-2 py-1 rounded-full shadow-md border border-slate-100 dark:border-slate-700 flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                     <Star size={10} className="text-yellow-400 fill-yellow-400" /> {profile.rating}
                   </div>
                 )}
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-cyan-500 transition-colors">
                {profile.name}
              </h3>
              
              <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 mb-3 uppercase tracking-wide">
                {profile.title || <span className="opacity-50 italic">No Title</span>}
              </p>

              <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 mb-6">
                 {profile.description || <span className="opacity-50 italic">No description provided yet.</span>}
              </p>

              <div className="flex flex-wrap gap-2 justify-center mb-6">
                {profile.skills?.slice(0, 3).map(skill => (
                  <span key={skill} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold rounded-lg">
                    {skill}
                  </span>
                ))}
              </div>

              <button className="mt-auto w-full py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold text-xs transition-transform transform active:scale-95">
                VIEW PROFILE
              </button>
           </div>
        ))}
      </div>
    </div>
  );
};

export default Services;