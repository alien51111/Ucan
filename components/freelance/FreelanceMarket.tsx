import React from 'react';
import { useFreelanceStore } from '../../store/freelanceStore';
import FloatingImageHero, { FloatingImage } from '../FloatingImageHero';
import { Briefcase, Users, AlertCircle } from 'lucide-react';
import { UserRole, ViewState } from '../../types';
import FreelancerProjectMarketPanel from './FreelancerProjectMarketPanel';
import CompanyProjectMarketPanel from './CompanyProjectMarketPanel';
import { useTranslationStore } from '../../store/translationStore';

interface Props {
  userRole: UserRole;
  setView: (view: ViewState) => void;
  setSelectedCompanyId: (id: string | null) => void;
  onFreelancerSelect: (id: string) => void;
}

const FreelanceMarket: React.FC<Props> = ({ userRole, setView, setSelectedCompanyId, onFreelancerSelect }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  const getSubtitle = () => {
    if (userRole === 'FREELANCER') {
      return t(
        'تصفّح العروض المتاحة، قدّم اقتراحاتك المهنية، وتابع تسليم المشاريع النشطة.',
        'Browse open bids, submit proposals, and monitor active deliverables.'
      );
    } else if (userRole === 'COMPANY') {
      return t(
        'أدر منشورات مشاريعك، تصفح المتقدمين المستقلين، وتتبع تسليم معايير العمل والمراحل بنجاح.',
        'Manage your postings, review candidates, track milestone delivery, and complete projects.'
      );
    } else {
      return t(
        'تواصل مع أفضل المواهب والخبراء وباشر في اقتناص الفرص والمشاريع المفتوحة.',
        'Connect with independent contractor talent and enterprise RFP opportunities.'
      );
    }
  };

  const heroImages: FloatingImage[] = [
    {
      src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
      alt: 'Sarah Al-Baghdadi',
      position: 'left',
      glowColor: 'rgba(34,211,238,0.4)',
      useCardMask: true,
    },
    {
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
      alt: 'Ahmed Codes',
      position: 'right',
      glowColor: 'rgba(236,72,153,0.4)',
      useCardMask: true,
    },
    {
      src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
      alt: 'Noor The Creative',
      position: 'bottom',
      glowColor: 'rgba(59,130,246,0.4)',
      useCardMask: true,
    },
  ];

  const renderMarketplaceContent = () => {
    if (userRole === 'FREELANCER') {
      return <FreelancerProjectMarketPanel setView={setView} setSelectedCompanyId={setSelectedCompanyId} onFreelancerSelect={onFreelancerSelect} />;
    } else if (userRole === 'COMPANY') {
      return <CompanyProjectMarketPanel onFreelancerSelect={onFreelancerSelect} />;
    } else {
      return (
        <div className="max-w-xl mx-auto py-16 px-6 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col items-center justify-center space-y-4 animate-fade-in">
          <div className="w-16 h-16 bg-amber-100 dark:bg-amber-955/35 text-amber-500 rounded-full flex items-center justify-center">
            <AlertCircle size={32} />
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white">
            {t('منطقة مقيدة بالحساب المهني', 'Role Restricted Area')}
          </h3>
          <p className="text-sm text-slate-500 leading-relaxed">
            {t(
                <>هذا القسم مخصص حصرياً للمستقلين وممثلي الشركات. نوع الحساب الحالي الخاص بك هو <strong className="text-cyan-500">{userRole.replace('_', ' ')}</strong>.</>,
                <>This section is for Freelancers and Companies only. Your current ecosystem role is set to <strong className="text-cyan-500">{userRole.replace('_', ' ')}</strong>.</>
            )}
          </p>
          <p className="text-xs text-slate-400">
            {t(
              'يرجى الضغط على القائمة العلوية واختيار حساب مستقل أو شركة للتفاعل مع منصة المشاريع الحرة.',
              'Please press the settings dropdown to choose your platform role to act as a Freelance Professional or Hiring Enterprise.'
            )}
          </p>
        </div>
      );
    }
  };

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-slate-50 dark:bg-slate-950 overflow-x-hidden pt-12 text-start">
      {/* Universal Floating Image Hero Treatment */}
      <FloatingImageHero 
        title={t("سوق المشاريع الحرة", "PROJECT MARKETPLACE")}
        subtitle={getSubtitle()}
        images={heroImages}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="w-full">
          {renderMarketplaceContent()}
        </div>
      </div>
    </div>
  );
};

export default FreelanceMarket;
