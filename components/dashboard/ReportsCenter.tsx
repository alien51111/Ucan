import React, { useState } from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { ViewState } from "../../types";
import { ReportCard, ReportItem } from "./ReportCard";
import { GenerateReportModal } from "./GenerateReportModal";

type ReportCategory = "financial" | "sales" | "operations" | "workforce" | "market";

interface ReportsCenterProps {
  lang: "ar" | "en";
  onBack: () => void;
  onNavigate?: (view: ViewState) => void;
  setActiveHRTab: (tab: "applicants" | "employees" | "attendance" | "performance") => void;
  showToast: (message: string, type?: "success" | "error" | "info") => void;
}

export const ReportsCenter: React.FC<ReportsCenterProps> = ({
  lang,
  onBack,
  onNavigate,
  setActiveHRTab,
  showToast,
}) => {
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const [activeCategory, setActiveCategory] = useState<ReportCategory>("financial");
  const [showModal, setShowModal] = useState(false);

  const categories: { id: ReportCategory; label: string }[] = [
    { id: "financial", label: t("المالية", "Financial") },
    { id: "sales", label: t("المبيعات", "Sales") },
    { id: "operations", label: t("العمليات", "Operations") },
    { id: "workforce", label: t("القوى العاملة", "Workforce") },
    { id: "market", label: t("ذكاء السوق", "Market Intel") },
  ];

  const allReports: Record<ReportCategory, ReportItem[]> = {
    financial: [
      {
        id: "r1",
        icon: "💰",
        category: t("المالية", "Financial"),
        title: t("تقرير الإيرادات الشهري", "Monthly Revenue Report"),
        description: t(
          "ملخص الإيرادات والمصاريف ومعدل الربح للشهر الحالي",
          "Summary of revenue, expenses, and profit margin for current month"
        ),
        lastGenerated: t("15 يونيو 2026", "Jun 15, 2026"),
      },
      {
        id: "r2",
        icon: "🏦",
        category: t("المالية", "Financial"),
        title: t("تقرير التدفق النقدي", "Cash Flow Report"),
        description: t(
          "تحليل حركة النقد الداخل والخارج خلال الربع الحالي",
          "Analysis of cash inflows and outflows for current quarter"
        ),
        lastGenerated: t("14 يونيو 2026", "Jun 14, 2026"),
      },
      {
        id: "r3",
        icon: "📋",
        category: t("المالية", "Financial"),
        title: t("تقرير العقود النشطة", "Active Contracts Report"),
        description: t(
          "قائمة بجميع العقود النشطة وقيمتها وتواريخ انتهائها",
          "List of all active contracts, values, and expiry dates"
        ),
        lastGenerated: t("13 يونيو 2026", "Jun 13, 2026"),
      },
    ],
    sales: [
      {
        id: "r4",
        icon: "📈",
        category: t("المبيعات", "Sales"),
        title: t("تقرير أداء المبيعات", "Sales Performance Report"),
        description: t(
          "تحليل أداء فريق المبيعات ومؤشرات الإغلاق",
          "Sales team performance and closing metrics analysis"
        ),
        lastGenerated: t("15 يونيو 2026", "Jun 15, 2026"),
      },
      {
        id: "r5",
        icon: "🎯",
        category: t("المبيعات", "Sales"),
        title: t("تقرير مسار الصفقات", "Pipeline Report"),
        description: t(
          "نظرة شاملة على مسار الصفقات ومراحلها",
          "Comprehensive view of deal pipeline and stages"
        ),
        lastGenerated: t("14 يونيو 2026", "Jun 14, 2026"),
      },
      {
        id: "r6",
        icon: "🤝",
        category: t("المبيعات", "Sales"),
        title: t("تقرير العملاء الجدد", "New Clients Report"),
        description: t(
          "قائمة العملاء الجدد المكتسبين خلال الفترة",
          "List of newly acquired clients during the period"
        ),
        lastGenerated: t("12 يونيو 2026", "Jun 12, 2026"),
      },
    ],
    operations: [
      {
        id: "r7",
        icon: "🛡",
        category: t("العمليات", "Operations"),
        title: t("تقرير الامتثال والتدقيق", "Compliance & Audit Report"),
        description: t(
          "حالة الامتثال التنظيمي وسجل التدقيق",
          "Regulatory compliance status and audit trail"
        ),
        lastGenerated: t("15 يونيو 2026", "Jun 15, 2026"),
      },
      {
        id: "r8",
        icon: "📦",
        category: t("العمليات", "Operations"),
        title: t("تقرير المخزون والموارد", "Inventory & Resources Report"),
        description: t(
          "مستويات المخزون واستخدام الموارد",
          "Inventory levels and resource utilization"
        ),
        lastGenerated: t("14 يونيو 2026", "Jun 14, 2026"),
      },
      {
        id: "r9",
        icon: "⚡",
        category: t("العمليات", "Operations"),
        title: t("تقرير مؤشرات الأداء", "KPI Performance Report"),
        description: t(
          "مؤشرات الأداء التشغيلية الرئيسية",
          "Key operational performance indicators"
        ),
        lastGenerated: t("13 يونيو 2026", "Jun 13, 2026"),
      },
    ],
    workforce: [],
    market: [
      {
        id: "r10",
        icon: "🇮🇶",
        category: t("ذكاء السوق", "Market Intel"),
        title: t("تقرير تحليل السوق العراقي", "Iraqi Market Analysis Report"),
        description: t(
          "تحليل شامل لاتجاهات السوق في العراق",
          "Comprehensive analysis of market trends in Iraq"
        ),
        lastGenerated: t("10 يونيو 2026", "Jun 10, 2026"),
      },
      {
        id: "r11",
        icon: "🔍",
        category: t("ذكاء السوق", "Market Intel"),
        title: t("تقرير المنافسين", "Competitor Analysis Report"),
        description: t(
          "تحليل المنافسين الرئيسيين وموقعهم في السوق",
          "Analysis of key competitors and market positioning"
        ),
        lastGenerated: t("8 يونيو 2026", "Jun 8, 2026"),
      },
      {
        id: "r12",
        icon: "👥",
        category: t("ذكاء السوق", "Market Intel"),
        title: t("تقرير اتجاهات التوظيف", "Hiring Trends Report"),
        description: t(
          "اتجاهات التوظيف والمهارات المطلوبة في السوق",
          "Hiring trends and in-demand skills in the market"
        ),
        lastGenerated: t("5 يونيو 2026", "Jun 5, 2026"),
      },
    ],
  };

  const reportTypes = Object.values(allReports)
    .flat()
    .map((r) => ({ id: r.id, label: r.title }));

  const handleDownload = (_id: string) => {
    // TODO: real PDF generation
    showToast(t("جارٍ التحضير...", "Preparing..."), "info");
    setTimeout(() => {
      showToast(t("✓ جاهز", "✓ Ready"), "success");
    }, 2000);
  };

  const handlePreview = (_id: string) => {
    showToast(t("جارٍ التحضير...", "Preparing..."), "info");
    setTimeout(() => {
      showToast(t("✓ جاهز", "✓ Ready"), "success");
    }, 1500);
  };

  const handleGenerate = (_reportType: string, _format: string) => {
    showToast(t("جارٍ إنشاء التقرير...", "Generating report..."), "info");
    setTimeout(() => {
      showToast(t("✓ تم إنشاء التقرير", "✓ Report ready"), "success");
    }, 2000);
  };

  return (
    <div className="animate-fade-in" dir={lang === "ar" ? "rtl" : "ltr"}>
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-[#22B8C4] transition-colors mb-6 font-bold"
      >
        <ArrowLeft size={20} />{" "}
        {t("← العودة للوحة التحكم", "← Back to Dashboard")}
      </button>

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
            {t("مركز التقارير", "Reports Center")}
          </h2>
          <p className="text-slate-500">
            {t(
              "استعرض وصدّر تقارير أداء منشأتك",
              "Browse and export your business performance reports"
            )}
          </p>
        </div>
        <div className="flex flex-col items-end gap-3">
          <p className="text-xs text-slate-400">
            {t("آخر تحديث: اليوم الساعة 9:15 ص", "Last updated: Today at 9:15 AM")}
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#7C3AED] hover:bg-[#6d28d9] text-white px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 transition-colors"
          >
            <Plus size={16} /> {t("+ إنشاء تقرير مخصص", "+ Generate Custom Report")}
          </button>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex overflow-x-auto pb-2 gap-2 border-b border-slate-200 dark:border-slate-800 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2.5 rounded-t-xl font-bold text-sm transition-all whitespace-nowrap ${
              activeCategory === cat.id
                ? "bg-white dark:bg-slate-900/50 border-x border-t border-slate-200 dark:border-slate-800 text-[#22B8C4]"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeCategory === "workforce" ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center shadow-sm max-w-lg mx-auto">
          <span className="text-4xl mb-4 block">👥</span>
          <p className="text-slate-700 dark:text-slate-300 font-medium mb-6">
            {t(
              "تقارير القوى العاملة متاحة في نظام الموارد البشرية",
              "Workforce reports are available in the HR System"
            )}
          </p>
          <button
            onClick={() => {
              setActiveHRTab("employees");
              onNavigate?.(ViewState.HR_SYSTEM);
            }}
            className="w-full bg-[#22B8C4] hover:bg-[#1da3ae] text-white py-3 rounded-xl font-bold transition-colors"
          >
            {t("فتح نظام الموارد البشرية", "Open HR System")}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allReports[activeCategory].map((report) => (
            <ReportCard
              key={report.id}
              report={report}
              lang={lang}
              onPreview={handlePreview}
              onDownload={handleDownload}
            />
          ))}
        </div>
      )}

      <GenerateReportModal
        lang={lang}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        reportTypes={reportTypes}
        onGenerate={handleGenerate}
      />
    </div>
  );
};
