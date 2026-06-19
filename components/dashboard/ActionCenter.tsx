import React from "react";
import { AlertTriangle } from "lucide-react";
import { ViewState } from "../../types";

interface ActionCenterProps {
  lang: "ar" | "en";
  onNavigate?: (view: ViewState) => void;
  setActiveHRTab: (tab: "applicants" | "employees" | "attendance" | "performance") => void;
  onActionClick: (id: string) => void;
}

export const ActionCenter: React.FC<ActionCenterProps> = ({
  lang,
  onNavigate,
  setActiveHRTab,
  onActionClick,
}) => {
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);

  // ✓ action-center-items updated
  const actions = [
    {
      id: "ACT-001",
      title: t("مراجعة مرشح: أحمد الكريمي", "Review Candidate: Ahmed Al-Karimi"),
      desc: t("وظيفة مهندس برمجيات — بانتظار قرارك", "Software Engineer role — awaiting your decision"),
      severity: "high" as const,
      action: t("قرار", "Decide"),
    },
    {
      id: "ACT-002",
      title: t("موافقة على نشر وظيفة", "Approve Job Posting"),
      desc: t("مدير تسويق رقمي — في انتظار المراجعة", "Digital Marketing Manager — pending review"),
      severity: "high" as const,
      action: t("مراجعة", "Review"),
    },
    {
      id: "ACT-003",
      title: t("تجديد عقد مستقل: سارة م.", "Renew Freelancer Contract: Sarah M."),
      desc: t("العقد ينتهي خلال 7 أيام", "Contract expires in 7 days"),
      severity: "medium" as const,
      action: t("تجديد", "Renew"),
    },
    {
      id: "ACT-004",
      title: t("إكمال ملف الشركة", "Complete Company Profile"),
      desc: t("أضف شعارك وتفاصيل الصناعة لجذب كفاءات أفضل", "Add your logo and industry details to attract better talent"),
      severity: "medium" as const,
      action: t("إكمال", "Complete"),
    },
    {
      id: "ACT-005",
      title: t("تقرير الأداء الشهري جاهز", "Monthly Performance Report Ready"),
      desc: t("يونيو 2026 — يمكنك تحميله الآن", "June 2026 — available for download now"),
      severity: "low" as const,
      action: t("تحميل", "Download"),
    },
  ];

  const handleClick = (id: string) => {
    if (id === "ACT-001" && onNavigate) {
      setActiveHRTab("applicants");
      onNavigate(ViewState.HR_SYSTEM);
      return;
    }
    if (id === "ACT-002" && onNavigate) {
      setActiveHRTab("applicants");
      onNavigate(ViewState.HR_SYSTEM);
      return;
    }
    if (id === "ACT-003" && onNavigate) {
      onNavigate(ViewState.FREELANCE);
      return;
    }
    onActionClick(id);
  };

  return (
    <div
      className="glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
        <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <AlertTriangle size={16} className="text-orange-500" />{" "}
          {t("مركز الإجراءات", "Action Center")}
        </h3>
        <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          2 {t("عاجل", "URGENT")}
        </span>
      </div>

      <div className="max-h-[400px] overflow-y-auto">
        {actions.map((item) => (
          <div
            key={item.id}
            onClick={() => handleClick(item.id)}
            className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0 cursor-pointer group"
          >
            <div className="flex items-center gap-4">
              <div
                className={`w-2 h-2 rounded-full shrink-0 ${item.severity === "high" ? "bg-red-500 animate-pulse" : item.severity === "medium" ? "bg-orange-500" : "bg-blue-500"}`}
              />
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white text-sm group-hover:text-[#22B8C4] transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            </div>
            <button className="px-4 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-lg group-hover:bg-[#22B8C4] group-hover:text-white group-hover:border-[#22B8C4] transition-colors shrink-0">
              {item.action}
            </button>
          </div>
        ))}
      </div>
      <div className="p-3 text-center border-t border-slate-100 dark:border-slate-800">
        <button className="text-xs font-bold text-slate-500 hover:text-[#22B8C4] transition-colors">
          {t("عرض جميع المهام", "View All Tasks")}
        </button>
      </div>
    </div>
  );
};
