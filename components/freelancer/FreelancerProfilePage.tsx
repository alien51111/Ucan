import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';
import { getFreelancerById } from '../../data/mockFreelancers';
import { FreelancerHeader } from './FreelancerHeader';
import { FreelancerStats } from './FreelancerStats';
import { FreelancerTabs } from './FreelancerTabs';
import { FreelancerSidebar } from './FreelancerSidebar';

interface Props {
  freelancerId: string;
  onBack?: () => void;
}

export const FreelancerProfilePage: React.FC<Props> = ({ freelancerId, onBack }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);
  const profile = getFreelancerById(freelancerId);
  const [activeTab, setActiveTab] = useState('overview');

  if (!profile) {
    return (
      <div className="pt-24 pb-12 px-4 text-center min-h-screen">
        <p className="text-2xl font-bold text-slate-400">
          {t('لم يتم العثور على المستقل', 'Freelancer not found')}
        </p>
        {onBack && (
          <button onClick={onBack} className="mt-4 text-[#22B8C4] font-bold hover:underline">
            {t('العودة', 'Go Back')}
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-50 dark:bg-slate-950 text-start"
    >
      {onBack && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 hover:text-[#22B8C4] font-bold text-sm mb-4 transition-colors"
          >
            <ArrowLeft size={18} className="rtl:rotate-180" />
            {t('العودة إلى السوق', 'Back to Marketplace')}
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-6">
        <FreelancerHeader profile={profile} />
        <FreelancerStats profile={profile} />

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 min-w-0">
            <FreelancerTabs profile={profile} onTabChange={setActiveTab} />
          </div>
          {activeTab === 'overview' && (
            <div className="hidden lg:block w-80 shrink-0">
              <FreelancerSidebar profile={profile} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FreelancerProfilePage;
