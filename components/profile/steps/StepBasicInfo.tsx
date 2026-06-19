import React, { useState } from 'react';
import { useProfileDraftStore } from '../../../store/profileDraftStore';
import { iraqGovernorates } from '../../../lib/mock-data/iraqGovernorates';
import { User, Briefcase, MapPin, Phone, Mail, ToggleLeft, ToggleRight, Sparkles } from 'lucide-react';

export const StepBasicInfo: React.FC = () => {
  const { draftProfile, updateDraftField, cvLanguage } = useProfileDraftStore();
  const [photoInput, setPhotoInput] = useState('');
  const [localError, setLocalError] = useState('');

  // ... (rest of code)
  
  // Field labels and placeholders based on cvLanguage
  const labels = {
    fullName: cvLanguage === 'ar' ? 'الاسم الكامل *' : 'Full Name *',
    headline: cvLanguage === 'ar' ? 'المسمى المهني / العنوان *' : 'Professional Headline / Title *',
    governorate: cvLanguage === 'ar' ? 'المحافظة *' : 'Iraqi Governorate *',
    phone: cvLanguage === 'ar' ? 'رقم الهاتف' : 'Corporate Mobile Phone Number',
    visible: cvLanguage === 'ar' ? 'مرئي للشركات الموثوقة' : 'Visible to Verified Companies',
    // ... etc
  };
  // placeholders...
  // ... update inputs to use dir={cvLanguage === 'ar' ? 'rtl' : 'ltr'} and {labels}

  // Preset professional headshots for quick trial!
  const presets = [
    { name: 'Sarah', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&h=150&fit=crop' },
    { name: 'Ali', url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&h=150&fit=crop' },
    { name: 'Zainab', url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&h=150&fit=crop' },
    { name: 'Mustafa', url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&h=150&fit=crop' }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setLocalError('Photo must be smaller than 2MB');
        return;
      }
      setLocalError('');
      const reader = new FileReader();
      reader.onloadend = () => {
        updateDraftField('photoUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const setPresetPhoto = (url: string) => {
    setLocalError('');
    updateDraftField('photoUrl', url);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
        <h3 className="brand-font text-lg font-bold text-slate-800 dark:text-wrap dark:text-white uppercase tracking-wider flex items-center gap-2">
          <User className="text-cyan-500" size={20} />
          Step 1: Contact & Personal Identity
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Set up your primary profile card elements. Fields labeled * are essential to proceed.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Photo Uploader Section */}
        <div className="p-5 bg-slate-50/50 dark:bg-slate-900/30 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center">
          <h4 className="font-bold text-xs uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-4">
            Profile Face Photo
          </h4>

          {/* Profile circular preview */}
          <div className="relative w-28 h-28 rounded-full border-4 border-cyan-500/20 bg-slate-200 dark:bg-slate-800 overflow-hidden shadow-lg mb-4 flex items-center justify-center">
            {draftProfile.photoUrl ? (
              <img 
                src={draftProfile.photoUrl} 
                alt="Profile Preview" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <User size={48} className="text-slate-400 dark:text-slate-600" />
            )}
          </div>

          {/* Browse local photo input */}
          <label className="block w-full">
            <span className="sr-only">Choose profile photo</span>
            <input 
              type="file" 
              accept="image/*"
              onChange={handleFileChange}
              className="block w-full text-xs text-slate-500 dark:text-slate-400
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-xs file:font-semibold
                file:bg-cyan-50 file:text-cyan-700
                hover:file:bg-cyan-100
                dark:file:bg-cyan-950/40 dark:file:text-cyan-400
                file:cursor-pointer cursor-pointer"
            />
          </label>
          
          {localError && (
            <p className="text-[11px] text-red-500 mt-2 font-medium">{localError}</p>
          )}

          {/* Preset headshots for ease */}
          <div className="mt-5 w-full">
            <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider mb-2 flex items-center justify-center gap-1">
              <Sparkles size={11} className="text-cyan-400 animate-pulse" />
              Quick Demo portraits
            </p>
            <div className="flex gap-2 justify-center">
              {presets.map((pres, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setPresetPhoto(pres.url)}
                  className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all ${
                    draftProfile.photoUrl === pres.url ? 'border-cyan-500 scale-110 shadow-md ring-2 ring-cyan-500/20' : 'border-slate-300 dark:border-slate-800 opacity-70 hover:opacity-100'
                  }`}
                  title={`Use photo setup for ${pres.name}`}
                >
                  <img src={pres.url} alt={pres.name} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Textual Entry Fields */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Full name entry */}
          <div>
            <label className={`block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1.5 ${cvLanguage === 'ar' ? 'text-right' : 'text-left'}`}>
              {cvLanguage === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
            </label>
            <div className="relative">
              <span className={`absolute inset-y-0 ${cvLanguage === 'ar' ? 'right-0 pr-3.5' : 'left-0 pl-3.5'} flex items-center text-slate-400`}>
                <User size={15} />
              </span>
              <input
                type="text"
                required
                dir={cvLanguage === 'ar' ? 'rtl' : 'ltr'}
                value={draftProfile.fullName}
                onChange={(e) => updateDraftField('fullName', e.target.value)}
                placeholder={cvLanguage === 'ar' ? "مثال: سارة البغدادي" : "e.g. Sarah Al-Baghdadi"}
                className={`w-full ${cvLanguage === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold`}
              />
            </div>
          </div>

          {/* Title/Headline entry */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1.5">
              Professional Headline / Title *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                <Briefcase size={15} />
              </span>
              <input
                type="text"
                required
                value={draftProfile.headline}
                onChange={(e) => updateDraftField('headline', e.target.value)}
                placeholder="e.g. Senior Architectural Designer or Web Developer"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
              />
            </div>
          </div>

          {/* Location Governorates and Email info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Location select list */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1.5">
                Iraqi Governorate *
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <MapPin size={15} />
                </span>
                <select
                  value={draftProfile.location}
                  onChange={(e) => updateDraftField('location', e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
                >
                  {iraqGovernorates.map((gov) => (
                    <option key={gov} value={gov}>
                      {gov}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Read-only account email */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 tracking-wider mb-1.5">
                Email Address (Read-only Account)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Mail size={15} />
                </span>
                <input
                  type="email"
                  disabled
                  value={draftProfile.email}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500 transition-all text-sm font-medium cursor-not-allowed"
                />
              </div>
            </div>

          </div>

          {/* Corporate Phone & Toggles */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/20 border border-slate-200/60 dark:border-slate-800/80 space-y-3.5">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1.5">
                Corporate Mobile Phone Number
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                  <Phone size={15} />
                </span>
                <input
                  type="tel"
                  value={draftProfile.phone || ''}
                  onChange={(e) => updateDraftField('phone', e.target.value)}
                  placeholder="e.g. +964 770 123 4567"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-sm font-semibold"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wide">
                  Visible to verified companies
                </p>
                <p className="text-[10px] text-slate-400 leading-none">
                  If deactivated, recruiters can only contact you via your secured UCAN system email.
                </p>
              </div>
              <button
                type="button"
                onClick={() => updateDraftField('phoneVisible', !draftProfile.phoneVisible)}
                className="text-cyan-500 dark:text-cyan-400 p-1 hover:scale-105 active:scale-95 transition-all"
              >
                {draftProfile.phoneVisible ? (
                  <ToggleRight size={32} className="stroke-1.5 fill-cyan-500/20" />
                ) : (
                  <ToggleLeft size={32} className="text-slate-400 dark:text-slate-600 stroke-1.5" />
                )}
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
