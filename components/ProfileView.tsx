import React, { useState } from 'react';
import { UserProfile } from '../types';
import { MapPin, Star, Mail, Phone, Edit3, Check, X, Briefcase, Globe } from 'lucide-react';

interface ProfileViewProps {
  profile: UserProfile | null;
  currentUserRole: string;
  onBack: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ profile, currentUserRole, onBack }) => {
  // Mocking "Is this my profile?" - In a real app, compare profile.id with auth.currentUser.id
  // For demo, we allow editing if we clicked it, simulating a personal view or edit mode.
  const [isEditing, setIsEditing] = useState(false);
  
  // Local state for editing
  const [localProfile, setLocalProfile] = useState<UserProfile | null>(profile);

  if (!localProfile) return null;

  const handleSave = () => {
    setIsEditing(false);
    // In real app, API call to save data here
  };

  const handleCancel = () => {
    setLocalProfile(profile);
    setIsEditing(false);
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen animate-fade-in">
      
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="mb-8 text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 font-bold flex items-center gap-2 transition-colors"
      >
        ← Back
      </button>

      {/* Main Profile Card */}
      <div className="glass-panel rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl relative">
        
        {/* Background Banner */}
        <div className="h-48 md:h-64 bg-gradient-to-r from-cyan-600 to-blue-700 relative">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
           
           {/* Edit Button (Top Right) */}
           {!isEditing ? (
             <button 
               onClick={() => setIsEditing(true)}
               className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all"
             >
               <Edit3 size={16} /> Edit Profile
             </button>
           ) : (
             <div className="absolute top-6 right-6 flex gap-2">
               <button 
                 onClick={handleSave}
                 className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-lg"
               >
                 <Check size={16} /> Save Changes
               </button>
               <button 
                 onClick={handleCancel}
                 className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all"
               >
                 <X size={16} /> Cancel
               </button>
             </div>
           )}
        </div>

        <div className="px-8 pb-12">
          <div className="flex flex-col md:flex-row gap-8 items-start -mt-24 md:-mt-32">
            
            {/* 1. Profile Picture (Left, Big & Rounded) */}
            <div className="relative group">
               <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-8 border-white dark:border-slate-900 shadow-2xl overflow-hidden bg-slate-200">
                 <img 
                   src={localProfile.image} 
                   alt={localProfile.name} 
                   className="w-full h-full object-cover"
                 />
                 {isEditing && (
                   <div className="absolute inset-0 bg-black/50 flex items-center justify-center cursor-pointer">
                     <span className="text-white font-bold text-sm">Change Photo</span>
                   </div>
                 )}
               </div>
               {/* Verified Badge */}
               <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 bg-blue-500 text-white p-2 rounded-full shadow-lg border-4 border-white dark:border-slate-900">
                 <Check size={20} />
               </div>
            </div>

            {/* 2. Text Content (Right) */}
            <div className="flex-1 pt-4 md:pt-32">
              
              {/* Name Section */}
              <div className="mb-4">
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white brand-font mb-2">
                  Hey! I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">{localProfile.name}</span>
                </h1>
                
                {/* Location & Rating Row */}
                <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400 text-sm font-bold mb-4">
                  <span className="flex items-center gap-1"><MapPin size={16} className="text-cyan-500" /> {localProfile.location}</span>
                  {localProfile.rating && (
                    <span className="flex items-center gap-1"><Star size={16} className="text-yellow-400 fill-yellow-400" /> {localProfile.rating} Rating</span>
                  )}
                  {localProfile.hourlyRate && (
                     <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full border border-green-200 dark:border-green-800">
                       {localProfile.hourlyRate}
                     </span>
                  )}
                </div>
              </div>

              {/* Job Title */}
              <div className="mb-6">
                {isEditing ? (
                  <div className="mb-2">
                    <label className="text-xs uppercase font-bold text-slate-400">Job Title</label>
                    <input 
                      type="text" 
                      value={localProfile.title || ''}
                      onChange={(e) => setLocalProfile({...localProfile, title: e.target.value})}
                      className="w-full p-2 bg-slate-100 dark:bg-slate-800 rounded border border-slate-300 dark:border-slate-700 outline-none focus:border-cyan-500"
                      placeholder="e.g. Senior Graphic Designer"
                    />
                  </div>
                ) : (
                  <h2 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
                    <Briefcase size={24} />
                    {localProfile.title || <span className="opacity-50 italic">No job title yet</span>}
                  </h2>
                )}
              </div>

              {/* Description */}
              <div className="mb-8 max-w-2xl">
                {isEditing ? (
                   <div>
                    <label className="text-xs uppercase font-bold text-slate-400">About Me</label>
                    <textarea 
                      value={localProfile.description || ''}
                      onChange={(e) => setLocalProfile({...localProfile, description: e.target.value})}
                      className="w-full p-3 bg-slate-100 dark:bg-slate-800 rounded border border-slate-300 dark:border-slate-700 outline-none focus:border-cyan-500 h-32 resize-none"
                      placeholder="Tell us about your skills and experience..."
                    />
                  </div>
                ) : (
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    {localProfile.description || <span className="opacity-50 italic">No description yet.</span>}
                  </p>
                )}
              </div>

              {/* Skills Tags */}
              {localProfile.skills && localProfile.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {localProfile.skills.map(skill => (
                    <span key={skill} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-sm border border-slate-200 dark:border-slate-700">
                      {skill}
                    </span>
                  ))}
                  {isEditing && (
                    <button className="px-4 py-2 border border-dashed border-slate-300 dark:border-slate-600 text-slate-400 rounded-xl font-bold text-sm hover:text-cyan-500 hover:border-cyan-500">
                      + Add Skill
                    </button>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
                <button className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:shadow-cyan-500/25 transition-all">
                  <Mail size={18} /> Contact Me
                </button>
                <button className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                   <Globe size={18} /> View Portfolio
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;