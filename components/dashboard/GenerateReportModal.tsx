import React, { useState } from "react";
import { X } from "lucide-react";

interface GenerateReportModalProps {
  lang: "ar" | "en";
  isOpen: boolean;
  onClose: () => void;
  reportTypes: { id: string; label: string }[];
  onGenerate: (reportType: string, format: string) => void;
}

export const GenerateReportModal: React.FC<GenerateReportModalProps> = ({
  lang,
  isOpen,
  onClose,
  reportTypes,
  onGenerate,
}) => {
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const [reportType, setReportType] = useState(reportTypes[0]?.id ?? "");
  const [dateFrom, setDateFrom] = useState("2026-06-01");
  const [dateTo, setDateTo] = useState("2026-06-19");
  const [format, setFormat] = useState<"PDF" | "Excel" | "CSV">("PDF");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4">
      <div
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <button
          onClick={onClose}
          className="absolute top-4 end-4 text-slate-400 hover:text-slate-600"
        >
          <X size={20} />
        </button>
        <h3 className="text-xl font-black text-slate-800 dark:text-white mb-6">
          {t("إنشاء تقرير مخصص", "Generate Custom Report")}
        </h3>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">
              {t("نوع التقرير", "Report Type")}
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
            >
              {reportTypes.map((rt) => (
                <option key={rt.id} value={rt.id}>
                  {rt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">
                {t("من", "From")}
              </label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">
                {t("إلى", "To")}
              </label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">
              {t("الصيغة", "Format")}
            </label>
            <div className="flex gap-2">
              {(["PDF", "Excel", "CSV"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFormat(f)}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-colors ${
                    format === f
                      ? "bg-[#7C3AED] text-white border-[#7C3AED]"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-[#7C3AED]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              onGenerate(reportType, format);
              onClose();
            }}
            className="w-full bg-[#22B8C4] hover:bg-[#1da3ae] text-white py-3 rounded-xl font-bold transition-colors"
          >
            {t("إنشاء", "Generate")}
          </button>
        </div>
      </div>
    </div>
  );
};
