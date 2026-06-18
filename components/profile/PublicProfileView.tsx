import React, { useState, useEffect } from 'react';
import { useProfileDraftStore } from '../../store/profileDraftStore';
import { sampleProfile } from '../../lib/mock-data/sampleProfile';
import { ProfilePreviewCard } from './ProfilePreviewCard';
import { Sparkles, MapPin, Award, BookOpen, Briefcase, ChevronLeft, ShieldCheck, Mail, Phone, ExternalLink } from 'lucide-react';

interface PublicProfileViewProps {
  username?: string;
  onBack: () => void;
}

export const PublicProfileView: React.FC<PublicProfileViewProps> = ({ 
  username = 'sarah-al-baghdadi', 
  onBack 
}) => {
  const { draftProfile } = useProfileDraftStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate brief skeleton loading state matching the CV shapes
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1250);
    return () => clearTimeout(timer);
  }, [username]);

  // Determine which profile details to display
  // If the published profile exists and corresponds to the loaded view, use it, otherwise show Sarah
  const activeProfile = (username.toLowerCase().includes('sarah') || draftProfile.fullName === '') 
    ? sampleProfile 
    : draftProfile;

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 mt-16 animate-fade-in space-y-6">
        
        {/* Skeleton Back button */}
        <div className="h-5 w-24 bg-slate-200 dark:bg-slate-800 rounded animate-pulse" />

        {/* PROFILE SKELETON CARDS MATCHING FINAL LAYOUT */}
        <div className="w-full bg-white dark:bg-slate-950 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-900 shadow-xl">
          
          {/* Skeleton Banner */}
          <div className="h-44 bg-slate-200 dark:bg-slate-900 animate-pulse relative" />

          {/* Skeleton Content body */}
          <div className="px-6 md:px-8 pb-8 relative">
            
            {/* Pulsing Avatar overlapping banner */}
            <div className="absolute -top-16 left-6 md:left-8">
              <div className="w-28 h-28 rounded-full bg-slate-300 dark:bg-slate-800 border-4 border-white dark:border-slate-950 animate-pulse" />
            </div>

            {/* Pulsing Metadata layout */}
            <div className="pt-14 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-2.5 flex-1 max-w-md">
                <div className="h-7 bg-slate-300 dark:bg-slate-800 rounded-lg animate-pulse w-2/3" />
                <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded-md animate-pulse w-1/2" />
                <div className="flex gap-4 pt-1">
                  <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded-md animate-pulse w-24" />
                  <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded-md animate-pulse w-16" />
                </div>
              </div>
              
              <div className="h-20 bg-slate-100 dark:bg-slate-900 rounded-2xl animate-pulse w-full md:w-64" />
            </div>

            {/* Divider line spacing */}
            <hr className="my-6 border-slate-200 dark:border-slate-900" />

            {/* Pulsing Summary profile blocks */}
            <div className="space-y-3">
              <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded animate-pulse w-32" />
              <div className="h-16 bg-slate-100 dark:bg-slate-900 rounded-2xl animate-pulse" />
            </div>

            {/* Section card templates */}
            <div className="space-y-4 mt-6">
              {[1, 2, 3].map((sect) => (
                <div key={sect} className="border border-slate-150 dark:border-slate-900 rounded-xl overflow-hidden p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="h-4 bg-slate-300 dark:bg-slate-850 rounded animate-pulse w-44" />
                    <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded animate-pulse w-6" />
                  </div>
                  <div className="space-y-2 pt-2">
                    <div className="h-4 bg-slate-150 dark:bg-slate-900 rounded-md animate-pulse w-5/6" />
                    <div className="h-3.5 bg-slate-150 dark:bg-slate-900 rounded-md animate-pulse w-2/3" />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 mt-16 animate-fade-in space-y-6">
      
      {/* Back button navigates out of public preview */}
      <button 
        type="button"
        onClick={onBack}
        className="rounded-full px-4 py-2 font-bold text-xs bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-cyan-500 hover:border-cyan-500/50 flex items-center gap-1.5 transition-all shadow-sm active:scale-95"
      >
        <ChevronLeft size={14} />
        Back to App Hub
      </button>

      {/* Main complete CV presentation */}
      <ProfilePreviewCard profile={activeProfile} previewMode={false} />

      {/* Footer disclaimer badge */}
      <div className="text-center p-6 bg-slate-100/30 dark:bg-slate-900/10 border border-slate-200/50 dark:border-slate-850 rounded-2xl max-w-xl mx-auto text-xs text-slate-500 leading-normal">
        <Sparkles className="text-cyan-400 mx-auto mb-2 animate-spin-slow" size={20} />
        This is a secured, cryptographic public profile hosted under the **UCAN Platforms Iraqi Labor Network**. Contact details are verified via decentralized business registry codes.
      </div>

    </div>
  );
};
