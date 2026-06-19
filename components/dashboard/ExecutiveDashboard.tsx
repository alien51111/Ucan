import React, { useState } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle,
  Clock,
  Send,
  Users,
  Brain,
  FileText,
  PenTool,
} from "lucide-react";
import { ViewState } from "../../types";
import { useHRStore } from "../../store/hrStore";
import { useFreelanceStore } from "../../store/freelanceStore";
import { mockCourses } from "../../lib/mock-data/courses";
import { AIAnalysisCard, DashboardTab } from "./AIAnalysisCard";
import { ActionCenter } from "./ActionCenter";
import { MetricCard } from "./MetricCard";
import { RevenueChart } from "./RevenueChart";
import { SalesPipelineChart } from "./SalesPipelineChart";
import { PlatformOverview } from "./PlatformOverview";
import { IntelligenceTab } from "./IntelligenceTab";
import { ReportsCenter } from "./ReportsCenter";

export type ExecutiveDashboardView =
  | "OVERVIEW"
  | "REPORTS"
  | "HR_DEEP"
  | "SALES_DEEP"
  | "OPS_DEEP"
  | "FINANCE_DEEP"
  | "ACTION_DEEP"
  | "AI_REPORT";

interface ExecutiveDashboardProps {
  lang: "ar" | "en";
  internalView: ExecutiveDashboardView;
  setInternalView: (view: ExecutiveDashboardView) => void;
  onNavigate?: (view: ViewState) => void;
  showToast: (message: string, type?: "success" | "error" | "info") => void;
  chartGridColor: string;
  chartTextColor: string;
  renderDeepDive: (view: ExecutiveDashboardView) => React.ReactNode;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  lang,
  internalView,
  setInternalView,
  onNavigate,
  showToast,
  chartGridColor,
  chartTextColor,
  renderDeepDive,
}) => {
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const [activeTab, setActiveTab] = useState<DashboardTab>("EXECUTIVE");

  const { employees, jobPostings, candidates, setActiveHRTab } = useHRStore();
  const { projects } = useFreelanceStore();

  const activeEmployees = employees.filter((e) => e.status === "active").length;
  const openJobs = jobPostings.filter((j) => j.status === "open").length;
  const newApplicants = candidates.filter(
    (c) => c.stage === "applied" || c.stage === "screening"
  ).length;
  const activeProjects = projects.filter(
    (p) => p.status === "in_progress" || p.status === "open"
  ).length;
  const pendingBids = projects.reduce(
    (acc, p) => acc + p.proposals.filter((pr) => pr.status === "pending").length,
    0
  );

  if (internalView === "REPORTS") {
    return (
      <ReportsCenter
        lang={lang}
        onBack={() => setInternalView("OVERVIEW")}
        onNavigate={onNavigate}
        setActiveHRTab={setActiveHRTab}
        showToast={showToast}
      />
    );
  }

  if (internalView !== "OVERVIEW") {
    return <>{renderDeepDive(internalView)}</>;
  }

  // ✓ tab-names updated
  const tabs: { id: DashboardTab; label: string; icon: React.ElementType }[] = [
    { id: "EXECUTIVE", label: t("نظرة عامة على التوظيف", "Hiring Overview"), icon: Briefcase },
    { id: "SALES", label: t("مسار المرشحين", "Talent Pipeline"), icon: Users },
    { id: "OPS", label: t("المشاريع والعمل الحر", "Projects & Freelance"), icon: PenTool },
    { id: "INTELLIGENCE", label: t("التقارير والأداء", "Reports & Performance"), icon: FileText },
  ];

  const renderMetricCards = () => {
    // ✓ tab1-metric-cards updated
    if (activeTab === "EXECUTIVE") {
      return (
        <>
          <MetricCard
            title={t("الوظائف النشطة", "Active Job Posts")}
            value={t("8 وظيفة نشطة", "8 Active Jobs")}
            change={t("+2 هذا الأسبوع", "+2 this week")}
            icon={Briefcase}
            colorClass="text-cyan-500"
            onClick={() => {
              setActiveHRTab("applicants");
              onNavigate?.(ViewState.HR_SYSTEM);
            }}
          />
          <MetricCard
            title={t("إجمالي المتقدمين", "Total Applicants")}
            value="143"
            change={t("+18% هذا الشهر", "+18% this month")}
            icon={Users}
            colorClass="text-blue-500"
            onClick={() => {
              setActiveHRTab("applicants");
              onNavigate?.(ViewState.HR_SYSTEM);
            }}
          />
          <MetricCard
            title={t("مقابلات مجدولة", "Interviews Scheduled")}
            value={t("12 مقابلة", "12 Interviews")}
            change={t("+3 أيام", "+3 days")}
            icon={Calendar}
            colorClass="text-purple-500"
            onClick={() => setInternalView("HR_DEEP")}
          />
          <MetricCard
            title={t("متوسط وقت التوظيف", "Avg. Time to Hire")}
            value={t("18 يوم", "18 Days")}
            change={t("-3 أيام مقارنة بالشهر الماضي", "-3 days vs last month")}
            icon={Clock}
            colorClass="text-green-500"
            positiveChange
            onClick={() => setInternalView("HR_DEEP")}
          />
          <MetricCard
            title={t("العروض المرسلة", "Offers Sent")}
            value={t("5 عروض", "5 Offers")}
            icon={Send}
            colorClass="text-orange-500"
            context={t("3 بانتظار الرد", "3 awaiting response")}
            hideChange
            onClick={() => setInternalView("HR_DEEP")}
          />
          <MetricCard
            title={t("التعيينات هذا الشهر", "Hired This Month")}
            value="3"
            icon={CheckCircle}
            colorClass="text-emerald-500"
            context={t("من أصل 5 مناصب مستهدفة", "of 5 target positions")}
            hideChange
            onClick={() => setInternalView("HR_DEEP")}
          />
        </>
      );
    }

    // ✓ tab2-metric-cards updated
    if (activeTab === "SALES") {
      return (
        <>
          <MetricCard
            title={t("مرشحون في المسار", "Candidates in Pipeline")}
            value="47"
            change={t("+12 هذا الأسبوع", "+12 this week")}
            icon={Users}
            colorClass="text-blue-500"
            onClick={() => setInternalView("HR_DEEP")}
          />
          <MetricCard
            title={t("في مرحلة المقابلة", "In Interview Stage")}
            value="12"
            change={t("+4", "+4")}
            icon={Calendar}
            colorClass="text-purple-500"
            onClick={() => setInternalView("HR_DEEP")}
          />
          <MetricCard
            title={t("عروض بانتظار القرار", "Offers Pending Decision")}
            value="5"
            change={t("2 عاجل", "2 urgent")}
            icon={Send}
            colorClass="text-orange-500"
            context={t("متوسط الانتظار: 4 أيام", "Avg. wait: 4 days")}
            onClick={() => setInternalView("HR_DEEP")}
          />
          <MetricCard
            title={t("معدل التحويل", "Pipeline Conversion")}
            value="18%"
            change={t("+2.1%", "+2.1%")}
            icon={CheckCircle}
            colorClass="text-green-500"
            context={t("من التقديم إلى التعيين", "Applied to Hired")}
            onClick={() => setInternalView("HR_DEEP")}
          />
        </>
      );
    }

    // ✓ tab3-metric-cards updated
    if (activeTab === "OPS") {
      return (
        <>
          <MetricCard
            title={t("مشاريع نشطة", "Active Projects")}
            value="6"
            change={t("+1 هذا الشهر", "+1 this month")}
            icon={PenTool}
            colorClass="text-cyan-500"
            onClick={() => onNavigate?.(ViewState.FREELANCE)}
          />
          <MetricCard
            title={t("مستقلون معيّنون", "Freelancers Assigned")}
            value="9"
            change={t("مستقر", "Stable")}
            icon={Users}
            colorClass="text-blue-500"
            positiveChange
            onClick={() => onNavigate?.(ViewState.FREELANCE)}
          />
          <MetricCard
            title={t("عروض معلقة", "Pending Proposals")}
            value="14"
            change={t("+6 جديد", "+6 new")}
            icon={Send}
            colorClass="text-orange-500"
            context={t("بانتظار المراجعة", "Awaiting review")}
            onClick={() => onNavigate?.(ViewState.FREELANCE)}
          />
          <MetricCard
            title={t("معدل إكمال المشاريع", "Project Completion Rate")}
            value="87%"
            change={t("+5%", "+5%")}
            icon={CheckCircle}
            colorClass="text-green-500"
            onClick={() => onNavigate?.(ViewState.FREELANCE)}
          />
        </>
      );
    }

    return null;
  };

  const renderMainChart = () => {
    if (activeTab === "EXECUTIVE") {
      return (
        <RevenueChart
          lang={lang}
          chartGridColor={chartGridColor}
          chartTextColor={chartTextColor}
          onClick={() => setInternalView("HR_DEEP")}
        />
      );
    }
    if (activeTab === "SALES") {
      return (
        <SalesPipelineChart
          lang={lang}
          chartGridColor={chartGridColor}
          chartTextColor={chartTextColor}
          onClick={() => setInternalView("HR_DEEP")}
        />
      );
    }
    if (activeTab === "OPS") {
      return (
        <div
          className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-[#22B8C4]/50 transition-colors"
          onClick={() => onNavigate?.(ViewState.FREELANCE)}
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2 mb-6">
            {t("نشاط المشاريع والعمل الحر", "Projects & Freelance Activity")}
          </h3>
          <div className="h-[300px] flex items-center justify-center text-slate-400 text-sm">
            {t("انقر لعرض تفاصيل المشاريع", "Click to view project details")}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-fade-in" dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* Tab row */}
      <div className="flex overflow-x-auto pb-2 gap-2 border-b border-slate-200 dark:border-slate-800">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-t-xl font-bold text-sm transition-all relative top-[1px] whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-white dark:bg-slate-900/50 border-x border-t border-slate-200 dark:border-slate-800 text-[#22B8C4]"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* AI Analysis */}
      <AIAnalysisCard
        activeTab={activeTab}
        lang={lang}
        onViewReport={() => setInternalView("AI_REPORT")}
        onNudgeContracts={() => setInternalView("HR_DEEP")}
        onViewCandidates={() => {
          setActiveHRTab("applicants");
          onNavigate?.(ViewState.HR_SYSTEM);
        }}
        onTakeAction={() => setInternalView("HR_DEEP")}
        onViewFreelancers={() => onNavigate?.(ViewState.FREELANCE)}
      />

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {activeTab === "INTELLIGENCE" ? (
            <IntelligenceTab
              lang={lang}
              onViewReport={() => setInternalView("AI_REPORT")}
              onOpenReportsCenter={() => setInternalView("REPORTS")}
              showToast={showToast}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {renderMetricCards()}
              </div>
              {renderMainChart()}
            </>
          )}

          {activeTab === "EXECUTIVE" && (
            <PlatformOverview
              lang={lang}
              stats={{
                activeEmployees,
                openJobs,
                newApplicants,
                activeProjects,
                pendingBids,
                activeCourses: mockCourses.length,
                staffInTraining: 12,
              }}
              onNavigate={onNavigate}
              setActiveHRTab={setActiveHRTab}
            />
          )}
        </div>

        <div className="space-y-6">
          <ActionCenter
            lang={lang}
            onNavigate={onNavigate}
            setActiveHRTab={setActiveHRTab}
            onActionClick={() => setInternalView("ACTION_DEEP")}
          />
        </div>
      </div>
    </div>
  );
};
