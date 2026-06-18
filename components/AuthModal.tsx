import React from 'react';
import { Building2, UserCircle, ArrowRight, Store, PenTool, Briefcase, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../types';
import { useTranslationStore } from '../store/translationStore';

interface AuthModalProps {
  onSelectRole: (role: UserRole) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onSelectRole }) => {
  const { lang } = useTranslationStore();

  const roles = [
    {
      id: 'JOB_HUNTER',
      label: lang === 'ar' ? 'باحث عن عمل' : 'Job Hunter',
      icon: UserCircle,
      desc: lang === 'ar' 
        ? 'البحث عن وظائف شاغرة، بناء سيرة ذاتية ذكية، والحصول على فرص واعدة.'
        : 'Find jobs, build a profile, and access career resources.',
      color: 'text-cyan-500',
      bg: 'bg-cyan-100 dark:bg-cyan-900/30',
      border: 'hover:border-cyan-500'
    },
    {
      id: 'FREELANCER',
      label: lang === 'ar' ? 'مستقل / مهني حر' : 'Freelancer',
      icon: PenTool,
      desc: lang === 'ar'
        ? 'تقديم الخدمات الحرة، التفاعل مع المشاريع، وتطوير محفظة أعمالك المهنية.'
        : 'Offer services, network with clients, and grow your portfolio.',
      color: 'text-purple-500',
      bg: 'bg-purple-100 dark:bg-purple-900/30',
      border: 'hover:border-purple-500'
    },
    {
      id: 'SHOP_OWNER',
      label: lang === 'ar' ? 'صاحب محل أو متجر' : 'Shop Owner',
      icon: Store,
      desc: lang === 'ar'
        ? 'عرض المنتجات التجارية، تسيير المخازن، والوصول لشريحة زبائن أوسع.'
        : 'List products, manage inventory, and reach more buyers.',
      color: 'text-pink-500',
      bg: 'bg-pink-100 dark:bg-pink-900/30',
      border: 'hover:border-pink-500'
    },
    {
      id: 'BUSINESS_OWNER',
      label: lang === 'ar' ? 'مزود خدمة محلي' : 'Service Provider',
      icon: Briefcase,
      desc: lang === 'ar'
        ? 'إدارة المطاعم، المقاولات، الخدمات القانونية أو المحاسبية والتوظيف.'
        : 'Restaurant, Legal, or Accounting. Manage services & hiring.',
      color: 'text-orange-500',
      bg: 'bg-orange-100 dark:bg-orange-900/30',
      border: 'hover:border-orange-500'
    },
    {
      id: 'COMPANY',
      label: lang === 'ar' ? 'ممثّل شركة أو منشأة' : 'Company / Enterprise',
      icon: Building2,
      desc: lang === 'ar'
        ? 'التوظيف على مستوى واسع، إطلاق طلبات مشاريع B2B، وتنمية سلاسل التصدير.'
        : 'Large scale hiring, B2B contracting, and industrial exports.',
      color: 'text-blue-500',
      bg: 'bg-blue-100 dark:bg-blue-900/30',
      border: 'hover:border-blue-500'
    },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 text-start">
      {/* Background with blur */}
      <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md"></div>
      
      {/* Modal Content */}
      <div className="relative w-full max-w-6xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row animate-scale-in max-h-[90vh] overflow-y-auto lg:overflow-hidden">
        
        {/* Left: Info Side */}
        <div className="lg:w-1/4 bg-slate-100 dark:bg-slate-950 p-8 flex flex-col justify-center relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-500 to-blue-600"></div>
          <h2 className="text-3xl font-black mb-4 brand-font text-slate-900 dark:text-white leading-tight">
            {lang === 'ar' ? (
              <>مرحباً بك في <br/>منصة <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">يوكان</span></>
            ) : (
              <>WELCOME TO <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">UCAN</span></>
            )}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed font-medium">
            {lang === 'ar' 
              ? 'البيئة الرقمية التقدمية لتمكين وبناء نمو الاقتصاد واحتضان الطاقات والكفاءات.'
              : 'The ultimate ecosystem for Iraq\'s growing economy. Connect, trade, and build your future.'}
          </p>
          <div className="space-y-4 font-bold">
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
               <CheckCircle2 size={16} className="text-cyan-500" />
               <span>{lang === 'ar' ? 'استشارات مهنية وتطوير' : 'AI Business Consultant'}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
               <CheckCircle2 size={16} className="text-cyan-500" />
               <span>{lang === 'ar' ? 'مطابقة ومقابلات ذكية' : 'Smart B2B Matching'}</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
               <CheckCircle2 size={16} className="text-cyan-500" />
               <span>{lang === 'ar' ? 'سوق مشاريع ومهارات متكامل' : 'Academy & Full Marketplace'}</span>
            </div>
          </div>
        </div>

        {/* Right: Selection Side */}
        <div className="lg:w-3/4 p-8 bg-slate-50 dark:bg-slate-900">
           <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center lg:text-left rtl:lg:text-right brand-font">
             {lang === 'ar' ? 'اختر حسابك لبدء التجربة' : 'Choose your ecosystem role'}
           </h3>
           <p className="text-slate-500 mb-8 text-center lg:text-left rtl:lg:text-right font-medium">
             {lang === 'ar' 
               ? 'حدد نوع الدور والملف الشخصي الذي يناسبك لتخصيص لوحة الإدارة والأدوات المقترحة.'
               : 'Select the profile that best fits your goals to customize your dashboard.'}
           </p>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {roles.map((role) => (
                <button 
                  key={role.id}
                  onClick={() => onSelectRole(role.id as UserRole)}
                  className="group relative p-5 rounded-2xl border-2 border-slate-205 dark:border-slate-800 hover:border-cyan-500/50 bg-white dark:bg-slate-900 text-left rtl:text-right transition-all hover:shadow-xl hover:-translate-y-1 h-full flex flex-col"
                >
                  <div className={`w-12 h-12 rounded-xl ${role.bg} flex items-center justify-center ${role.color} mb-4 group-hover:scale-110 transition-transform`}>
                    <role.icon size={24} />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1 brand-font">{role.label}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 flex-1 font-medium leading-relaxed">
                    {role.desc}
                  </p>
                  <div className={`flex items-center gap-2 ${role.color} text-sm font-bold opacity-0 group-hover:opacity-100 transition-all mt-auto`}>
                    <span>{lang === 'ar' ? 'تحديد واختيار' : 'Select'}</span>
                    <ArrowRight size={16} className="rtl:rotate-180" />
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
