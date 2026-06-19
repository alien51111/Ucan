import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslationStore } from '../../store/translationStore';
import { PortfolioItem } from '../../data/mockFreelancers';

interface Props {
  item: PortfolioItem | null;
  onClose: () => void;
}

export const PortfolioLightbox: React.FC<Props> = ({ item, onClose }) => {
  const { lang } = useTranslationStore();
  const t = (ar: string, en: string) => (lang === 'ar' ? ar : en);
  const [imgIndex, setImgIndex] = useState(0);

  if (!item) return null;

  const images = [item.image];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="relative">
          <img
            src={images[imgIndex]}
            alt={t(item.titleAr, item.titleEn)}
            className="w-full aspect-video object-cover rounded-t-2xl"
          />
          {images.length > 1 && (
            <>
              <button
                onClick={() => setImgIndex((i) => (i > 0 ? i - 1 : images.length - 1))}
                className="absolute start-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setImgIndex((i) => (i < images.length - 1 ? i + 1 : 0))}
                className="absolute end-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
          <button
            onClick={onClose}
            className="absolute top-4 end-4 p-2 bg-black/50 rounded-full text-white hover:bg-black/70"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t(item.titleAr, item.titleEn)}
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            {t(item.descriptionAr, item.descriptionEn)}
          </p>

          <div>
            <h4 className="text-sm font-bold text-slate-500 uppercase mb-2">
              {t('الأدوات المستخدمة', 'Tools Used')}
            </h4>
            <div className="flex flex-wrap gap-2">
              {item.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-full border border-[#22B8C4] text-[#22B8C4] text-xs font-bold"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
            <h4 className="text-sm font-bold text-green-700 dark:text-green-400 mb-1">
              {t('النتائج', 'Outcome')}
            </h4>
            <p className="text-green-800 dark:text-green-300">{t(item.outcomeAr, item.outcomeEn)}</p>
          </div>

          {item.testimonialAr && (
            <blockquote className="border-s-4 border-[#7C3AED] ps-4 italic text-slate-600 dark:text-slate-400">
              &ldquo;{t(item.testimonialAr, item.testimonialEn || '')}&rdquo;
              {item.testimonialAuthor && (
                <footer className="text-sm font-bold mt-2 not-italic">— {item.testimonialAuthor}</footer>
              )}
            </blockquote>
          )}
        </div>
      </div>
    </div>
  );
};
