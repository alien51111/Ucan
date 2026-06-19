import React from "react";
import { Brain } from "lucide-react";

export type DashboardTab = "EXECUTIVE" | "SALES" | "OPS" | "INTELLIGENCE";

interface AIAnalysisCardProps {
  activeTab: DashboardTab;
  lang: "ar" | "en";
  onViewReport: () => void;
  onNudgeContracts?: () => void;
  onViewCandidates?: () => void;
  onTakeAction?: () => void;
  onViewFreelancers?: () => void;
}

export const AIAnalysisCard: React.FC<AIAnalysisCardProps> = ({
  activeTab,
  lang,
  onViewReport,
  onNudgeContracts,
  onViewCandidates,
  onTakeAction,
  onViewFreelancers,
}) => {
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);

  // ✓ ai-banner-content updated
  const insightText: Record<DashboardTab, string> = {
    EXECUTIVE: t(
      "لديك 3 مرشحين مطابقين بنسبة أعلى من 90٪ لوظيفة 'مهندس برمجيات أول' — يُنصح بجدولة المقابلات هذا الأسبوع.",
      "3 candidates match above 90% for 'Senior Software Engineer' — scheduling interviews this week is recommended."
    ),
    SALES: t(
      "مرشح في مرحلة 'عرض نهائي' لم يُتخذ قرار بشأنه منذ 5 أيام — قد يقبل عرضاً من شركة منافسة.",
      "A candidate in 'Final Offer' stage has had no decision for 5 days — risk of losing to a competitor."
    ),
    OPS: t(
      "مشروع 'تصميم واجهة المستخدم' لم يُسنَد بعد — 4 مستقلين متاحون بتقييم 4.8+ وخبرة مطابقة.",
      "'UI Design' project unassigned — 4 freelancers available with 4.8+ rating and matching skills."
    ),
    INTELLIGENCE: t(
      "معدل قبول العروض هذا الشهر 60٪ — أقل من المتوسط. يُنصح بمراجعة حزمة الرواتب المقدمة.",
      "Offer acceptance rate this month is 60% — below average. Reviewing your compensation package is recommended."
    ),
  };

  const ctaLabels: Record<DashboardTab, string> = {
    EXECUTIVE: t("عرض المرشحين", "View Candidates"),
    SALES: t("اتخاذ قرار", "Take Action"),
    OPS: t("عرض المستقلين", "View Freelancers"),
    INTELLIGENCE: t("عرض التقرير", "View Report"),
  };

  const handleCta = (e: React.MouseEvent) => {
    e.stopPropagation();
    switch (activeTab) {
      case "EXECUTIVE":
        onViewCandidates?.();
        break;
      case "SALES":
        onTakeAction?.() ?? onNudgeContracts?.();
        break;
      case "OPS":
        onViewFreelancers?.();
        break;
      case "INTELLIGENCE":
        onViewReport();
        break;
    }
  };

  return (
    <div
      className="bg-gradient-to-r from-[#0F172A] to-slate-900 rounded-2xl p-6 relative overflow-hidden shadow-xl group cursor-pointer"
      onClick={handleCta}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
        <Brain size={120} className="text-white" />
      </div>
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-[#22B8C4]/20 text-[#22B8C4] text-xs font-bold px-2 py-1 rounded border border-[#22B8C4]/30 flex items-center gap-1">
            <Brain size={12} /> {t("تحليل الذكاء الاصطناعي", "AI Analysis")}
          </span>
          <span className="text-slate-400 text-xs">
            {t("تحديث منذ دقيقتين", "Updated 2 mins ago")}
          </span>
        </div>
        <h3 className="text-white text-lg font-medium leading-relaxed max-w-3xl">
          {insightText[activeTab]}
        </h3>
        <div className="mt-4 flex gap-3 flex-wrap">
          <button
            onClick={handleCta}
            className="bg-[#22B8C4] hover:bg-[#1da3ae] text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors"
          >
            {ctaLabels[activeTab]}
          </button>
        </div>
      </div>
    </div>
  );
};
