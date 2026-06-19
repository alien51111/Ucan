import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Jobs from './components/Jobs';
import JobApplication from './components/JobApplication';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import { ViewState, JobListing, UserRole } from './types';
import HRWorkspace from './components/hr/HRWorkspace';
import { PaywallGate } from './components/hr/shared/PaywallGate';
import FreelanceMarket from './components/freelance/FreelanceMarket';
import CompanyPage from './components/company/CompanyPage';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<UserRole>('GUEST');

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleApplyJob = (job: JobListing) => {
    setSelectedJob(job);
    setCurrentView(ViewState.JOB_APPLICATION);
  };

  const handleRoleSelect = (role: UserRole) => {
    setUserRole(role);
    // Set default view based on role
    if (role === 'JOB_HUNTER') {
      setCurrentView(ViewState.JOBS);
    } else {
      setCurrentView(ViewState.HOME);
    }
  };

  const handleLogout = () => {
    setUserRole('GUEST');
    setCurrentView(ViewState.HOME);
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <Hero setView={setCurrentView} />;
      case ViewState.JOBS:
        return <Jobs onApply={handleApplyJob} userRole={userRole} setView={setCurrentView} setSelectedCompanyId={setSelectedCompanyId} />;
      case ViewState.JOB_APPLICATION:
        return <JobApplication job={selectedJob} onBack={() => setCurrentView(ViewState.JOBS)} />;
      case ViewState.DASHBOARD:
        return <Dashboard isDarkMode={isDarkMode} userRole={userRole} onNavigate={setCurrentView} />;
      case ViewState.HR_SYSTEM:
        return (
          <PaywallGate requiredTier="hr_system">
            <HRWorkspace />
          </PaywallGate>
        );
      case ViewState.FREELANCE:
        return <FreelanceMarket userRole={userRole} setView={setCurrentView} setSelectedCompanyId={setSelectedCompanyId} />;
      case ViewState.COMPANY_PAGE:
        return <CompanyPage companyId={selectedCompanyId || 'comp-001'} />;
      default:
        return <Hero setView={setCurrentView} />;
    }
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen transition-colors duration-300 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white overflow-x-hidden selection:bg-cyan-500/30">
        
        {/* Auth Modal Overlay */}
        {userRole === 'GUEST' && (
          <AuthModal onSelectRole={handleRoleSelect} />
        )}

        {/* Main App */}
        {userRole !== 'GUEST' && (
          <>
            <Navbar 
              currentView={currentView} 
              setView={setCurrentView} 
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

export default App;