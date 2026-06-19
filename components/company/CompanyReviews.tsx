import React, { useState } from 'react';
import { useTranslationStore } from '@/store/translationStore';
import WriteReviewModal from './WriteReviewModal';

export default function CompanyReviews({ company }: { company: any }) {
  const { localize } = useTranslationStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  return (
    <div className='space-y-6'>
        <div className='flex justify-between items-center'>
            <h3 className="text-xl font-bold">{localize({ar: "التقييمات", en: "Reviews"})}</h3>
            <button onClick={() => setIsModalOpen(true)} className='bg-teal-600 text-white px-6 py-2 rounded-full font-medium'>
                {localize({ar: "اكتب تقييماً", en: "Write a Review"})}
            </button>
        </div>
        {company.reviews.map((rev: any, i: number) => (
            <div key={i} className='bg-white p-4 rounded-xl shadow-sm'>
                <p className='text-sm'>{rev.pros}</p>
            </div>
        ))}
        {isModalOpen && <WriteReviewModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
