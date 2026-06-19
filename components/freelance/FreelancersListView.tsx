import React, { useState } from 'react';
import { useFreelanceStore } from '../../store/freelanceStore';
import { MOCK_FREELANCERS } from '../../lib/mock-data/freelancers';
import { useTranslationStore } from '../../store/translationStore';
import { Star, X } from 'lucide-react';

interface Props {
  role: 'company' | 'freelancer';
  onFreelancerSelect: (id: string) => void;
}

const FreelancersListView: React.FC<Props> = ({ role, onFreelancerSelect }) => {
  const { projects } = useFreelanceStore();
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);

  const [selectedFreelancer, setSelectedFreelancer] = useState<any | null>(null);
  const [proposalSuccess, setProposalSuccess] = useState(false);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
        {MOCK_FREELANCERS.map((profile) => (
           <div 
             key={profile.id}
             onClick={() => onFreelancerSelect(profile.id)}
             className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col items-center text-center hover:border-[#22B8C4] transition-all shadow-sm hover:shadow-xl hover:-translate-y-1 cursor-pointer"
           >
              <div className="relative mb-4">
                 <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-100 dark:border-slate-700 group-hover:border-[#22B8C4] transition-colors">
                    <img src={profile.image} alt={profile.name} className="w-full h-full object-cover" />
                 </div>
                 {profile.rating && (
                   <div className="absolute -bottom-2 -end-2 bg-white dark:bg-slate-800 px-2 py-1 rounded-full shadow-md border border-slate-100 dark:border-slate-700 flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                     <Star size={10} className="text-yellow-400 fill-yellow-400" /> {profile.rating}
                   </div>
                 )}
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-[#22B8C4] transition-colors">
                {profile.name}
              </h3>
              
              <p className="text-sm font-medium text-[#22B8C4] mb-3 uppercase tracking-wide">
                {profile.title || <span className="opacity-50 italic">No Title</span>}
              </p>

              <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 mb-6">
                 {profile.description || <span className="opacity-50 italic">No description provided yet.</span>}
              </p>

              <div className="flex flex-wrap gap-2 justify-center mb-6">
                {profile.skills?.slice(0, 3).map((skill: string) => (
                  <span key={skill} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold rounded-lg">
                    {skill}
                  </span>
                ))}
              </div>

              {role === 'company' && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedFreelancer(profile);
                    setProposalSuccess(false);
                  }}
                  className="mt-auto w-full py-2 bg-gradient-to-r from-[#22B8C4] to-[#7C3AED] text-white rounded-xl font-bold text-xs transition-transform transform active:scale-95 hover:shadow-lg hover:shadow-[#22B8C4]/30"
                >
                  {t('تقديم عرض', 'MAKE PROPOSAL')}
                </button>
              )}

              {role === 'freelancer' && (
                <span className="mt-auto text-xs font-bold text-[#22B8C4] group-hover:underline">
                  {t('عرض الملف الشخصي', 'View Profile')} →
                </span>
              )}
           </div>
        ))}
      </div>

      {/* Make Proposal to Freelancer Modal */}
      {selectedFreelancer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
           <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
             
             <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center relative">
               <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                 {t('تقديم عرض', 'Make an Offer')}
               </h2>
               <button 
                 onClick={() => { setSelectedFreelancer(null); setProposalSuccess(false); }}
                 className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
               >
                 <X size={20} />
               </button>
             </div>

             <div className="p-6">
                {!proposalSuccess ? (
                  <>
                    <div className="flex items-center gap-4 mb-6 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                       <img src={selectedFreelancer.image} alt={selectedFreelancer.name} className="w-12 h-12 rounded-full object-cover" />
                       <div>
                         <p className="font-bold text-slate-900 dark:text-white">{selectedFreelancer.name}</p>
                         <p className="text-xs text-slate-500">{selectedFreelancer.title}</p>
                       </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                          {t('اختر المشروع', 'Select Project')}
                        </label>
                        <select className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-[#22B8C4] text-sm">
                           {projects.filter(p => p.status === 'open').map(p => (
                             <option key={p.id} value={p.id}>{p.title}</option>
                           ))}
                           {projects.filter(p => p.status === 'open').length === 0 && (
                             <option disabled>{t('لا توجد مشاريع مفتوحة', 'No open projects available')}</option>
                           )}
                        </select>
                      </div>

                      <div>
                         <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                           {t('مبلغ العرض ($)', 'Offer Amount ($)')}
                         </label>
                         <input type="number" placeholder="e.g. 500" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-[#22B8C4] text-sm" />
                      </div>

                      <div>
                         <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                           {t('رسالة', 'Message')}
                         </label>
                         <textarea rows={3} placeholder={t('مرحباً، أعجبنا ملفك الشخصي...', 'Hi, we loved your profile...')} className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-[#22B8C4] resize-none text-sm"></textarea>
                      </div>
                    </div>

                    <div className="flex gap-3">
                       <button 
                         onClick={() => { setSelectedFreelancer(null); setProposalSuccess(false); }}
                         className="flex-1 py-3 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm"
                       >
                         {t('إلغاء', 'Cancel')}
                       </button>
                       <button 
                         onClick={() => setProposalSuccess(true)}
                         disabled={projects.filter(p => p.status === 'open').length === 0}
                         className="flex-1 py-3 bg-gradient-to-r from-[#22B8C4] to-[#7C3AED] text-white rounded-xl font-bold hover:shadow-lg hover:shadow-[#22B8C4]/30 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                       >
                         {t('إرسال العرض', 'Send Offer')}
                       </button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                     <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                       <Star className="text-green-500 w-8 h-8" />
                     </div>
                     <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                       {t('تم إرسال العرض!', 'Offer Sent!')}
                     </h3>
                     <p className="text-slate-500 text-sm mb-6">
                       {t(`تم إرسال عرضك إلى ${selectedFreelancer.name}`, `Your proposal has been sent to ${selectedFreelancer.name}`)}
                     </p>
                     <button
                       onClick={() => { setSelectedFreelancer(null); setProposalSuccess(false); }}
                       className="w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:opacity-90 transition-opacity"
                     >
                       {t('إغلاق', 'Close')}
                     </button>
                  </div>
                )}
             </div>

           </div>
        </div>
      )}
    </div>
  );
};

export default FreelancersListView;
