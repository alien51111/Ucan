import React from 'react';
import { useTranslationStore } from '@/store/translationStore';

export default function CompanyOverview({ company }: { company: any }) {
  const { localize } = useTranslationStore();
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        {/* SNAPSHOT */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-xl font-bold mb-4">{localize({ar: "لمحة عن الشركة", en: "Company Snapshot"})}</h3>
            <p className="text-slate-600 mb-4">{localize(company.description)}</p>
            <div className="flex gap-2">
                <span className="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-sm">{localize(company.industry)}</span>
            </div>
        </div>

        {/* WHY US */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-xl font-bold mb-4">{localize({ar: "لماذا نعمل معنا؟", en: "Why Work With Us?"})}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {company.whyUs.map((item: any, i: number) => (
                    <div key={i} className="p-4 border border-slate-100 rounded-xl">
                        <div className="text-2xl mb-2">{item.icon}</div>
                        <h4 className="font-bold">{localize(item.title)}</h4>
                        <p className="text-sm text-slate-500">{localize(item.description)}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* QUICK INFO */}
        <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-xl font-bold mb-4">{localize({ar: "معلومات سريعة", en: "Quick Info"})}</h3>
            <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                    <span className="text-slate-500">{localize({ar: "القطاع:", en: "Sector:"})}</span>
                    <span className='font-medium'>{localize(company.industry)}</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
