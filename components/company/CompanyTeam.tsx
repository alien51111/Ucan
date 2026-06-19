import React from 'react';
import { useTranslationStore } from '@/store/translationStore';

export default function CompanyTeam({ company }: { company: any }) {
  const { localize } = useTranslationStore();
  
  return (
    <div className='grid grid-cols-2 md:grid-cols-3 gap-4'>
        {company.team.map((member: any, i: number) => (
            <div key={i} className='p-4 border border-slate-100 rounded-xl flex items-center gap-3'>
                <div className='w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500'>
                    {member.name.charAt(0)}
                </div>
                <div>
                    <h4 className='font-bold'>{member.name}</h4>
                    <p className='text-xs text-teal-600'>{member.role}</p>
                </div>
            </div>
        ))}
    </div>
  );
}
