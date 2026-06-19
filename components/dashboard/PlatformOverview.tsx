import React from "react";
import { ChevronRight } from "lucide-react";
import { ViewState } from "../../types";

interface PlatformOverviewProps {
  lang: "ar" | "en";
  stats: {
    activeEmployees: number;
    openJobs: number;
    newApplicants: number;
    activeProjects: number;
    pendingBids: number;
    activeCourses: number;
    staffInTraining: number;
  };
  onNavigate?: (view: ViewState) => void;
  setActiveHRTab: (tab: "applicants" | "employees" | "attendance" | "performance") => void;
}

export const PlatformOverview: React.FC<PlatformOverviewProps> = ({
  lang,
  stats,
  onNavigate,
  setActiveHRTab,
}) => {
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);

  const cards = [
    {
      emoji: "👥",
      title: t("نظام الموارد البشرية", "HR System"),
      stats: t(
        `${stats.activeEmployees} موظف نشط`,
        `${stats.activeEmployees} Active Employees`
      ),
      link: t("فتح النظام →", "Open System →"),
      onClick: () => {
        setActiveHRTab("employees");
        onNavigate?.(ViewState.HR_SYSTEM);
      },
    },
    {
      emoji: "💼",
      title: t("الوظائف والتوظيف", "Jobs & Recruitment"),
      stats: t(
        `${stats.openJobs} وظيفة مفتوحة · ${stats.newApplicants} متقدم جديد`,
        `${stats.openJobs} Open Jobs · ${stats.newApplicants} New Applicants`
      ),
      link: t("فتح ATS →", "Open ATS →"),
      onClick: () => {
        setActiveHRTab("applicants");
        onNavigate?.(ViewState.HR_SYSTEM);
      },
    },
    {
      emoji: "🎨",
      title: t("سوق المستقلين", "Freelance Market"),
      stats: t(
        `${stats.activeProjects} مشروع نشط · ${stats.pendingBids} عرض معلق`,
        `${stats.activeProjects} Active Projects · ${stats.pendingBids} Pending Bids`
      ),
      link: t("فتح السوق →", "Open Market →"),
      onClick: () => onNavigate?.(ViewState.FREELANCE),
    },
    {
      emoji: "🎓",
      title: t("الأكاديمية", "Academy"),
      stats: t(
        `${stats.activeCourses} دورة نشطة · ${stats.staffInTraining} موظف يتدرب`,
        `${stats.activeCourses} Active Courses · ${stats.staffInTraining} Staff in Training`
      ),
      link: t("فتح الأكاديمية →", "Open Academy →"),
      onClick: () => onNavigate?.(ViewState.TRAINING_CATALOG),
    },
  ];

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"}>
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
        {t("نظرة عامة على المنصة", "Platform Overview")}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <button
            key={card.title}
            onClick={card.onClick}
            className="bg-white dark:bg-slate-900 rounded-2xl border-t-[3px] border-t-[#22B8C4] border border-slate-200 dark:border-slate-800 p-5 text-start shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group"
          >
            <span className="text-2xl mb-3 block">{card.emoji}</span>
            <h4 className="font-bold text-slate-800 dark:text-white mb-1">
              {card.title}
            </h4>
            <p className="text-xs text-slate-500 mb-4">{card.stats}</p>
            <span className="text-xs font-bold text-[#22B8C4] flex items-center gap-1 group-hover:gap-2 transition-all">
              {card.link} <ChevronRight size={14} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
