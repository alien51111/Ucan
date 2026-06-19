import React from 'react';
import { useTranslationStore } from '@/store/translationStore';

export default function WriteReviewModal({ onClose }: { onClose: () => void }) {
  const { localize } = useTranslationStore();
  
  return (
    <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center'>
        <div className='bg-white p-6 rounded-2xl w-full max-w-lg'>
             <h3 className='text-xl font-bold mb-4'>{localize({ar: "اكتب تقييماً", en: "Write a Review"})}</h3>
             <button onClick={onClose} className='w-full bg-teal-600 text-white rounded-full py-2'>{localize({ar: "إغلاق", en: "Close"})}</button>
        </div>
    </div>
  );
}
