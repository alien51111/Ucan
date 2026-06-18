import React, { useState } from 'react';
import { LayoutGrid, ShoppingBag, Users, Briefcase, ScanLine, Bot, BarChart3, Menu, Sun, Moon, LogOut, Building2, UserCircle, Store, PenTool, BookOpen, X, GraduationCap } from 'lucide-react';
import { ViewState, UserRole } from '../types';
import Logo from './Logo';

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

  const showDashboard = !['GUEST'].includes(userRole);
  const showHR = userRole === 'COMPANY';

  // All roles have access to basic features, but dashboards differ
  const allItems = [
    { id: ViewState.HOME, label: 'Hub', icon: LayoutGrid, show: true, path: '/' },
    { id: ViewState.SERVICES, label: 'Services', icon: Users, show: true, path: '/services' },
    { id: ViewState.MARKETPLACE, label: 'Market', icon: ShoppingBag, show: true, path: '/marketplace' },
    { id: ViewState.JOBS, label: 'Jobs', icon: Briefcase, show: true, path: '/jobs' },
    { id: ViewState.BLOG, label: 'News', icon: BookOpen, show: true, path: '/news' },
    { id: ViewState.TRAINING_CATALOG, label: 'Academy', icon: GraduationCap, show: true, path: '/training' },
    { id: ViewState.SCANNER, label: 'Scan', icon: ScanLine, show: true, path: '/scanner' },
    { id: ViewState.AI_HUB, label: 'AI Coach', icon: Bot, show: true, path: '/ai-coach' },
    { id: ViewState.DASHBOARD, label: 'Dashboard', icon: BarChart3, show: showDashboard, path: '/dashboard' },
    { id: ViewState.HR_SYSTEM, label: 'HR System', icon: Building2, show: showHR, path: '/company/hr' },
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
      case 'COMPANY': return 'Enterprise';
      case 'JOB_HUNTER': return 'Job Hunter';
      case 'SHOP_OWNER': return 'Shop Owner';
      case 'FREELANCER': return 'Freelancer';
      case 'BUSINESS_OWNER': return 'Business Owner';
      default: return 'Guest';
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
           <button 
             onClick={toggleTheme}
             className="hidden md:block p-2 rounded-full text-slate-600 dark:text-cyan-400 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
             title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
           >
             {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
           </button>

           {/* Profile / Logout */}
           <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800 ml-2">
              <div className="hidden md:flex flex-col items-end mr-2">
                 <span className="text-xs font-bold text-slate-900 dark:text-white uppercase">
                   {getRoleLabel()}
                 </span>
                 <span className="text-[10px] text-slate-500 dark:text-slate-400">
                   Active
                 </span>
              </div>
              
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-md ${getRoleColor()}`}>
                 {getRoleIcon()}
              </div>

              <button 
                onClick={onLogout}
                className="hidden md:block p-2 text-slate-400 hover:text-red-500 transition-colors"
                title="Logout"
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
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30'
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
                        <p className="text-xs text-slate-500">Active Session</p>
                    </div>
                </div>
                <button 
                  onClick={() => {
                    onLogout();
                    setIsMobileMenuOpen(false);
                  }} 
                  className="p-2 text-red-500 bg-red-50 dark:bg-red-900/10 rounded-lg"
                >
                    <LogOut size={20} />
                </button>
             </div>

             <button
                onClick={toggleTheme}
                className="w-full py-3 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 text-slate-600 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
             >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                {isDarkMode ? 'SWITCH TO LIGHT MODE' : 'SWITCH TO DARK MODE'}
             </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;