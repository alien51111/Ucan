import React from 'react';
import { useTranslationStore } from '@/store/translationStore';

export default function CompanyAbout({ company }: { company: any }) {
  const { localize } = useTranslationStore();
  
  return (
    <div className='bg-white p-6 rounded-2xl shadow-sm'>
        <h3 className="text-xl font-bold mb-4">{localize({ar: "حول الشركة", en: "About the Company"})}</h3>
        <p className='text-slate-600'>{localize(company.description)}</p>
    </div>
  );
}
