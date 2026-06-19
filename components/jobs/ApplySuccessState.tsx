import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';

interface ApplySuccessStateProps {
  companyName: string;
  onTrackApplications: () => void;
  onBackToJobs: () => void;
}

export const ApplySuccessState: React.FC<ApplySuccessStateProps> = ({
  companyName,
  onTrackApplications,
  onBackToJobs,
}) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
      <div className="mb-6 animate-scale-in">
        <CheckCircle2 size={80} className="text-teal-500" strokeWidth={1.5} />
      </div>

      <h2 className="text-2xl font-black text-slate-900 mb-2">
        {t('تم إرسال طلبك بنجاح! 🎉', 'Application Submitted Successfully! 🎉')}
      </h2>
      <p className="text-slate-500 text-sm mb-8 max-w-xs">
        {t(
          `ستتلقى إشعاراً عندما تراجع ${companyName} طلبك`,
          `You'll be notified when ${companyName} reviews your application`
        )}
      </p>

      <div className="w-full space-y-3">
        <button
          onClick={onTrackApplications}
          className="w-full py-3.5 bg-teal-600 hover:bg-teal-500 text-white rounded-full font-bold transition-colors"
        >
          {t('متابعة طلباتي', 'Track My Applications')}
        </button>
        <button
          onClick={onBackToJobs}
          className="w-full py-3.5 border-2 border-slate-200 text-slate-600 rounded-full font-bold hover:bg-slate-50 transition-colors"
        >
          {t('العودة للوظائف', 'Back to Jobs')}
        </button>
      </div>

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.5); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
          animation: scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
