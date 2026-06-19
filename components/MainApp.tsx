import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Jobs from './Jobs';
import JobApplication from './JobApplication';
import Dashboard from './Dashboard';
import Blog from './Blog';
import ProfileView from './ProfileView';
import { ProfileWizardLayout } from './profile/ProfileWizardLayout';
import { PublicProfileView } from './profile/PublicProfileView';
import AuthModal from './AuthModal';
import { ViewState, JobListing, UserRole, UserProfile } from '../types';
import { HRWorkspace } from './hr/HRWorkspace';
import { PaywallGate } from './hr/shared/PaywallGate';
import { useHRStore } from '../store/hrStore';
import CourseCatalog from './training/CourseCatalog';
import CourseDetailHero from './training/CourseDetailHero';
import MyLearningList from './training/MyLearningList';
import FreelanceMarket from './freelance/FreelanceMarket';
import CompanyPage from './company/CompanyPage';
import { FreelancerProfilePage } from './freelancer/FreelancerProfilePage';

const MainApp: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);
  const [userRole, setUserRole] = useState<UserRole>('GUEST');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [selectedFreelancerId, setSelectedFreelancerId] = useState<string | null>(null);

  const syncPathToState = () => {
    const path = window.location.pathname;
    if (path.startsWith('/company/hr')) {
      setCurrentView(ViewState.HR_SYSTEM);
      let tab: 'applicants' | 'employees' | 'attendance' | 'performance' = 'applicants';
      if (path === '/company/hr/employees') tab = 'employees';
      else if (path === '/company/hr/attendance') tab = 'attendance';
      else if (path === '/company/hr/performance') tab = 'performance';
      useHRStore.getState().setActiveHRTab(tab);
    } else if (path.startsWith('/training')) {
      if (path === '/training/my-learning') {
        setCurrentView(ViewState.TRAINING_MY_LEARNING);
      } else if (path !== '/training') {
        const id = path.split('/')[2];
        setSelectedCourseId(id);
        setCurrentView(ViewState.TRAINING_COURSE);
      } else {
        setCurrentView(ViewState.TRAINING_CATALOG);
      }
    } else if (path === '/freelance') {
      setCurrentView(ViewState.FREELANCE);
    } else if (path.startsWith('/freelancer/')) {
      const id = path.split('/')[2];
      setSelectedFreelancerId(id || 'f1');
      setCurrentView(ViewState.FREELANCER_PROFILE);
    } else if (path.startsWith('/company/') && path !== '/company/hr' && !path.startsWith('/company/hr/')) {
      const id = path.split('/')[2];
      setSelectedCompanyId(id || 'comp-001');
      setCurrentView(ViewState.COMPANY_PAGE);
    } else if (path === '/jobs') {
      setCurrentView(ViewState.JOBS);
    } else if (path === '/dashboard') {
      setCurrentView(ViewState.DASHBOARD);
    } else if (path === '/news') {
      setCurrentView(ViewState.BLOG);
    } else if (path === '/profile/setup' || path === '/cv-builder') {
      setCurrentView(ViewState.PROFILE_SETUP);
    } else if (path === '/profile/edit') {
      setCurrentView(ViewState.PROFILE_EDIT);
    } else if (path === '/applications') {
      setCurrentView(ViewState.DASHBOARD);
    } else if (path === '/profile') {
      setCurrentView(ViewState.PROFILE_PUBLIC);
    } else {
      setCurrentView(ViewState.HOME);
    }
  };

  const setViewAndPath = (view: ViewState) => {
    let path = '/';
    switch (view) {
      case ViewState.HOME: path = '/'; break;
      case ViewState.FREELANCE: path = '/freelance'; break;
      case ViewState.FREELANCER_PROFILE: path = selectedFreelancerId ? `/freelancer/${selectedFreelancerId}` : '/freelance'; break;
      case ViewState.COMPANY_PAGE: path = selectedCompanyId ? `/company/${selectedCompanyId}` : '/company/comp-001'; break;
      case ViewState.JOBS: path = '/jobs'; break;
      case ViewState.DASHBOARD: path = '/dashboard'; break;
      case ViewState.BLOG: path = '/news'; break;
      case ViewState.TRAINING_CATALOG: path = '/training'; break;
      case ViewState.TRAINING_MY_LEARNING: path = '/training/my-learning'; break;
      case ViewState.TRAINING_COURSE: path = selectedCourseId ? `/training/${selectedCourseId}` : '/training'; break;
      case ViewState.PROFILE_SETUP: path = '/profile/setup'; break;
      case ViewState.PROFILE_EDIT: path = '/profile/edit'; break;
      case ViewState.PROFILE_PUBLIC: path = '/profile'; break;
      case ViewState.HR_SYSTEM:
        const hrTab = useHRStore.getState().activeHRTab || 'applicants';
        path = `/company/hr/${hrTab}`;
        break;
      default: path = '/';
    }
    
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setCurrentView(view);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Initialize theme and routing on mount
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Run initial URL mapping
    syncPathToState();

    // Listen for back/forward browser history navigation
    const handlePopState = () => {
      syncPathToState();
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleApplyJob = (job: JobListing) => {
    setSelectedJob(job);
    setViewAndPath(ViewState.JOB_APPLICATION);
  };

  const handleViewProfile = (profile: UserProfile) => {
    setSelectedProfile(profile);
    setViewAndPath(ViewState.PROFILE);
  };

  const handleRoleSelect = (role: UserRole) => {
    setUserRole(role);
    // Logic: Default view based on role
    if (role === 'JOB_HUNTER' || role === 'FREELANCER' || role === 'SHOP_OWNER') {
      setViewAndPath(ViewState.DASHBOARD);
    } else if (role === 'COMPANY') {
      const path = window.location.pathname;
      if (path.startsWith('/company/hr')) {
        syncPathToState();
      } else {
        setViewAndPath(ViewState.HOME);
      }
    } else {
      setViewAndPath(ViewState.HOME);
    }
  };

  const handleLogout = () => {
    setUserRole('GUEST');
    setViewAndPath(ViewState.HOME);
  };

  const navigateToFreelancerProfile = (id: string) => {
    setSelectedFreelancerId(id);
    const path = `/freelancer/${id}`;
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setCurrentView(ViewState.FREELANCER_PROFILE);
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <Hero setView={setViewAndPath} />;
      case ViewState.FREELANCE:
        return <FreelanceMarket userRole={userRole} setView={setViewAndPath} setSelectedCompanyId={setSelectedCompanyId} onFreelancerSelect={navigateToFreelancerProfile} />;
      case ViewState.FREELANCER_PROFILE:
        return <FreelancerProfilePage freelancerId={selectedFreelancerId || 'f1'} onBack={() => setViewAndPath(ViewState.FREELANCE)} />;
      case ViewState.JOBS:
        return <Jobs onApply={handleApplyJob} userRole={userRole} setView={setViewAndPath} setSelectedCompanyId={setSelectedCompanyId} />;
      case ViewState.COMPANY_PAGE:
        return <CompanyPage companyId={selectedCompanyId || 'comp-001'} />;
      case ViewState.JOB_APPLICATION:
        return <JobApplication job={selectedJob} onBack={() => setViewAndPath(ViewState.JOBS)} />;
       case ViewState.PROFILE:
        return <ProfileView profile={selectedProfile} currentUserRole={userRole} onBack={() => setViewAndPath(ViewState.DASHBOARD)} />;
      case ViewState.PROFILE_SETUP:
        return (
          <ProfileWizardLayout 
            onBackToApp={() => setViewAndPath(ViewState.DASHBOARD)} 
            onPublish={(prof) => setViewAndPath(ViewState.PROFILE_PUBLIC)} 
            isEditMode={false} 
          />
        );
      case ViewState.PROFILE_EDIT:
        return (
          <ProfileWizardLayout 
            onBackToApp={() => setViewAndPath(ViewState.DASHBOARD)} 
            onPublish={(prof) => setViewAndPath(ViewState.PROFILE_PUBLIC)} 
            isEditMode={true} 
          />
        );
      case ViewState.PROFILE_PUBLIC:
        return (
          <PublicProfileView 
            username="sarah-al-baghdadi" 
            onBack={() => setViewAndPath(ViewState.DASHBOARD)} 
          />
        );
      case ViewState.DASHBOARD:
        return <Dashboard isDarkMode={isDarkMode} userRole={userRole} onNavigate={setViewAndPath} />;
      case ViewState.BLOG:
        return <Blog />;
      case ViewState.TRAINING_CATALOG:
        return <CourseCatalog onCourseSelect={(id) => { setSelectedCourseId(id); setViewAndPath(ViewState.TRAINING_COURSE); }} onNavigateToMyLearning={() => setViewAndPath(ViewState.TRAINING_MY_LEARNING)} />;
      case ViewState.TRAINING_COURSE:
        return <CourseDetailHero courseId={selectedCourseId} onBack={() => setViewAndPath(ViewState.TRAINING_CATALOG)} onNavigateToMyLearning={() => setViewAndPath(ViewState.TRAINING_MY_LEARNING)} />;
      case ViewState.TRAINING_MY_LEARNING:
        return <MyLearningList onBrowse={() => setViewAndPath(ViewState.TRAINING_CATALOG)} onCourseSelect={(id) => { setSelectedCourseId(id); setViewAndPath(ViewState.TRAINING_COURSE); }} />;
      case ViewState.HR_SYSTEM:
        return (
          <PaywallGate requiredTier="hr_system">
            <HRWorkspace />
          </PaywallGate>
        );
      default:
        return <Hero setView={setViewAndPath} />;
    }
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className={`min-h-screen transition-colors duration-300 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white overflow-x-hidden selection:bg-cyan-500/30`}>
        
        {/* Auth Modal Overlay */}
        {userRole === 'GUEST' && (
          <AuthModal onSelectRole={handleRoleSelect} />
        )}

        {/* Main App */}
        {userRole !== 'GUEST' && (
          <>
            <Navbar 
              currentView={currentView} 
              setView={setViewAndPath} 
              isDarkMode={isDarkMode}
              toggleTheme={toggleTheme}
              userRole={userRole}
              onLogout={handleLogout}
            />
            
            <main className="animate-fade-in">
              {renderView()}
            </main>

            <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-12 px-4 transition-colors duration-300">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                  <h4 className="brand-font text-2xl font-bold text-slate-900 dark:text-white mb-2">UCAN</h4>
                  <p className="text-slate-500 text-sm">Empowering Iraq's Economy through Technology.</p>
                </div>
                <div className="flex gap-6 text-slate-500 dark:text-slate-400 text-sm">
                  <a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Terms of Service</a>
                  <a href="#" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Support</a>
                </div>
                <div className="text-slate-400 dark:text-slate-600 text-xs">
                  © {new Date().getFullYear()} Ucan Platforms. Baghdad.
                </div>
              </div>
            </footer>
          </>
        )}
      </div>
    </div>
  );
};

export default MainApp;