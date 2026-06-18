import React, { useState } from 'react';
import { LayoutGrid, Briefcase, BarChart3, Menu, Sun, Moon, LogOut, Building2, UserCircle, Store, PenTool, BookOpen, X, GraduationCap, Globe } from 'lucide-react';
import { ViewState, UserRole } from '../types';
import Logo from './Logo';
import { useTranslationStore } from '../store/translationStore';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  userRole: UserRole;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, isDarkMode, toggleTheme, userRole, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  
  const { lang, setLang, t } = useTranslationStore();

  const showDashboard = !['GUEST'].includes(userRole);
  const showHR = userRole === 'COMPANY';

  // Active items only after removing Services, Market, Scan, and AI Chat
  const allItems = [
    { id: ViewState.HOME, label: t('common.hub'), icon: LayoutGrid, show: true, path: '/' },
    { id: ViewState.JOBS, label: t('common.jobs'), icon: Briefcase, show: true, path: '/jobs' },
    { id: ViewState.BLOG, label: t('common.news'), icon: BookOpen, show: true, path: '/news' },
    { id: ViewState.TRAINING_CATALOG, label: t('common.academy'), icon: GraduationCap, show: true, path: '/training' },
    { id: ViewState.FREELANCE, label: t('common.freelance'), icon: PenTool, show: true, path: '/freelance' },
    { id: ViewState.DASHBOARD, label: t('common.dashboard'), icon: BarChart3, show: showDashboard, path: '/dashboard' },
    { id: ViewState.HR_SYSTEM, label: t('common.hr_system'), icon: Building2, show: showHR, path: '/company/hr' },
  ];

  const getRoleIcon = () => {
    switch(userRole) {
      case 'COMPANY': return <Building2 size={16} />;
      case 'JOB_HUNTER': return <UserCircle size={16} />;
      case 'SHOP_OWNER': return <Store size={16} />;
      case 'FREELANCER': return <PenTool size={16} />;
      case 'BUSINESS_OWNER': return <Briefcase size={16} />;
      default: return <UserCircle size={16} />;
    }
  };

  const getRoleLabel = () => {
    switch(userRole) {
      case 'COMPANY': return t('common.enterprise');
      case 'JOB_HUNTER': return t('common.job_hunter');
      case 'SHOP_OWNER': return t('common.shop_owner');
      case 'FREELANCER': return t('common.freelancer_role');
      case 'BUSINESS_OWNER': return t('common.business_owner');
      default: return t('common.guest');
    }
  };

  const getRoleColor = () => {
     switch(userRole) {
      case 'COMPANY': return 'bg-blue-600';
      case 'JOB_HUNTER': return 'bg-cyan-600';
      case 'SHOP_OWNER': return 'bg-pink-600';
      case 'FREELANCER': return 'bg-purple-600';
      case 'BUSINESS_OWNER': return 'bg-orange-600';
      default: return 'bg-slate-600';
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/20 dark:border-cyan-900/30 h-16 flex items-center justify-between px-4 md:px-8 transition-colors duration-300">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView(ViewState.HOME)}>
          <Logo className="w-10 h-10 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          <span className="text-2xl font-bold tracking-widest text-slate-800 dark:text-white brand-font hidden md:block">UCAN</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-1">
          {allItems.filter(i => i.show).map((item) => (
            <a
              key={item.id}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                setView(item.id);
              }}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300 ${
                currentView === item.id
                  ? 'bg-cyan-100 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/50 dark:neon-glow font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <item.icon size={16} />
              <span className="text-sm font-medium tracking-wide uppercase">{item.label}</span>
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
           {/* Globe Language Selector */}
           <div className="relative">
             <button 
               onClick={() => setIsLangOpen(!isLangOpen)}
               className="p-2 rounded-full text-slate-600 dark:text-cyan-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center gap-1.5 border border-transparent hover:border-slate-200 dark:hover:border-slate-800"
               title={lang === 'ar' ? 'تغيير اللغة' : 'Change Language'}
             >
               <Globe size={18} />
               <span className="text-xs font-black hidden lg:inline tracking-wider uppercase">
                 {lang === 'ar' ? 'العربية' : 'English'}
               </span>
             </button>
             
             {isLangOpen && (
               <div className="absolute top-12 end-0 z-50 w-40 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl animate-fade-in text-start">
                 <button
                   onClick={() => {
                     setLang('ar');
                     setIsLangOpen(false);
                   }}
                   className={`w-full px-4 py-2.5 text-sm text-start font-bold hover:bg-slate-50 dark:hover:bg-white/5 transition-colors flex items-center justify-between ${lang === 'ar' ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-700 dark:text-slate-300'}`}
                 >
                   <span>العربية</span>
                   {lang === 'ar' && <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />}
                 </button>
                 <button
                   onClick={() => {
                     setLang('en');
                     setIsLangOpen(false);
                   }}
                   className={`w-full px-4 py-2.5 text-sm text-start font-bold hover:bg-slate-50 dark:hover:bg-white/5 transition-colors flex items-center justify-between ${lang === 'en' ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-700 dark:text-slate-300'}`}
                 >
                   <span>English</span>
                   {lang === 'en' && <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />}
                 </button>
               </div>
             )}
           </div>

           <button 
             onClick={toggleTheme}
             className="hidden md:block p-2 rounded-full text-slate-600 dark:text-cyan-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
             title={lang === 'ar' ? (isDarkMode ? "تبديل إلى الوضع النهاري" : "تبديل إلى الوضع الليلي") : (isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode")}
           >
             {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
           </button>

           {/* Profile / Logout */}
           <div className="flex items-center gap-2 pl-2 border-l border-slate-205 dark:border-slate-800 ml-2">
              <div className="hidden md:flex flex-col items-end mr-2">
                 <span className="text-xs font-bold text-slate-900 dark:text-white uppercase">
                   {getRoleLabel()}
                 </span>
                 <span className="text-[10px] text-slate-500 dark:text-slate-450 uppercase font-bold tracking-wider">
                   {t('common.active')}
                 </span>
              </div>
              
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md ${getRoleColor()}`}>
                 {getRoleIcon()}
              </div>

              <button 
                onClick={onLogout}
                className="hidden md:block p-2 text-slate-400 hover:text-red-500 transition-colors"
                title={t('common.logout')}
              >
                <LogOut size={18} />
              </button>
           </div>

          <button 
            className="xl:hidden text-slate-800 dark:text-cyan-400 p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl transition-all duration-300 xl:hidden flex flex-col animate-fade-in">
          <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <Logo className="w-8 h-8" />
              <span className="text-xl font-bold brand-font text-slate-900 dark:text-white">UCAN</span>
            </div>
            <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-red-100 dark:hover:bg-red-900/20 hover:text-red-500"
            >
                <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
              {allItems.filter(i => i.show).map((item) => (
                  <a
                      key={item.id}
                      href={item.path}
                      onClick={(e) => {
                          e.preventDefault();
                          setView(item.id);
                          setIsMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                          currentView === item.id
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                          : 'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                  >
                      <item.icon size={20} />
                      <span className="font-bold tracking-wide uppercase">{item.label}</span>
                  </a>
              ))}
          </div>

          <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-black/20">
             {/* Profile Info Mobile */}
             <div className="flex items-center justify-between mb-6 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl">
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md ${getRoleColor()}`}>
                       {getRoleIcon()}
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{getRoleLabel()}</p>
                        <p className="text-xs text-slate-500 tracking-wide">{t('common.active_session')}</p>
                    </div>
                </div>
                <button 
                  onClick={() => {
                    onLogout();
                    setIsMobileMenuOpen(false);
                  }} 
                  className="p-2 text-red-500 bg-red-50 dark:bg-red-900/10 rounded-lg animate-pulse"
                >
                    <LogOut size={20} />
                </button>
             </div>

             <div className="flex flex-col gap-3">
               {/* Language Toggle Mobile */}
               <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-800/70 p-1 rounded-xl">
                 <button
                   onClick={() => setLang('ar')}
                   className={`py-2 text-xs font-black uppercase rounded-lg transition-all ${lang === 'ar' ? 'bg-cyan-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
                 >
                   العربية
                 </button>
                 <button
                   onClick={() => setLang('en')}
                   className={`py-2 text-xs font-black uppercase rounded-lg transition-all ${lang === 'en' ? 'bg-cyan-500 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
                 >
                   English
                 </button>
               </div>

               <button
                  onClick={toggleTheme}
                  className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors uppercase text-xs tracking-wider"
               >
                  {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                  {isDarkMode ? t('common.switch_light') : t('common.switch_dark')}
               </button>
             </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
