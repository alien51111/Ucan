import React, { useState } from 'react';
import { useTranslationStore } from '@/store/translationStore';
import CompanyOverview from './CompanyOverview';
import CompanyJobs from './CompanyJobs';
import CompanyTeam from './CompanyTeam';
import CompanyReviews from './CompanyReviews';
import CompanyAbout from './CompanyAbout';

export default function CompanyTabs({ company }: { company: any }) {
  const { localize } = useTranslationStore();
  const [activeTab, setActiveTab] = useState('overview');
  
  const tabs = [
    { id: 'overview', name: { ar: 'نظرة عامة', en: 'Overview' } },
    { id: 'jobs', name: { ar: 'الوظائف المتاحة', en: 'Open Jobs' } },
    { id: 'team', name: { ar: 'فريق العمل', en: 'Our Team' } },
    { id: 'reviews', name: { ar: 'التقييمات', en: 'Reviews' }, },
    { id: 'about', name: { ar: 'عن الشركة', en: 'About' } },
  ];
  
  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <CompanyOverview company={company} />;
      case 'jobs': return <CompanyJobs company={company} />;
      case 'team': return <CompanyTeam company={company} />;
      case 'reviews': return <CompanyReviews company={company} />;
      case 'about': return <CompanyAbout company={company} />;
      default: return <CompanyOverview company={company} />;
    }
  };

  return (
    <div className="mt-8">
      <div className="sticky top-0 bg-white border-b border-slate-200 z-10 px-6">
        <div className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 font-medium border-b-2 ${activeTab === tab.id ? 'border-teal-600 text-teal-600' : 'border-transparent text-slate-500'}`}
            >
              {localize(tab.name)}
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {renderContent()}
      </div>
    </div>
  );
}
