import React, { useState } from 'react';
import { useProfileDraftStore } from '../../store/profileDraftStore';
import { PublishConfirmModal } from './PublishConfirmModal';
import { StepProgressBar } from './StepProgressBar';
import { CompletionMeter } from './CompletionMeter';
import { StepBasicInfo } from './steps/StepBasicInfo';
import { StepSummary } from './steps/StepSummary';
import { StepExperience } from './steps/StepExperience';
import { StepEducation } from './steps/StepEducation';
import { StepSkills } from './steps/StepSkills';
import { StepCertLanguages } from './steps/StepCertLanguages';
import { StepPortfolioReview } from './steps/StepPortfolioReview';
import { ArrowLeft, ArrowRight, Save, CheckSquare, Sparkles, LogOut, FileText, Send, Languages } from 'lucide-react';

interface ProfileWizardLayoutProps {
  onBackToApp: () => void;
  onPublish: (profile: any) => void;
  isEditMode?: boolean;
}

export const ProfileWizardLayout: React.FC<ProfileWizardLayoutProps> = ({ 
  onBackToApp, 
  onPublish,
  isEditMode = false 
}) => {
  const { 
    currentStep, 
    visitedSteps, 
    draftProfile, 
    cvLanguage,
    setCvLanguage,
    publishProfile,
    nextStep, 
    prevStep, 
    loadSampleProfile, 
    resetDraft 
  } = useProfileDraftStore();

  const [toastMessage, setToastMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isStepValid = () => {
    if (currentStep === 1) {
      return draftProfile.fullName.trim() !== '' && draftProfile.headline.trim() !== '';
    }
    return true;
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handlePublish = () => {
    setIsModalOpen(true);
  };

  const performPublish = (destinations: { jobs: boolean; freelance: boolean }) => {
    setIsModalOpen(false);
    publishProfile(destinations);
    showToast('🚀 Profile published successfully!');
    setTimeout(() => {
      onPublish(draftProfile);
    }, 1000);
  };

  const handleSaveDraft = () => {
    showToast('💾 Progress auto-saved to secure Zustand store!');
  };

  const renderActiveStep = () => {
    switch(currentStep) {
      case 1: return <StepBasicInfo />;
      case 2: return <StepSummary />;
      case 3: return <StepExperience />;
      case 4: return <StepEducation />;
      case 5: return <StepSkills />;
      case 6: return <StepCertLanguages />;
      case 7: return <StepPortfolioReview />;
      default: return <StepBasicInfo />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 mt-16 animate-fade-in relative">
      <PublishConfirmModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onConfirm={performPublish} cvLanguage={cvLanguage} />
      
      {toastMessage && (
        <div className="fixed top-20 right-4 z-[100] bg-slate-900 border border-cyan-500/30 text-white font-bold p-4 rounded-xl shadow-xl flex items-center gap-2 animate-bounce dark:neon-glow text-sm">
          <Sparkles className="text-cyan-400" size={16} />
          {toastMessage}
        </div>
      )}

      {/* Top Banner Wizard Header Navigation Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 bg-white dark:bg-slate-950 p-4 border border-slate-250 dark:border-slate-900 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold">
            <FileText size={20} />
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-slate-800 dark:text-white uppercase tracking-wider">
              {isEditMode ? '🛠️ Edit Mode Session' : '🆕 Create Professional Profile'}
            </h4>
            <p className="text-xs text-slate-500">Iraqi Labor-market Resume compiler engine</p>
          </div>
        </div>

        <div className="flex gap-2 w-full md:w-auto items-center">
            {/* CV Language Selector */}
            <div className="flex flex-col gap-1 mr-4">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest leading-none">CV Language</span>
                <div className="flex gap-1">
                    <button 
                        onClick={() => setCvLanguage('ar')}
                        className={`px-3 py-1 text-[10px] font-bold rounded-full border transition-all ${cvLanguage === 'ar' ? 'bg-cyan-500 text-white shadow-sm' : 'bg-white border-slate-200 text-slate-500'}`}
                    >🇮🇶 عربي</button>
                    <button 
                         onClick={() => setCvLanguage('en')}
                         className={`px-3 py-1 text-[10px] font-bold rounded-full border transition-all ${cvLanguage === 'en' ? 'bg-cyan-500 text-white shadow-sm' : 'bg-white border-slate-200 text-slate-500'}`}
                    >🇬🇧 English</button>
                </div>
            </div>

          <button
            type="button"
            onClick={loadSampleProfile}
            className="flex-1 md:flex-none inline-flex items-center justify-center gap-1 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-purple-500/10 hover:bg-purple-500 text-purple-600 hover:text-white rounded-full border border-purple-500/20 active:scale-95 transition-all text-center"
            title="Pre-fill entire form with Sarah Al-Baghdadi sample profile data"
          >
            <Sparkles size={13} className="animate-pulse" />
            Load Sample Profile
          </button>
          
          <button
            type="button"
            onClick={resetDraft}
            className="flex-grow md:flex-none px-4 py-2 text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-200 rounded-full active:scale-95 transition-all text-center"
          >
            Reset Form
          </button>

          <button
            type="button"
            onClick={onBackToApp}
            className="flex-grow md:flex-none px-4 py-2 text-xs font-bold bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 rounded-full font-sans text-center transition-all"
          >
            Hub Dashboard
          </button>
        </div>
      </div>

      <StepProgressBar />

      {/* Main Grid Content Area: Left Step content, Right CompletionMeter */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
        
        {/* Main Step container layout */}
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/10 shadow-lg min-h-[440px] flex flex-col justify-between" dir={cvLanguage === 'ar' ? 'rtl' : 'ltr'}>
            
            {/* Step form controls content render */}
            <div className="flex-1 pb-6">
              {renderActiveStep()}
            </div>

            {/* Navigation buttons bar footer */}
            <div className="flex justify-between items-center pt-6 border-t border-slate-150 dark:border-slate-900">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all outline-none ${
                  currentStep === 1
                    ? 'bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-slate-200 dark:border-slate-810'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:text-cyan-500 text-slate-705 dark:text-slate-300 active:scale-95'
                }`}
              >
                <ArrowLeft size={14} />
                Back
              </button>

              {currentStep === 1 && !isStepValid() && (
                <span className="text-[10px] text-red-500 font-bold uppercase tracking-widest leading-none text-center">
                  ⚠️ Full name & professional headline required to proceed!
                </span>
              )}

              <div className="flex gap-2">
                {currentStep > 1 && currentStep < 7 && (
                  <button
                    type="button"
                    onClick={handleSaveDraft}
                    className="rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 transition-all font-sans active:scale-95"
                  >
                    <Save size={14} />
                    Save Draft
                  </button>
                )}

                {currentStep < 7 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!isStepValid()}
                    className={`rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-md border outline-none transition-all ${
                      isStepValid()
                        ? 'bg-cyan-500 hover:bg-cyan-400 border-cyan-400 text-white hover:shadow-cyan-500/20 active:scale-95'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 border-slate-200 dark:border-slate-850 cursor-not-allowed'
                    }`}
                  >
                    Next Step
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePublish}
                    className="rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center gap-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 hover:opacity-95 text-white shadow-xl shadow-cyan-500/10 border-transparent active:scale-95 transition-all outline-none"
                  >
                    Publish Profile & Live See CV
                    <Send size={14} />
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Sidebar right column: score meter and guidelines summary */}
        <div className="lg:col-span-1 space-y-6">
          <CompletionMeter profile={draftProfile} />

          {/* Quick Checklist Widget */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 shadow-sm">
            <h4 className="brand-font text-xs font-extrabold text-slate-800 dark:text-white uppercase tracking-widest mb-3 flex items-center gap-2">
              <CheckSquare className="text-cyan-500" size={14} />
              Wizard Completion Rules
            </h4>
            
            <ul className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${draftProfile.fullName.trim() && draftProfile.headline.trim() ? 'bg-emerald-500' : 'bg-slate-350 dark:bg-slate-800'}`} />
                Basic Contact Complete (20%)
              </li>
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${draftProfile.summary.trim().length >= 100 ? 'bg-emerald-500' : 'bg-slate-350 dark:bg-slate-800'}`} />
                Summary napisane &ge;100 chars (10%)
              </li>
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${draftProfile.experience.length >= 1 ? 'bg-emerald-500' : 'bg-slate-350 dark:bg-slate-800'}`} />
                At least 1 Work Role (20%)
              </li>
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${draftProfile.education.length >= 1 ? 'bg-emerald-500' : 'bg-slate-350 dark:bg-slate-800'}`} />
                At least 1 Education spec (10%)
              </li>
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${draftProfile.skills.length >= 5 ? 'bg-emerald-500' : 'bg-slate-350 dark:bg-slate-800'}`} />
                Matchmaking Skills &ge;5 tags (20%)
              </li>
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${draftProfile.certifications.length >= 1 || draftProfile.languages.length > 1 ? 'bg-emerald-500' : 'bg-slate-350 dark:bg-slate-800'}`} />
                Certification or Extra Lang (10%)
              </li>
              <li className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${draftProfile.portfolioLinks.length >= 1 || draftProfile.portfolioFileName ? 'bg-emerald-500' : 'bg-slate-350 dark:bg-slate-800'}`} />
                Portfolio links or attachment (10%)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
