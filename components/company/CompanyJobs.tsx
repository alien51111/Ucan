import React from 'react';
import { useTranslationStore } from '@/store/translationStore';
// Assuming JobCard exists from job listings page as per instructions
// import JobCard from '@/components/jobs/JobCard'; 

export default function CompanyJobs({ company }: { company: any }) {
  const { localize } = useTranslationStore();
  
  return (
    <div className='space-y-4'>
        <h3 className="text-xl font-bold">{localize({ar: "آخر الوظائف المنشورة", en: "Latest Open Positions"})}</h3>
        <div className='p-4 border-2 border-dashed border-slate-200 rounded-xl text-center text-slate-500'>
            {localize({ar: "العمل جارٍ على عرض الوظائف...", en: "Jobs are being loaded..."})}
        </div>
    </div>
  );
}
