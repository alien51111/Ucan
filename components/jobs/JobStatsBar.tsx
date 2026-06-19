import React from 'react';
import { useTranslationStore } from '../../store/translationStore';

export const JobStatsBar: React.FC = () => {
    const { lang, t } = useTranslationStore();
    const t_str = (ar: string, en: string) => lang === 'ar' ? ar : en;

    const stats = [
        { label: t_str("إجمالي الوظائف", "Total Jobs"), value: 45, color: 'text-slate-900' },
        { label: t_str("وظائف نشطة", "Active Jobs"), value: 32, color: 'text-green-600' },
        { label: t_str("انتهت مدتها", "Expired"), value: 8, color: 'text-red-600' },
        { label: t_str("مسودات", "Drafts"), value: 5, color: 'text-slate-500' },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {stats.map((stat, i) => (
                <div key={i} className="glass-panel p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                    <p className="text-slate-500 text-xs font-bold uppercase mb-1">{stat.label}</p>
                    <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
                </div>
            ))}
        </div>
    );
};
