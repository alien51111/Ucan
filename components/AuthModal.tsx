import React from 'react';
import { Building2, UserCircle, ArrowRight, Store, PenTool, Briefcase, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../types';

interface AuthModalProps {
  onSelectRole: (role: UserRole) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onSelectRole }) => {
  const roles = [
    {
      id: 'JOB_HUNTER',
      label: 'Job Hunter',
      icon: UserCircle,
      desc: 'Find jobs, build a profile, and access career resources.',
      color: 'text-cyan-500',
      bg: 'bg-cyan-100 dark:bg-cyan-900/30',
      border: 'hover:border-cyan-500'
    },
    {
      id: 'FREELANCER',
      label: 'Freelancer',
      icon: PenTool,
      desc: 'Offer services, network with clients, and grow your portfolio.',
      color: 'text-purple-500',
      bg: 'bg-purple-100 dark:bg-purple-900/30',
      border: 'hover:border-purple-500'
    },
    {
      id: 'SHOP_OWNER',
      label: 'Shop Owner',
      icon: Store,
      desc: 'List products, manage inventory, and reach more buyers.',
      color: 'text-pink-500',
      bg: 'bg-pink-100 dark:bg-pink-900/30',
      border: 'hover:border-pink-500'
    },
    {
      id: 'BUSINESS_OWNER',
      label: 'Service Provider',
      icon: Briefcase,
      desc: 'Restaurant, Legal, or Accounting. Manage services & hiring.',
      color: 'text-orange-500',
      bg: 'bg-orange-100 dark:bg-orange-900/30',
      border: 'hover:border-orange-500'
    },
    {
      id: 'COMPANY',
      label: 'Company / Enterprise',
      icon: Building2,
      desc: 'Large scale hiring, B2B contracting, and industrial exports.',
      color: 'text-blue-500',
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      border: 'hover:border-blue-500'
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Background with blur */}
      <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md"></div>
      
      {/* Modal Content */}
      <div className="relative w-full max-w-6xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row animate-scale-in max-h-[90vh] overflow-y-auto lg:overflow-hidden">
        
        {/* Left: Info Side */}
        <div className="lg:w-1/4 bg-slate-100 dark:bg-slate-950 p-8 flex flex-col justify-center relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-500 to-blue-600"></div>
          <h2 className="text-3xl font-black mb-4 brand-font text-slate-900 dark:text-white">
            WELCOME TO <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">UCAN</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed">
            The ultimate ecosystem for Iraq's growing economy. Connect, trade, and build your future with AI-powered tools.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
               <CheckCircle2 size={16} className="text-cyan-500" />
               <span>AI Business Consultant</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
               <CheckCircle2 size={16} className="text-cyan-500" />
               <span>Smart B2B Matching</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
               <CheckCircle2 size={16} className="text-cyan-500" />
               <span>Comprehensive Market</span>
            </div>
          </div>
        </div>

        {/* Right: Selection Side */}
        <div className="lg:w-3/4 p-8 bg-slate-50 dark:bg-slate-900">
           <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center lg:text-left">Choose your ecosystem role</h3>
           <p className="text-slate-500 mb-8 text-center lg:text-left">Select the profile that best fits your goals to customize your dashboard.</p>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {roles.map((role) => (
               <button 
                 key={role.id}
                 onClick={() => onSelectRole(role.id as UserRole)}
                 className={`group relative p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 ${role.border} bg-white dark:bg-slate-900 text-left transition-all hover:shadow-xl hover:-translate-y-1 h-full flex flex-col`}
               >
                 <div className={`w-12 h-12 rounded-xl ${role.bg} flex items-center justify-center ${role.color} mb-4 group-hover:scale-110 transition-transform`}>
                   <role.icon size={24} />
                 </div>
                 <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{role.label}</h4>
                 <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 flex-1">
                   {role.desc}
                 </p>
                 <div className={`flex items-center gap-2 ${role.color} text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity mt-auto`}>
                   Select <ArrowRight size={16} />
                 </div>
               </button>
             ))}
           </div>
        </div>
      </div>
      
      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
          animation: scaleIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AuthModal;