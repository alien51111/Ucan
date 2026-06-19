import React from "react";
import { ArrowDownRight, ArrowUpRight, Brain, Download, FileText } from "lucide-react";

interface IntelligenceTabProps {
  lang: "ar" | "en";
  onViewReport: () => void;
  onOpenReportsCenter: () => void;
  showToast?: (message: string, type?: "success" | "error" | "info") => void;
}

export const IntelligenceTab: React.FC<IntelligenceTabProps> = ({
  lang,
  onViewReport,
  onOpenReportsCenter,
  showToast,
}) => {
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);

  // ✓ tab4-intelligence-content updated
  const aiHistory = [
    {
      date: t("19 يونيو 2026", "Jun 19, 2026"),
      context: t("نظرة عامة على التوظيف", "Hiring Overview"),
      text: t(
        "لديك 3 مرشحين مطابقين بنسبة أعلى من 90٪ لوظيفة مهندس برمجيات أول.",
        "3 candidates match above 90% for Senior Software Engineer role."
      ),
    },
    {
      date: t("18 يونيو 2026", "Jun 18, 2026"),
      context: t("مسار المرشحين", "Talent Pipeline"),
      text: t(
        "مرشح في مرحلة العرض النهائي بلا قرار منذ 5 أيام — خطر فقدانه لشركة منافسة.",
        "Candidate in Final Offer stage with no decision for 5 days — risk of losing to competitor."
      ),
    },
    {
      date: t("17 يونيو 2026", "Jun 17, 2026"),
      context: t("المشاريع والعمل الحر", "Projects & Freelance"),
      text: t(
        "مشروع تصميم واجهة المستخدم لم يُسنَد بعد — 4 مستقلين متاحون بتقييم 4.8+.",
        "UI Design project unassigned — 4 freelancers available with 4.8+ rating."
      ),
    },
    {
      date: t("16 يونيو 2026", "Jun 16, 2026"),
      context: t("نظرة عامة على التوظيف", "Hiring Overview"),
      text: t(
        "متوسط وقت التوظيف انخفض 3 أيام مقارنة بالشهر الماضي — تحسّن ملحوظ.",
        "Avg. time to hire decreased 3 days vs last month — notable improvement."
      ),
    },
    {
      date: t("15 يونيو 2026", "Jun 15, 2026"),
      context: t("التقارير والأداء", "Reports & Performance"),
      text: t(
        "معدل قبول العروض 60٪ — أقل من المتوسط. مراجعة حزمة الرواتب موصى بها.",
        "Offer acceptance rate at 60% — below average. Compensation package review recommended."
      ),
    },
  ];

  const kpis = [
    { label: t("معدل قبول العروض", "Offer Acceptance Rate"), value: "60%", trend: "down", vs: t("-8% عن الفترة السابقة", "-8% vs last period") },
    { label: t("متوسط وقت التوظيف", "Avg. Time to Hire"), value: t("18 يوم", "18 Days"), trend: "up", vs: t("-3 أيام عن الفترة السابقة", "-3 days vs last period") },
    { label: t("معدل إكمال المقابلات", "Interview Completion Rate"), value: "92%", trend: "up", vs: t("+4% عن الفترة السابقة", "+4% vs last period") },
    { label: t("تكلفة التوظيف لكل منصب", "Cost per Hire"), value: t("450 ألف د.ع", "IQD 450k"), trend: "down", vs: t("-12% عن الفترة السابقة", "-12% vs last period") },
    { label: t("معدل تحويل المسار", "Pipeline Conversion"), value: "18%", trend: "up", vs: t("+2.1% عن الفترة السابقة", "+2.1% vs last period") },
    { label: t("رضا المرشحين", "Candidate Satisfaction"), value: "4.2/5", trend: "up", vs: t("+0.3 عن الفترة السابقة", "+0.3 vs last period") },
  ];

  const quickReports = [
    {
      name: t("تقرير التوظيف الشهري", "Monthly Hiring Report"),
      date: t("15 يونيو 2026", "Jun 15, 2026"),
    },
    {
      name: t("تقرير أداء مسار المرشحين", "Talent Pipeline Performance Report"),
      date: t("14 يونيو 2026", "Jun 14, 2026"),
    },
    {
      name: t("تقرير المشاريع والعمل الحر", "Projects & Freelance Report"),
      date: t("12 يونيو 2026", "Jun 12, 2026"),
    },
  ];

  const auditLog = [
    {
      action: t("وظّف مرشحاً جديداً", "Hired new candidate"),
      module: t("التوظيف", "Recruitment"),
      user: t("نور", "Noor"),
      time: t("منذ ساعتين", "2 hours ago"),
    },
    {
      action: t("أرسل عرض عمل", "Sent job offer"),
      module: t("مسار المرشحين", "Talent Pipeline"),
      user: t("علي", "Ali"),
      time: t("منذ 4 ساعات", "4 hours ago"),
    },
    {
      action: t("عيّن مستقلاً لمشروع", "Assigned freelancer to project"),
      module: t("العمل الحر", "Freelance"),
      user: t("سارة", "Sarah"),
      time: t("منذ 6 ساعات", "6 hours ago"),
    },
    {
      action: t("نشر وظيفة جديدة", "Posted new job"),
      module: t("التوظيف", "Recruitment"),
      user: t("أحمد", "Ahmed"),
      time: t("أمس", "Yesterday"),
    },
    {
      action: t("أنشأ تقرير أداء", "Generated performance report"),
      module: t("التقارير", "Reports"),
      user: t("ليلى", "Layla"),
      time: t("أمس", "Yesterday"),
    },
  ];

  const handleMockDownload = () => {
    // TODO: real PDF generation
    showToast?.(t("جارٍ التحضير...", "Preparing..."), "info");
    setTimeout(() => {
      showToast?.(t("✓ جاهز", "✓ Ready"), "success");
    }, 2000);
  };

  return (
    <div className="space-y-8" dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* AI Insights History */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
          <Brain size={18} className="text-[#7C3AED]" />
          {t("سجل تحليلات الذكاء الاصطناعي", "AI Insights History")}
        </h3>
        <div className="space-y-3">
          {aiHistory.map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-2 text-xs text-slate-500">
                <span>{item.date}</span>
                <span>·</span>
                <span className="font-bold text-[#7C3AED]">{item.context}</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                {item.text}
              </p>
              <button
                onClick={onViewReport}
                className="text-xs font-bold text-[#22B8C4] hover:underline flex items-center gap-1"
              >
                <FileText size={12} /> {t("عرض التقرير", "View Report")}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* KPI Tracker */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
          {t("مؤشرات الأداء الرئيسية", "KPI Tracker")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                {kpi.label}
              </p>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl font-black text-slate-800 dark:text-white">
                  {kpi.value}
                </span>
                {kpi.trend === "up" ? (
                  <ArrowUpRight size={18} className="text-green-500" />
                ) : (
                  <ArrowDownRight size={18} className="text-red-500" />
                )}
              </div>
              <p className="text-xs text-slate-400">{kpi.vs}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Reports */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
          {t("تقارير سريعة", "Quick Reports")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {quickReports.map((report) => (
            <div
              key={report.name}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm"
            >
              <p className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                {report.name}
              </p>
              <p className="text-xs text-slate-500 mb-3">
                {t("آخر إنشاء:", "Last generated:")} {report.date}
              </p>
              <button
                onClick={handleMockDownload}
                className="text-xs font-bold text-[#22B8C4] border border-[#22B8C4] px-3 py-1.5 rounded-lg hover:bg-[#22B8C4] hover:text-white transition-colors flex items-center gap-1"
              >
                <Download size={12} /> {t("تنزيل PDF", "Download PDF")}
              </button>
            </div>
          ))}
        </div>
        <button
          onClick={onOpenReportsCenter}
          className="text-sm font-bold text-[#7C3AED] hover:underline"
        >
          {t("عرض مركز التقارير الكامل →", "View Full Reports Center →")}
        </button>
      </section>

      {/* Audit Log */}
      <section>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
          {t("سجل التدقيق", "Audit Log")}
        </h3>
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          {auditLog.map((entry, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 last:border-0 text-sm"
            >
              <div>
                <span className="font-bold text-slate-800 dark:text-white">
                  {entry.action}
                </span>
                <span className="text-slate-400 mx-2">·</span>
                <span className="text-slate-500">{entry.module}</span>
                <span className="text-slate-400 mx-2">·</span>
                <span className="text-slate-600 dark:text-slate-400">
                  {entry.user}
                </span>
              </div>
              <span className="text-xs text-slate-400 shrink-0">{entry.time}</span>
            </div>
          ))}
        </div>
        <button className="mt-3 text-sm font-bold text-[#22B8C4] hover:underline">
          {t("عرض سجل التدقيق الكامل", "View Full Audit Log")}
        </button>
      </section>
    </div>
  );
};
