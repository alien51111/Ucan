import React, { useState } from 'react';
import { MapPin, Users, Building, Link as LinkIcon, Share2, CheckCircle2 } from 'lucide-react';
import { useTranslationStore } from '@/store/translationStore';

export default function CompanyHeader({ company }: { company: any }) {
  const { localize } = useTranslationStore();
  const title = localize(company.name);
  const industry = localize(company.industry);
  const size = localize(company.size);
  const location = localize(company.location);
  const [following, setFollowing] = useState(false);

  return (
    <div className="relative">
      {/* Cover Image */}
      <div className="h-[220px] bg-gradient-to-r from-slate-900 to-teal-800 rounded-b-none" />
      
      {/* Info Bar */}
      <div className="bg-white px-6 pb-6 pt-16 -mt-10 mx-6 rounded-2xl shadow-xl flex justify-between items-end">
        <div className="flex gap-6 items-end">
          <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center font-bold text-2xl text-slate-800 border-4 border-white -mt-40">
            {title.charAt(0)}
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            <div className="flex gap-2 items-center">
              <span className="px-3 py-1 rounded-full border border-teal-500 text-teal-600 text-xs font-medium">{industry}</span>
              {company.isVerified && <span className="flex gap-1 items-center text-amber-500 text-sm font-medium"> <CheckCircle2 size={16} /> Verified </span>}
            </div>
            <div className="flex gap-4 text-slate-500 text-sm">
                <span className="flex gap-1 items-center"><MapPin size={16}/> {location}</span>
                <span className="flex gap-1 items-center"><Users size={16}/> {size}</span>
                <span className="flex gap-1 items-center"><Building size={16}/> {company.founded}</span>
                <a href={company.website} target="_blank" className="text-teal-600 flex gap-1 items-center"><LinkIcon size={16}/> Website</a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-3">
          <div className="flex gap-2">
            <button 
                onClick={() => setFollowing(!following)}
                className={`px-6 py-2 rounded-full font-medium ${following ? 'bg-teal-600 text-white' : 'border border-teal-600 text-teal-600 bg-white'}`}
            >
                {following ? "Following ✓" : "Follow Company"}
            </button>
            <button className="border border-slate-300 rounded-full p-2 text-slate-500"><Share2 size={20}/></button>
          </div>
          <div className="flex gap-6 text-sm text-slate-600">
            <span><strong>{company.stats.openJobs}</strong> Open Jobs</span>
            <span><strong>{company.stats.followers}</strong> Followers</span>
            <span><strong>{company.stats.employees}</strong> Employees</span>
          </div>
        </div>
      </div>
    </div>
  );
}
