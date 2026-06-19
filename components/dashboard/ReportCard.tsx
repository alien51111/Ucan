import React from "react";
import { Download, Eye } from "lucide-react";

export interface ReportItem {
  id: string;
  icon: string;
  category: string;
  title: string;
  description: string;
  lastGenerated: string;
}

interface ReportCardProps {
  report: ReportItem;
  lang: "ar" | "en";
  onPreview: (id: string) => void;
  onDownload: (id: string) => void;
}

export const ReportCard: React.FC<ReportCardProps> = ({
  report,
  lang,
  onPreview,
  onDownload,
}) => {
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);

  return (
    <div
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="flex justify-between items-start mb-3">
        <span className="text-2xl">{report.icon}</span>
        <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-1 rounded-full">
          {report.category}
        </span>
      </div>
      <h4 className="font-bold text-slate-800 dark:text-white mb-1">
        {report.title}
      </h4>
      <p className="text-xs text-slate-500 mb-4 flex-1">{report.description}</p>
      <div className="border-t border-slate-100 dark:border-slate-800 pt-3 mb-4">
        <p className="text-xs text-slate-400">
          {t("آخر إنشاء:", "Last generated:")} {report.lastGenerated}
        </p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onPreview(report.id)}
          className="flex-1 text-xs font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 px-3 py-2 rounded-lg hover:border-[#22B8C4] hover:text-[#22B8C4] transition-colors flex items-center justify-center gap-1"
        >
          <Eye size={12} /> {t("معاينة", "Preview")}
        </button>
        <button
          onClick={() => onDownload(report.id)}
          className="flex-1 text-xs font-bold text-white bg-[#22B8C4] hover:bg-[#1da3ae] px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
        >
          <Download size={12} /> {t("تنزيل PDF", "Download PDF")}
        </button>
      </div>
    </div>
  );
};
