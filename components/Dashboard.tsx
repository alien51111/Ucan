import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  Line,
  Legend,
} from "recharts";
import {
  ArrowUpRight,
  DollarSign,
  Users,
  Briefcase,
  FileText,
  Eye,
  CheckCircle,
  ShoppingBag,
  Truck,
  PenTool,
  Plus,
  AlertTriangle,
  TrendingUp,
  Brain,
  Clock,
  ShieldCheck,
  ChevronRight,
  Activity,
  MousePointerClick,
  ArrowLeft,
  Download,
  Filter,
  Search,
  MoreHorizontal,
  UserCheck,
  XCircle,
  BarChart3,
  Package,
  Star,
  RefreshCw,
  MapPin,
  Sparkles,
  LogOut,
  Award,
  GraduationCap,
} from "lucide-react";
import { UserRole, ViewState } from "../types";
import { useProfileDraftStore } from "../store/profileDraftStore";
import { useHRStore } from "../store/hrStore";
import { useTranslationStore } from "../store/translationStore";

interface DashboardProps {
  isDarkMode: boolean;
  userRole: UserRole;
  onNavigate?: (view: ViewState) => void;
}

// --- MOCK DATA ---

// FINANCIAL
const revenueForecastData = [
  { name: "Jan", actual: 4000, forecast: 4000 },
  { name: "Feb", actual: 3000, forecast: 3000 },
  { name: "Mar", actual: 5000, forecast: 5000 },
  { name: "Apr", actual: 4780, forecast: 4780 },
  { name: "May", actual: 6890, forecast: 6890 },
  { name: "Jun", actual: null, forecast: 7500 },
  { name: "Jul", actual: null, forecast: 8200 },
];

const expenseBreakdown = [
  { name: "Payroll", value: 45000 },
  { name: "Infrastructure", value: 12000 },
  { name: "Marketing", value: 8000 },
  { name: "Logistics", value: 15000 },
];

// HR
const hiringFunnelData = [
  { stage: "Applied", candidates: 142 },
  { stage: "Screened", candidates: 80 },
  { stage: "Interview", candidates: 35 },
  { stage: "Offer", candidates: 12 },
  { stage: "Hired", candidates: 8 },
];

const candidatesList = [
  {
    id: 1,
    name: "Sarah Al-Jamil",
    role: "Senior Civil Engineer",
    stage: "Offer",
    score: 92,
    applied: "2 days ago",
  },
  {
    id: 2,
    name: "Ahmed Hassan",
    role: "Logistics Coordinator",
    stage: "Interview",
    score: 85,
    applied: "5 days ago",
  },
  {
    id: 3,
    name: "Layla Mahmoud",
    role: "React Developer",
    stage: "Screened",
    score: 78,
    applied: "1 week ago",
  },
  {
    id: 4,
    name: "Omar Farouk",
    role: "Project Manager",
    stage: "Applied",
    score: 60,
    applied: "1 day ago",
  },
];

// SALES
const dealsList = [
  {
    id: 101,
    client: "Basra Oil Co.",
    value: "$120,000",
    stage: "Negotiation",
    prob: "80%",
    owner: "Ali K.",
  },
  {
    id: 102,
    client: "Erbil Construction",
    value: "$45,000",
    stage: "Qualified",
    prob: "60%",
    owner: "Noor S.",
  },
  {
    id: 103,
    client: "Zain Iraq HQ",
    value: "$210,000",
    stage: "Proposal",
    prob: "40%",
    owner: "Ali K.",
  },
];

// OPS
const inventoryAlerts = [
  {
    id: "INV-001",
    item: "Safety Vests (L)",
    stock: 12,
    threshold: 50,
    status: "Critical",
  },
  {
    id: "INV-009",
    item: "Hard Hats (White)",
    stock: 45,
    threshold: 100,
    status: "Low",
  },
];

// AUDIT
const auditLogs = [
  {
    id: 1,
    user: "Admin User",
    action: "Approved Contract #402",
    time: "10:42 AM",
  },
  {
    id: 2,
    user: "HR Manager",
    action: "Sent Offer to Sarah A.",
    time: "09:15 AM",
  },
  {
    id: 3,
    user: "System",
    action: "Auto-generated Monthly Report",
    time: "08:00 AM",
  },
];

// --- SHOP OWNER DATA ---
const shopSalesTrend = [
  { name: "Mon", revenue: 4200, profit: 1200, visits: 240 },
  { name: "Tue", revenue: 3000, profit: 900, visits: 139 },
  { name: "Wed", revenue: 2000, profit: 500, visits: 980 },
  { name: "Thu", revenue: 2780, profit: 800, visits: 390 },
  { name: "Fri", revenue: 1890, profit: 480, visits: 480 },
  { name: "Sat", revenue: 5390, profit: 1800, visits: 780 },
  { name: "Sun", revenue: 6490, profit: 2100, visits: 850 },
];

const shopDemographics = [
  { name: "18-24", value: 30 },
  { name: "25-34", value: 45 },
  { name: "35-44", value: 15 },
  { name: "45+", value: 10 },
];

const shopTopProducts = [
  {
    id: 1,
    name: "Industrial Generator",
    sales: 12,
    stock: 3,
    status: "Low Stock",
  },
  {
    id: 2,
    name: "Safety Vests (Bulk)",
    sales: 145,
    stock: 50,
    status: "Healthy",
  },
  { id: 3, name: "Steel Beams", sales: 88, stock: 200, status: "Healthy" },
  { id: 4, name: "Ceramic Vases", sales: 4, stock: 15, status: "Slow Moving" },
];

const businessData = [
  { name: "Consulting", value: 45 },
  { name: "Implementation", value: 30 },
  { name: "Support", value: 25 },
];

// --- TYPES ---
type DashboardView =
  | "OVERVIEW"
  | "HR_DEEP"
  | "SALES_DEEP"
  | "OPS_DEEP"
  | "FINANCE_DEEP"
  | "ACTION_DEEP"
  | "AI_REPORT"
  | "TOOLS_REPORTS"
  | "TOOLS_TEAM"
  | "TOOLS_PAYROLL"
  | "TOOLS_AUDIT";

const CandidateDashboard: React.FC<{
  onNavigate?: (view: ViewState) => void;
  isDarkMode: boolean;
}> = ({ onNavigate, isDarkMode }) => {
  const { draftProfile } = useProfileDraftStore();
  const { t, lang } = useTranslationStore();
  const [pdfDownloaded, setPdfDownloaded] = useState(false);
  const [enrolledCourse, setEnrolledCourse] = useState<string | null>(null);

  const score = draftProfile.completionScore;
  const isProfileEmpty = draftProfile.fullName.trim() === "";

  const matchedJobs = [
    {
      title: lang === 'ar' ? "منسق علاقات العملاء ثنائي اللغة" : "Bilingual Customer Coordinator",
      company: lang === 'ar' ? "المقر الرئيسي لشركة آسيا سيل، بغداد" : "Asiacell HQ, Baghdad",
      type: lang === 'ar' ? "دوام كامل" : "Full-time",
      salary: lang === 'ar' ? "1,200,000 د.ع /شهرياً" : "IQD 1,200,000 /mo",
      match: lang === 'ar' ? "تطابق 95%" : "95% match",
    },
    {
      title: lang === 'ar' ? "مشرف العمليات المدنية والهندسية" : "Civil Operations Supervisor",
      company: lang === 'ar' ? "مجموعة أربيل للمقاولات والإنشاءات" : "Erbil Construction Group",
      type: lang === 'ar' ? "عقد" : "Contract",
      salary: lang === 'ar' ? "2,400,000 د.ع /شهرياً" : "IQD 2,400,000 /mo",
      match: lang === 'ar' ? "تطابق 90%" : "90% match",
    },
    {
      title: lang === 'ar' ? "مهندس مطور واجهات ومواقع رئيسي" : "Lead Web Coordinator",
      company: lang === 'ar' ? "شركة دجلة للحلول الرقمية، أربيل" : "Dijlah Digitals, Erbil",
      type: lang === 'ar' ? "عن بعد (العراق)" : "Remote (Iraq)",
      salary: lang === 'ar' ? "1,800,000 د.ع /شهرياً" : "IQD 1,800,000 /mo",
      match: lang === 'ar' ? "تطابق 85%" : "85% match",
    },
  ];

  const profileViews = [
    {
      viewer: lang === 'ar' ? "مجموعة زين العراق للاتصالات" : "Zain Iraq Telco Group",
      action: lang === 'ar' ? "طلب معلومات الاتصال والمطابقة" : "Requested contact info",
      time: lang === 'ar' ? "منذ ساعة واحدة" : "1 hour ago",
    },
    {
      viewer: lang === 'ar' ? "شركة نفط البصرة الوطنية" : "Basra Petroleum Corp",
      action: lang === 'ar' ? "حفظ ملف السيرة الذاتية" : "Bookmarked CV folio",
      time: lang === 'ar' ? "منذ 3 ساعات" : "3 hours ago",
    },
    {
      viewer: lang === 'ar' ? "دجلة لخدمات التموين والأغذية" : "Dijlah Food Services",
      action: lang === 'ar' ? "استعراض ملخص السيرة المهنية" : "Viewed Summary block",
      time: lang === 'ar' ? "بالأمس" : "Yesterday",
    },
  ];

  const handleDownloadPDF = () => {
    setPdfDownloaded(true);
    setTimeout(() => {
      setPdfDownloaded(false);
    }, 4000);
  };

  const handleEnrollDemo = (courseName: string) => {
    setEnrolledCourse(courseName);
    setTimeout(() => {
      setEnrolledCourse(null);
    }, 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-start animate-fade-in" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* 1. CV COMPLETENESS MAIN PANEL (Span 2) */}
      <div className="lg:col-span-2 space-y-6">
        {pdfDownloaded && (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 p-4 rounded-xl flex items-center gap-2 mb-2 font-medium">
            <CheckCircle size={16} />
            <span>{lang === 'ar' ? 'تم تنزيل نسخة الـ PDF بنجاح لملف السيرة!' : 'PDF Profile downloaded successfully to local device!'}</span>
          </div>
        )}
        {enrolledCourse && (
          <div className="bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-400 border border-purple-200 dark:border-purple-800/60 p-4 rounded-xl flex items-center gap-2 mb-2 font-medium">
            <Sparkles size={16} className="animate-spin" />
            <span>{t("dashboard.enrolling_course", { name: enrolledCourse })}</span>
          </div>
        )}
        {/* Main Status Cards */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden bg-gradient-to-r from-slate-900/5 via-cyan-950/5 to-transparent">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <p className="text-[10px] font-extrabold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles size={11} className="animate-pulse" />
                {t("dashboard.cv_title")}
              </p>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mt-1">
                {isProfileEmpty
                  ? t("dashboard.cv_greeting")
                  : t("dashboard.cv_greeting_score", { name: draftProfile.fullName.split(" ")[0], score })}
              </h3>
            </div>

            <button
              onClick={() =>
                onNavigate?.(
                  isProfileEmpty
                    ? ViewState.PROFILE_SETUP
                    : ViewState.PROFILE_EDIT,
                )
              }
              className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-cyan-500 hover:bg-cyan-400 text-white flex items-center gap-1 shadow-md border border-cyan-450 active:scale-95 transition-all self-stretch md:self-auto text-center justify-center font-sans whitespace-nowrap cursor-pointer"
            >
              <PenTool size={13} />
              {isProfileEmpty ? t("dashboard.btn_start_wizard") : t("dashboard.btn_edit_cv")}
            </button>
          </div>

          {/* Visual Percentage Progress line gauge */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-400">
                {t("dashboard.viability_level")}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold text-white ${score >= 70 ? "bg-emerald-500" : score >= 40 ? "bg-amber-500 animate-pulse" : "bg-slate-405 dark:bg-slate-800 text-slate-550"}`}
              >
                {score >= 70
                  ? t("dashboard.fully_viable")
                  : score >= 40
                    ? t("dashboard.indexed_low")
                    : t("dashboard.invisible_draft")}
              </span>
            </div>

            <div className="h-2.5 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden border border-slate-205 dark:border-slate-800/60 p-[1px]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 transition-all duration-1000"
                style={{ width: `${score}%` }}
              />
            </div>

            <div className="pt-2 text-xs text-slate-505 leading-normal flex items-start gap-2 max-w-2xl bg-cyan-50/20 dark:bg-slate-900/40 p-3 rounded-xl border border-cyan-500/10">
              <Sparkles
                size={16}
                className="text-cyan-400 shrink-0 mt-0.5 animate-pulse"
              />
              <div>
                <p className="font-semibold text-slate-700 dark:text-slate-350 leading-relaxed text-xs">
                  {score >= 70
                    ? t("dashboard.looking_outstanding")
                    : t("dashboard.action_needed")}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-100 dark:border-slate-900">
            <button
              onClick={() => onNavigate?.(ViewState.PROFILE_SETUP)}
              className="p-3 bg-white dark:bg-slate-950 hover:bg-cyan-500/5 border border-slate-200 dark:border-slate-850 hover:border-cyan-500/40 rounded-xl text-center transition-all group cursor-pointer"
            >
              <FileText
                className="mx-auto text-slate-400 group-hover:text-cyan-500 mb-1"
                size={18}
              />
              <p className="text-[10px] font-bold text-slate-500 group-hover:text-cyan-500 uppercase tracking-wide">
                {t("dashboard.btn_setup_wizard")}
              </p>
            </button>
            <button
              onClick={() => onNavigate?.(ViewState.PROFILE_EDIT)}
              className="p-3 bg-white dark:bg-slate-950 hover:bg-cyan-500/5 border border-slate-200 dark:border-slate-850 hover:border-cyan-500/40 rounded-xl text-center transition-all group cursor-pointer"
            >
              <PenTool
                className="mx-auto text-slate-400 group-hover:text-cyan-500 mb-1"
                size={18}
              />
              <p className="text-[10px] font-bold text-slate-500 group-hover:text-cyan-500 uppercase tracking-wide">
                {t("dashboard.btn_edit_profile")}
              </p>
            </button>
            <button
              onClick={() => onNavigate?.(ViewState.PROFILE_PUBLIC)}
              className="p-3 bg-white dark:bg-slate-950 hover:bg-cyan-500/5 border border-slate-200 dark:border-slate-850 hover:border-cyan-500/40 rounded-xl text-center transition-all group cursor-pointer"
            >
              <Eye
                className="mx-auto text-slate-400 group-hover:text-cyan-500 mb-1"
                size={18}
              />
              <p className="text-[10px] font-bold text-slate-500 group-hover:text-cyan-550 uppercase tracking-wide">
                {t("dashboard.btn_public_cv")}
              </p>
            </button>
            <button
              onClick={handleDownloadPDF}
              className="p-3 bg-white dark:bg-slate-950 hover:bg-cyan-500/5 border border-slate-200 dark:border-slate-850 hover:border-cyan-500/40 rounded-xl text-center transition-all group cursor-pointer"
            >
              <Download
                className="mx-auto text-slate-400 group-hover:text-cyan-500 mb-1"
                size={18}
              />
              <p className="text-[10px] font-bold text-slate-500 group-hover:text-cyan-500 uppercase tracking-wide">
                {t("dashboard.btn_pdf")}
              </p>
            </button>
          </div>
        </div>

        {/* Recommended Matchmaker Jobs Section */}
        <div className="space-y-3">
          <h4 className="font-bold text-xs uppercase tracking-widest text-slate-450 dark:text-slate-400 flex items-center gap-2">
            <Briefcase size={14} className="text-cyan-500" />
            {t("dashboard.matched_jobs_title")}
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {matchedJobs.map((job) => (
              <div
                key={job.title}
                className="p-4 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-855 rounded-2xl hover:border-cyan-500/50 hover:shadow-md transition-all group cursor-pointer flex flex-col justify-between"
                onClick={() => onNavigate?.(ViewState.JOBS)}
              >
                <div>
                  <span className="inline-block text-[9px] font-bold text-cyan-600 bg-cyan-100/45 dark:bg-cyan-950/30 px-2 py-0.5 rounded mb-2.5 uppercase tracking-wider">
                    {job.match}
                  </span>
                  <h5 className="font-bold text-xs text-slate-800 dark:text-slate-100 uppercase tracking-wide leading-snug group-hover:text-cyan-500 transition-colors">
                    {job.title}
                  </h5>
                  <p className="text-[10px] text-slate-450 mt-1 font-semibold">
                    {job.company}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-900 text-[10px] font-mono text-slate-450 flex justify-between items-center">
                  <span>{job.salary}</span>
                  <ChevronRight
                    size={12}
                    className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform rtl:rotate-180"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. RECRUITER VIEWS & EXTRA LINKS (Span 1) */}
      <div className="space-y-6">
        {/* Recruiter Activity Tracking */}
        <div className="glass-panel bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-850 overflow-hidden">
          <div className="p-4 border-b border-slate-150 dark:border-slate-855 bg-slate-50 dark:bg-slate-900/55 flex justify-between items-center">
            <h4 className="font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Eye size={14} className="text-cyan-500" />
              {t("dashboard.recruiter_activity")}
            </h4>
            <span className="text-[9px] font-bold text-white bg-green-500 px-2 py-0.5 rounded-full uppercase">
              {t("dashboard.active_views")}
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-900">
            {profileViews.map((view) => (
              <div
                key={view.viewer}
                className="p-3.5 hover:bg-slate-50/50 dark:hover:bg-slate-900/10 flex items-start gap-2.5 text-xs"
              >
                <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full mt-1 shrink-0 animate-ping" />
                <div className="min-w-0">
                  <p className="font-bold text-slate-855 dark:text-slate-100 uppercase tracking-wide truncate">
                    {view.viewer}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {view.action}
                  </p>
                  <p className="text-[9px] text-slate-400 font-mono mt-1">
                    {view.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Academic Course Recommendations */}
        <div className="p-4 bg-gradient-to-br from-indigo-950/20 via-purple-950/15 to-transparent border border-purple-500/10 rounded-2xl space-y-3">
          <div className="flex items-center gap-1.5">
            <GraduationCap
              className="text-purple-400 animate-pulse"
              size={16}
            />
            <h5 className="text-[10px] font-black uppercase tracking-widest text-purple-400">
              {t("dashboard.academic_recommendations")}
            </h5>
          </div>

          <p className="text-xs text-slate-505 dark:text-slate-400 leading-normal font-medium">
            {t("dashboard.upgrade_match")}
          </p>

          <div className="space-y-2 text-xs">
            {[
              {
                name: lang === 'ar' ? "أخصائي إشراف العمليات المدنية والهندسية" : "Civil Operations Supervisor Specialist",
                hours: lang === 'ar' ? "24 ساعة" : "24 hrs",
                pts: lang === 'ar' ? "وزن قبول +15%" : "+15% weight",
              },
              {
                name: lang === 'ar' ? "مهارات الاتصال التجاري الدولي للشركات" : "B2B Business Communication (English)",
                hours: lang === 'ar' ? "12 ساعة" : "12 hrs",
                pts: lang === 'ar' ? "وزن قبول +10%" : "+10% weight",
              },
            ].map((course) => (
              <div
                key={course.name}
                className="p-3 bg-white dark:bg-slate-950 hover:bg-purple-500/5 rounded-xl border border-slate-205 dark:border-slate-900 transition-colors cursor-pointer group"
                onClick={() =>
                  handleEnrollDemo(course.name)
                }
              >
                <p className="text-[11px] font-bold text-slate-800 dark:text-slate-100 leading-snug group-hover:text-purple-400 transition-colors uppercase tracking-wide">
                  {course.name}
                </p>
                <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-wider text-slate-403 dark:text-slate-500 mt-2">
                  <span>{course.hours}</span>
                  <span className="text-purple-500">{course.pts}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard: React.FC<DashboardProps> = ({
  isDarkMode,
  userRole,
  onNavigate,
}) => {
  // Read HR data from useHRStore
  const { employees, jobPostings, candidates, reviewCycles, setActiveHRTab } =
    useHRStore();

  // Navigation State
  const [internalView, setInternalView] = useState<DashboardView>("OVERVIEW");
  const { lang, t } = useTranslationStore();
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };
  const [activeTab, setActiveTab] = useState<
    "EXECUTIVE" | "HR" | "SALES" | "OPS"
  >("EXECUTIVE");
  const [selectedActionId, setSelectedActionId] = useState<string | null>(null);

  const chartGridColor = isDarkMode ? "#1e293b" : "#e2e8f0";
  const chartTextColor = isDarkMode ? "#94a3b8" : "#64748b";
  const tooltipBg = isDarkMode ? "#0f172a" : "#ffffff";

  // --- SUB-COMPONENTS ---

  const BackButton = ({ label = "Back to Dashboard" }) => (
    <button
      onClick={() => setInternalView("OVERVIEW")}
      className="flex items-center gap-2 text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors mb-6 font-bold"
    >
      <ArrowLeft size={20} /> {label}
    </button>
  );

  const StatCard = ({
    title,
    value,
    change,
    icon: Icon,
    colorClass,
    onClick,
    context,
    actionLabel,
  }: any) => (
    <div
      onClick={onClick}
      className={`glass-panel p-6 rounded-2xl relative overflow-hidden group hover:bg-slate-50 dark:hover:bg-white/5 transition-all flex flex-col justify-between h-full border border-slate-200 dark:border-slate-800 ${onClick ? "cursor-pointer hover:border-cyan-500/50" : ""}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div
          className={`p-3 rounded-xl ${colorClass.replace("text-", "bg-").replace("500", "100")} dark:bg-opacity-20`}
        >
          <Icon size={24} className={colorClass} />
        </div>
        <div
          className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${change.includes("+") || change.includes("High") || change.includes("Good") ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"}`}
        >
          {change.includes("+") ? (
            <ArrowUpRight size={12} className="mr-1" />
          ) : null}
          {change}
        </div>
      </div>

      <div>
        <h3 className="text-3xl font-black text-slate-800 dark:text-white mb-1">
          {value}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">
          {title}
        </p>
        {context && (
          <p className="text-[10px] text-slate-400 mt-2 italic border-t border-slate-100 dark:border-slate-700 pt-2">
            {context}
          </p>
        )}
      </div>

      {actionLabel && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700">
          <button
            className={`text-[10px] font-black uppercase tracking-widest ${colorClass} hover:opacity-80 transition-opacity flex items-center gap-1`}
          >
            {actionLabel} <ChevronRight size={12} />
          </button>
        </div>
      )}

      {onClick && (
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowUpRight size={20} className="text-cyan-500" />
        </div>
      )}
    </div>
  );

  const ActionRow = ({ id, title, desc, severity, action }: any) => {
    const handleClick = () => {
      if (id === "ACT-002" && onNavigate) {
        setActiveHRTab("applicants");
        onNavigate(ViewState.HR_SYSTEM);
        return;
      }
      if (id === "ACT-005" && onNavigate) {
        setActiveHRTab("attendance");
        onNavigate(ViewState.HR_SYSTEM);
        return;
      }
      setSelectedActionId(id);
      setInternalView("ACTION_DEEP");
    };

    return (
      <div
        onClick={handleClick}
        className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0 cursor-pointer group"
      >
        <div className="flex items-center gap-4">
          <div
            className={`w-2 h-2 rounded-full ${severity === "high" ? "bg-red-500 animate-pulse" : severity === "medium" ? "bg-orange-500" : "bg-blue-500"}`}
          ></div>
          <div>
            <h4 className="font-bold text-slate-800 dark:text-white text-sm group-hover:text-cyan-500 transition-colors">
              {title}
            </h4>
            <p className="text-xs text-slate-500">{desc}</p>
          </div>
        </div>
        <button className="px-4 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-lg group-hover:bg-cyan-500 group-hover:text-white group-hover:border-cyan-500 transition-colors">
          {action}
        </button>
      </div>
    );
  };

  // --- DEEP DIVE VIEWS ---

  const renderHRDeepDive = () => (
    <div className="animate-fade-in">
      <BackButton label="Back to HR Overview" />
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
            Talent Acquisition
          </h2>
          <p className="text-slate-500">
            Manage pipeline, approve offers, and monitor hiring velocity.
          </p>
        </div>
        <button className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
          <Plus size={20} /> Post New Role
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-800 dark:text-white mb-4">
            Pipeline Health
          </h3>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={hiringFunnelData}
                layout="vertical"
                margin={{ left: 20 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  dataKey="stage"
                  type="category"
                  stroke={chartTextColor}
                  width={80}
                />
                <Tooltip
                  cursor={{ fill: "transparent" }}
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderRadius: "8px",
                  }}
                />
                <Bar
                  dataKey="candidates"
                  fill="#8b5cf6"
                  radius={[0, 4, 4, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 lg:col-span-2">
          <h3 className="font-bold text-slate-800 dark:text-white mb-4">
            Active Candidates
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500">
                  <th className="pb-3 pl-2">Candidate</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Stage</th>
                  <th className="pb-3">AI Match</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {candidatesList.map((c) => (
                  <tr
                    key={c.id}
                    className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <td className="py-3 pl-2 font-bold text-slate-800 dark:text-white">
                      {c.name}
                    </td>
                    <td className="py-3 text-slate-500">{c.role}</td>
                    <td className="py-3">
                      <span className="px-2 py-1 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded text-xs font-bold">
                        {c.stage}
                      </span>
                    </td>
                    <td className="py-3">
                      <span className="font-mono text-green-500">
                        {c.score}%
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button className="text-slate-400 hover:text-cyan-500">
                        <MoreHorizontal size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSalesDeepDive = () => (
    <div className="animate-fade-in">
      <BackButton label="Back to Sales Overview" />
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
            Sales Pipeline
          </h2>
          <p className="text-slate-500">
            Track active deals, forecast revenue, and manage contracts.
          </p>
        </div>
        <button className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
          <Plus size={20} /> New Deal
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {["Qualified", "Negotiation", "Closed Won"].map((stage, idx) => (
          <div
            key={stage}
            className="bg-slate-100 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800"
          >
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-slate-700 dark:text-slate-300">
                {stage}
              </h3>
              <span className="text-xs bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded-full">
                {
                  dealsList.filter(
                    (d) =>
                      d.stage === stage ||
                      (stage === "Qualified" && d.stage === "Proposal"),
                  ).length
                }
              </span>
            </div>
            <div className="space-y-3">
              {dealsList
                .filter(
                  (d) =>
                    d.stage === stage ||
                    (stage === "Qualified" && d.stage === "Proposal"),
                )
                .map((deal) => (
                  <div
                    key={deal.id}
                    className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 hover:border-cyan-500 cursor-pointer group transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-slate-800 dark:text-white">
                        {deal.client}
                      </span>
                      <span className="text-xs font-mono text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20 px-1.5 py-0.5 rounded">
                        {deal.prob}
                      </span>
                    </div>
                    <p className="text-slate-500 text-sm mb-3">{deal.value}</p>
                    <div className="flex justify-between items-center text-xs text-slate-400">
                      <span>Owner: {deal.owner}</span>
                      <ChevronRight
                        size={14}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderFinanceDeepDive = () => (
    <div className="animate-fade-in">
      <BackButton label="Back to Financials" />
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
            Financial Performance
          </h2>
          <p className="text-slate-500">
            Revenue analysis, burn rate monitoring, and expense breakdown.
          </p>
        </div>
        <button className="border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <Download size={18} /> Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-800 dark:text-white mb-6">
            Revenue Trajectory
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueForecastData}>
                <defs>
                  <linearGradient id="colorRevDeep" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={chartGridColor}
                  vertical={false}
                />
                <XAxis dataKey="name" stroke={chartTextColor} />
                <YAxis stroke={chartTextColor} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#colorRevDeep)"
                />
                <Line
                  type="monotone"
                  dataKey="forecast"
                  stroke="#22d3ee"
                  strokeDasharray="5 5"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-800 dark:text-white mb-6">
            Monthly Expense Breakdown
          </h3>
          <div className="h-[300px] w-full flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseBreakdown}
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#3b82f6" />
                  <Cell fill="#f59e0b" />
                  <Cell fill="#ec4899" />
                  <Cell fill="#8b5cf6" />
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOpsDeepDive = () => (
    <div className="animate-fade-in">
      <BackButton label="Back to Operations" />
      <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
        Operational Health
      </h2>
      <p className="text-slate-500 mb-8">
        Inventory status, logistics tracking, and system health.
      </p>

      <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 mb-8">
        <h3 className="font-bold text-slate-800 dark:text-white mb-4">
          Critical Inventory Alerts
        </h3>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500">
              <th className="pb-3 pl-2">Item ID</th>
              <th className="pb-3">Name</th>
              <th className="pb-3">Stock Level</th>
              <th className="pb-3">Threshold</th>
              <th className="pb-3">Status</th>
              <th className="pb-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {inventoryAlerts.map((item) => (
              <tr
                key={item.id}
                className="border-b border-slate-100 dark:border-slate-800/50"
              >
                <td className="py-4 pl-2 font-mono text-slate-500">
                  {item.id}
                </td>
                <td className="py-4 font-bold text-slate-800 dark:text-white">
                  {item.item}
                </td>
                <td className="py-4 font-bold text-red-500">
                  {item.stock} Units
                </td>
                <td className="py-4 text-slate-500">{item.threshold} Units</td>
                <td className="py-4">
                  <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded text-xs font-bold uppercase">
                    {item.status}
                  </span>
                </td>
                <td className="py-4 text-right">
                  <button className="px-3 py-1 bg-cyan-600 text-white rounded-lg text-xs font-bold hover:bg-cyan-500 transition-colors">
                    RESTOCK
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderActionDeepDive = () => (
    <div className="animate-fade-in max-w-3xl mx-auto">
      <BackButton label="Cancel & Return" />
      <div className="glass-panel p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-4 bg-orange-100 dark:bg-orange-900/20 rounded-2xl text-orange-600 dark:text-orange-500">
            <AlertTriangle size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
              Contract Approval #402
            </h2>
            <p className="text-slate-500">
              Action Required: Review terms and authorize signature.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-6 mb-8 border border-slate-100 dark:border-slate-800">
          <div className="grid grid-cols-2 gap-4 text-sm mb-4">
            <div>
              <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">
                Counterparty
              </p>
              <p className="font-bold text-slate-800 dark:text-white">
                Dijlah Catering Services
              </p>
            </div>
            <div>
              <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">
                Total Value
              </p>
              <p className="font-bold text-slate-800 dark:text-white">
                $45,000.00
              </p>
            </div>
            <div>
              <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">
                Duration
              </p>
              <p className="font-bold text-slate-800 dark:text-white">
                12 Months
              </p>
            </div>
            <div>
              <p className="text-slate-500 text-xs uppercase tracking-wide mb-1">
                Risk Score
              </p>
              <p className="font-bold text-green-500">Low (92/100)</p>
            </div>
          </div>
          <p className="text-slate-600 dark:text-slate-400 italic text-sm border-t border-slate-200 dark:border-slate-700 pt-4">
            "This contract includes the updated SLA terms requested by the legal
            department on Oct 14th."
          </p>
        </div>

         <div className="flex gap-4">
          <button
            onClick={() => {
              showToast(lang === 'ar' ? 'تمت الموافقة وتوقيع العقد بنجاح!' : 'Contract Approved & Signed Successfully!', 'success');
              setInternalView("OVERVIEW");
            }}
            className="flex-1 bg-green-600 hover:bg-green-500 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <UserCheck size={20} /> {lang === 'ar' ? 'الموافقة والتوقيع الرقمي' : 'APPROVE & SIGN'}
          </button>
          <button
            onClick={() => {
              showToast(lang === 'ar' ? 'تمت إعادة العقد لإجراء المراجعات والتدقيق.' : 'Contract Returned for Review & Audit.', 'info');
              setInternalView("OVERVIEW");
            }}
            className="flex-1 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-200 dark:hover:bg-red-900/40 transition-colors cursor-pointer"
          >
            <XCircle size={20} /> {lang === 'ar' ? 'إعادة للمراجعة والتدقيق' : 'REJECT / FLAGG'}
          </button>
        </div>
      </div>
    </div>
  );

  const renderToolsDeepDive = (
    type: "REPORTS" | "TEAM" | "PAYROLL" | "AUDIT",
  ) => (
    <div className="animate-fade-in">
      <BackButton label="Back to Dashboard" />
      <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-6">
        {type === "REPORTS" && "Reports Center"}
        {type === "TEAM" && "Team Management"}
        {type === "PAYROLL" && "Payroll & Compensation"}
        {type === "AUDIT" && "System Audit Logs"}
      </h2>

      <div className="glass-panel p-8 rounded-2xl border border-slate-200 dark:border-slate-800 min-h-[400px]">
        {type === "AUDIT" ? (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500">
                <th className="pb-4 pl-2">Time</th>
                <th className="pb-4">User</th>
                <th className="pb-4">Action</th>
                <th className="pb-4 text-right">ID</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr
                  key={log.id}
                  className="border-b border-slate-100 dark:border-slate-800/50"
                >
                  <td className="py-4 pl-2 font-mono text-slate-500">
                    {log.time}
                  </td>
                  <td className="py-4 font-bold text-slate-800 dark:text-white">
                    {log.user}
                  </td>
                  <td className="py-4 text-slate-600 dark:text-slate-300">
                    {log.action}
                  </td>
                  <td className="py-4 text-right font-mono text-slate-500">
                    #{log.id}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-slate-500">
            <Briefcase size={48} className="mb-4 opacity-20" />
            <p>This module is configured for Enterprise admin access only.</p>
            <button className="mt-4 text-cyan-500 font-bold hover:underline">
              Request Permissions
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderAIReport = () => (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <BackButton label="Close Report" />
      <div className="glass-panel p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="p-4 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl text-white shadow-lg">
            <Brain size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
              Executive Intelligence Report
            </h2>
            <p className="text-slate-500">
              Generated 2 minutes ago • Confidence Score: 94%
            </p>
          </div>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">
            Key Insight: Revenue Trajectory
          </h3>
          <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
            Based on Q3 performance, revenue is projected to exceed targets by
            12%. This growth is primarily driven by the B2B expansion into the
            Basra logistics sector. However, the current burn rate has increased
            by 5% due to new infrastructure investments.
          </p>

          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">
            Detected Risks
          </h3>
          <ul className="list-disc pl-5 text-slate-600 dark:text-slate-300 mb-6 space-y-2">
            <li>
              <strong className="text-red-500">Hiring Bottleneck:</strong>{" "}
              Engineering roles are open for avg. 45 days (Industry avg: 30
              days). This threatens the 'Development Road' timeline.
            </li>
            <li>
              <strong className="text-orange-500">Supply Chain:</strong>{" "}
              Potential delay in raw material imports from Turkey due to new
              border regulations.
            </li>
          </ul>

          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">
            Recommended Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setInternalView("HR_DEEP")}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left hover:border-cyan-500 transition-colors group"
            >
              <span className="text-cyan-600 font-bold text-sm mb-1 block group-hover:underline">
                INCREASE BUDGET
              </span>
              <span className="text-slate-600 dark:text-slate-400 text-xs">
                Boost recruiting spend for Engineering roles by 15%.
              </span>
            </button>
            <button
              onClick={() => setInternalView("SALES_DEEP")}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-left hover:border-cyan-500 transition-colors group"
            >
              <span className="text-cyan-600 font-bold text-sm mb-1 block group-hover:underline">
                CLOSE PENDING DEALS
              </span>
              <span className="text-slate-600 dark:text-slate-400 text-xs">
                Nudge 2 contracts in 'Negotiation' to secure Q4 revenue.
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOverview = () => {
    return (
      <div className="space-y-6 animate-fade-in">
        {/* 1. Sub-Navigation */}
        <div className="flex overflow-x-auto pb-2 gap-2 border-b border-slate-200 dark:border-slate-800">
          {[
            { id: "EXECUTIVE", label: t('executive_dashboard.tab_executive'), icon: Activity },
            { id: "HR", label: t('executive_dashboard.tab_talent'), icon: Users },
            { id: "SALES", label: t('executive_dashboard.tab_sales'), icon: DollarSign },
            { id: "OPS", label: t('executive_dashboard.tab_operations'), icon: Truck },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-6 py-3 rounded-t-xl font-bold text-sm transition-all relative top-[1px] ${
                activeTab === tab.id
                  ? "bg-white dark:bg-slate-900/50 border-x border-t border-slate-200 dark:border-slate-800 text-cyan-600 dark:text-cyan-400"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* 2. AI Insight / Alert Header */}
        <div
          className="bg-gradient-to-r from-indigo-900 to-slate-900 rounded-2xl p-6 relative overflow-hidden shadow-xl group cursor-pointer"
          onClick={() => setInternalView("AI_REPORT")}
        >
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Brain size={120} className="text-white" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-cyan-500/20 text-cyan-300 text-xs font-bold px-2 py-1 rounded border border-cyan-500/30 flex items-center gap-1">
                <Brain size={12} /> AI ANALYSIS
              </span>
              <span className="text-slate-400 text-xs">Updated 2 mins ago</span>
            </div>
            <h3 className="text-white text-lg font-medium leading-relaxed max-w-3xl">
              {activeTab === "EXECUTIVE" &&
                "Revenue is projected to exceed Q3 targets by 12%. However, hiring velocity in the Engineering department has slowed, creating a potential bottleneck for the 'Development Road' project deliverables."}
              {activeTab === "HR" &&
                "Applicant volume is healthy, but the 'Interview-to-Offer' ratio has dropped 15%. Consider reviewing the technical assessment difficulty or increasing the recruiting budget for senior roles."}
              {activeTab === "SALES" &&
                "Two major B2B logistics contracts in Basra are stalled in the 'Negotiation' phase. Closing these would increase monthly recurring revenue (MRR) by $12k."}
              {activeTab === "OPS" &&
                "Supply chain efficiency is at 94%. A delay in raw material imports from Turkey is flagged as a medium risk for next week's production schedule."}
            </h3>
            <div className="mt-4 flex gap-3">
              <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors border border-white/10 flex items-center gap-2">
                <FileText size={14} /> VIEW DETAILED REPORT
              </button>
              {activeTab === "SALES" && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setInternalView("SALES_DEEP");
                  }}
                  className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors"
                >
                  NUDGE PENDING CONTRACTS
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 3. Main Dashboard Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: KPIs (Span 2) */}
          <div className="lg:col-span-2 space-y-6">
            {/* KPI Cards based on Tab - ALL CLICKABLE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeTab === "EXECUTIVE" && (
                <>
                  <StatCard
                    title={t("executive_dashboard.total_revenue")}
                    value="$24.5k"
                    change="+12.5%"
                    icon={DollarSign}
                    colorClass="text-green-500"
                    context={t("executive_dashboard.b2b_driven")}
                    onClick={() => setInternalView("FINANCE_DEEP")}
                  />
                  <StatCard
                    title={t("executive_dashboard.net_profit")}
                    value="22%"
                    change="+1.2%"
                    icon={TrendingUp}
                    colorClass="text-blue-500"
                    context={t("executive_dashboard.opex_reduced")}
                    onClick={() => setInternalView("FINANCE_DEEP")}
                  />
                  <StatCard
                    title="Active Contracts"
                    value="14"
                    change="+3 pending"
                    icon={Briefcase}
                    colorClass="text-purple-500"
                    actionLabel="APPROVE CONTRACTS"
                    onClick={() => setInternalView("SALES_DEEP")}
                  />
                  <StatCard
                    title="Burn Rate"
                    value="$8.2k"
                    change="-2.4%"
                    icon={Activity}
                    colorClass="text-orange-500"
                    context="Monthly Operational Cost"
                    onClick={() => setInternalView("FINANCE_DEEP")}
                  />
                </>
              )}
              {activeTab === "HR" && (
                <>
                  <StatCard
                    title="Total Employees"
                    value={`${employees.length}`}
                    change={`${employees.filter((e) => e.status === "on_leave").length} left`}
                    icon={Users}
                    colorClass="text-blue-500"
                    context="Total workforce strength"
                    actionLabel="MANAGE STAFF"
                    onClick={() => {
                      if (onNavigate) {
                        setActiveHRTab("employees");
                        onNavigate(ViewState.HR_SYSTEM);
                      } else {
                        setInternalView("HR_DEEP");
                      }
                    }}
                  />
                  <StatCard
                    title="Open Positions"
                    value={`${jobPostings.filter((j) => j.status === "open").length}`}
                    change="+1 new"
                    icon={Briefcase}
                    colorClass="text-purple-500"
                    actionLabel="VIEW DRILLDOWN"
                    onClick={() => {
                      if (onNavigate) {
                        setActiveHRTab("applicants");
                        onNavigate(ViewState.HR_SYSTEM);
                      } else {
                        setInternalView("HR_DEEP");
                      }
                    }}
                  />
                  <StatCard
                    title="Active Candidates"
                    value={`${candidates.filter((c) => c.stage !== "hired" && c.stage !== "rejected").length}`}
                    change="ATS entries"
                    icon={CheckCircle}
                    colorClass="text-green-500"
                    context="Match rate: 84%"
                    actionLabel="OPEN ATS PIPELINE"
                    onClick={() => {
                      if (onNavigate) {
                        setActiveHRTab("applicants");
                        onNavigate(ViewState.HR_SYSTEM);
                      } else {
                        setInternalView("HR_DEEP");
                      }
                    }}
                  />
                  <StatCard
                    title="Evaluation Cycles"
                    value={`${reviewCycles.length}`}
                    change={`${reviewCycles.filter((r) => r.status === "in_progress").length} active`}
                    icon={Award}
                    colorClass="text-cyan-500"
                    actionLabel="AUDIT PERFORMANCE"
                    onClick={() => {
                      if (onNavigate) {
                        setActiveHRTab("performance");
                        onNavigate(ViewState.HR_SYSTEM);
                      } else {
                        setInternalView("HR_DEEP");
                      }
                    }}
                  />
                </>
              )}
              {activeTab === "SALES" && (
                <>
                  <StatCard
                    title="Pipeline Value"
                    value="$145k"
                    change="+18%"
                    icon={DollarSign}
                    colorClass="text-green-500"
                    context="Weighted forecast"
                    onClick={() => setInternalView("SALES_DEEP")}
                  />
                  <StatCard
                    title="Avg Deal Size"
                    value="$12.5k"
                    change="+4%"
                    icon={ShoppingBag}
                    colorClass="text-blue-500"
                    onClick={() => setInternalView("SALES_DEEP")}
                  />
                  <StatCard
                    title="Conversion Rate"
                    value="4.2%"
                    change="-0.5%"
                    icon={Activity}
                    colorClass="text-orange-500"
                    context="Leads to Closed Won"
                    onClick={() => setInternalView("SALES_DEEP")}
                  />
                  <StatCard
                    title="Sales Cycle"
                    value="32 Days"
                    change="+4 days"
                    icon={Clock}
                    colorClass="text-purple-500"
                    actionLabel="VIEW STALLED DEALS"
                    onClick={() => setInternalView("SALES_DEEP")}
                  />
                </>
              )}
              {activeTab === "OPS" && (
                <>
                  <StatCard
                    title="Order Fulfillment"
                    value="98.5%"
                    change="+0.5%"
                    icon={CheckCircle}
                    colorClass="text-green-500"
                    context="On-time delivery rate"
                    onClick={() => setInternalView("OPS_DEEP")}
                  />
                  <StatCard
                    title="Active Disputes"
                    value="2"
                    change="-1"
                    icon={AlertTriangle}
                    colorClass="text-red-500"
                    actionLabel="RESOLVE TICKETS"
                    onClick={() => setInternalView("OPS_DEEP")}
                  />
                  <StatCard
                    title="Inventory Value"
                    value="$450k"
                    change="Stable"
                    icon={ShoppingBag}
                    colorClass="text-blue-500"
                    onClick={() => setInternalView("OPS_DEEP")}
                  />
                  <StatCard
                    title="Supplier Health"
                    value="92/100"
                    change="Good"
                    icon={ShieldCheck}
                    colorClass="text-cyan-500"
                    onClick={() => setInternalView("OPS_DEEP")}
                  />
                </>
              )}
            </div>

            {/* Main Chart */}
            <div
              className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-cyan-500/50 transition-colors"
              onClick={() => {
                if (activeTab === "EXECUTIVE" || activeTab === "SALES")
                  setInternalView("FINANCE_DEEP");
                if (activeTab === "HR") setInternalView("HR_DEEP");
                if (activeTab === "OPS") setInternalView("OPS_DEEP");
              }}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  {activeTab === "EXECUTIVE"
                    ? "Revenue Forecast & Trajectory"
                    : activeTab === "HR"
                      ? "Hiring Funnel Efficiency"
                      : activeTab === "SALES"
                        ? "Sales Pipeline Velocity"
                        : "Operational Load"}
                  <ArrowUpRight size={16} className="opacity-50" />
                </h3>
                <div className="flex gap-2">
                  <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>{" "}
                    Actual
                  </span>
                  <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-cyan-400"></div>{" "}
                    Forecast
                  </span>
                </div>
              </div>

              <div className="h-[300px] w-full pointer-events-none">
                <ResponsiveContainer width="100%" height="100%">
                  {activeTab === "EXECUTIVE" ? (
                    <ComposedChart data={revenueForecastData}>
                      <defs>
                        <linearGradient
                          id="colorRevenue"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#3b82f6"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor="#3b82f6"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={chartGridColor}
                        vertical={false}
                      />
                      <XAxis dataKey="name" stroke={chartTextColor} />
                      <YAxis stroke={chartTextColor} />
                      <Area
                        type="monotone"
                        dataKey="actual"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorRevenue)"
                      />
                      <Line
                        type="monotone"
                        dataKey="forecast"
                        stroke="#22d3ee"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={{ r: 4 }}
                      />
                    </ComposedChart>
                  ) : activeTab === "HR" ? (
                    <BarChart data={hiringFunnelData} layout="vertical">
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={chartGridColor}
                        horizontal={false}
                      />
                      <XAxis type="number" stroke={chartTextColor} />
                      <YAxis
                        dataKey="stage"
                        type="category"
                        stroke={chartTextColor}
                        width={80}
                      />
                      <Bar
                        dataKey="candidates"
                        fill="#8b5cf6"
                        radius={[0, 4, 4, 0]}
                        barSize={30}
                      >
                        {hiringFunnelData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fillOpacity={1 - index * 0.15}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  ) : (
                    // Default/Sales Placeholder Chart
                    <AreaChart data={revenueForecastData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={chartGridColor}
                        vertical={false}
                      />
                      <XAxis dataKey="name" stroke={chartTextColor} />
                      <YAxis stroke={chartTextColor} />
                      <Area
                        type="monotone"
                        dataKey="actual"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.2}
                      />
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Right Column: Action Center (Span 1) */}
          <div className="space-y-6">
            {/* Manager Action Center */}
            <div className="glass-panel rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
                <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  <AlertTriangle size={16} className="text-orange-500" /> {t('executive_dashboard.action_center')}
                </h3>
                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  4 {t('executive_dashboard.urgent')}
                </span>
              </div>

              <div className="max-h-[400px] overflow-y-auto">
                <ActionRow
                  id="ACT-001"
                  title="Contract Approval #402"
                  desc="Dijlah Catering - $45k Value"
                  severity="high"
                  action="Review"
                />
                <ActionRow
                  id="ACT-002"
                  title="Sr. Engineer Candidate"
                  desc="Waiting for final offer approval"
                  severity="high"
                  action="Decide"
                />
                <ActionRow
                  id="ACT-005"
                  title="Approve Leave: Yasmin R."
                  desc="June 12 Summer Sick Leave request"
                  severity="high"
                  action="Approve"
                />
                <ActionRow
                  id="ACT-003"
                  title="Export Compliance"
                  desc="Docs missing for Shipment #99"
                  severity="medium"
                  action="Upload"
                />
                <ActionRow
                  id="ACT-004"
                  title="Low Stock Warning"
                  desc="Safety Vests below threshold"
                  severity="low"
                  action="Restock"
                />
              </div>
              <div className="p-3 text-center border-t border-slate-100 dark:border-slate-800">
                <button className="text-xs font-bold text-slate-500 hover:text-cyan-500 transition-colors">
                  VIEW ALL TASKS
                </button>
              </div>
            </div>

            {/* Quick Links / Tools */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-800 dark:text-white mb-4">
                Management Tools
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setInternalView("TOOLS_REPORTS")}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 text-center transition-colors group"
                >
                  <FileText
                    size={20}
                    className="mx-auto mb-2 text-slate-400 group-hover:text-cyan-500"
                  />
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Reports
                  </span>
                </button>
                <button
                  onClick={() => setInternalView("TOOLS_TEAM")}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-purple-50 dark:hover:bg-purple-900/20 text-center transition-colors group"
                >
                  <Users
                    size={20}
                    className="mx-auto mb-2 text-slate-400 group-hover:text-purple-500"
                  />
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Team
                  </span>
                </button>
                <button
                  onClick={() => setInternalView("TOOLS_PAYROLL")}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-green-50 dark:hover:bg-green-900/20 text-center transition-colors group"
                >
                  <DollarSign
                    size={20}
                    className="mx-auto mb-2 text-slate-400 group-hover:text-green-500"
                  />
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Payroll
                  </span>
                </button>
                <button
                  onClick={() => setInternalView("TOOLS_AUDIT")}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-orange-50 dark:hover:bg-orange-900/20 text-center transition-colors group"
                >
                  <ShieldCheck
                    size={20}
                    className="mx-auto mb-2 text-slate-400 group-hover:text-orange-500"
                  />
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                    Audit
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (userRole) {
      // ---------------- COMPANY VIEW (NEW) ----------------
      case "COMPANY":
        switch (internalView) {
          case "HR_DEEP":
            return renderHRDeepDive();
          case "SALES_DEEP":
            return renderSalesDeepDive();
          case "FINANCE_DEEP":
            return renderFinanceDeepDive();
          case "OPS_DEEP":
            return renderOpsDeepDive();
          case "ACTION_DEEP":
            return renderActionDeepDive();
          case "AI_REPORT":
            return renderAIReport();
          case "TOOLS_REPORTS":
            return renderToolsDeepDive("REPORTS");
          case "TOOLS_TEAM":
            return renderToolsDeepDive("TEAM");
          case "TOOLS_PAYROLL":
            return renderToolsDeepDive("PAYROLL");
          case "TOOLS_AUDIT":
            return renderToolsDeepDive("AUDIT");
          default:
            return renderOverview();
        }

      // ---------------- SHOP OWNER VIEW ----------------
      case "SHOP_OWNER":
        return (
          <div className="space-y-6">
            {/* 1. Quick Action & Header */}
            <div className="flex justify-between items-center bg-gradient-to-r from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-900 p-6 rounded-2xl text-white shadow-xl">
              <div>
                <h2 className="text-2xl font-bold mb-1">Store Overview</h2>
                <p className="text-slate-400 text-sm">
                  Real-time performance metrics
                </p>
              </div>
              <div className="flex gap-3">
                <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors">
                  <Package size={16} /> Process Orders
                </button>
                <button className="bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-lg shadow-cyan-500/30">
                  <Plus size={16} /> Add Product
                </button>
              </div>
            </div>

            {/* 2. Key Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Sales"
                value="$25,680"
                change="+12.5%"
                icon={DollarSign}
                colorClass="text-green-500"
                context="Last 30 Days"
              />
              <StatCard
                title="Store Visits"
                value="3,842"
                change="+8.2%"
                icon={Eye}
                colorClass="text-blue-500"
                context="Online & In-Person"
              />
              <StatCard
                title="Pending Orders"
                value="24"
                change="Processing"
                icon={ShoppingBag}
                colorClass="text-orange-500"
                actionLabel="VIEW ORDERS"
              />
              <StatCard
                title="Cust. Satisfaction"
                value="4.8/5"
                change="High"
                icon={Star}
                colorClass="text-yellow-500"
                context="Based on 128 reviews"
              />
            </div>

            {/* 3. Main Chart (Revenue vs Profit vs Traffic) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                    <TrendingUp size={20} className="text-cyan-500" /> Sales
                    Performance
                  </h3>
                  <select className="bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-xs p-2 outline-none text-slate-600 dark:text-slate-300 font-bold">
                    <option>Last 7 Days</option>
                    <option>Last Month</option>
                    <option>This Year</option>
                  </select>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={shopSalesTrend}>
                      <defs>
                        <linearGradient
                          id="colorShopRev"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#10b981"
                            stopOpacity={0.3}
                          />
                          <stop
                            offset="95%"
                            stopColor="#10b981"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={chartGridColor}
                        vertical={false}
                      />
                      <XAxis dataKey="name" stroke={chartTextColor} />
                      <YAxis yAxisId="left" stroke={chartTextColor} />
                      <YAxis
                        yAxisId="right"
                        orientation="right"
                        stroke={chartTextColor}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: tooltipBg,
                          borderRadius: "8px",
                          border: "none",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                        }}
                      />
                      <Legend />
                      <Area
                        yAxisId="left"
                        type="monotone"
                        dataKey="revenue"
                        name="Revenue"
                        stroke="#10b981"
                        fillOpacity={1}
                        fill="url(#colorShopRev)"
                      />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="visits"
                        name="Store Visits"
                        stroke="#3b82f6"
                        strokeWidth={2}
                      />
                      <Line
                        yAxisId="left"
                        type="monotone"
                        dataKey="profit"
                        name="Net Profit"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        strokeDasharray="3 3"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Demographics Pie Chart */}
              <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                  <Users size={20} className="text-purple-500" /> Demographics
                </h3>
                <p className="text-xs text-slate-500 mb-6">
                  Customer age distribution
                </p>
                <div className="flex-1 min-h-[200px] relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={shopDemographics}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#8b5cf6" />
                        <Cell fill="#ec4899" />
                        <Cell fill="#3b82f6" />
                        <Cell fill="#10b981" />
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center Text */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                      <span className="block text-2xl font-black text-slate-800 dark:text-white">
                        Avg
                      </span>
                      <span className="text-xs text-slate-500">28 Yrs</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 flex justify-between">
                  <span>Top Location:</span>
                  <span className="font-bold text-slate-800 dark:text-white">
                    Baghdad, Mansour
                  </span>
                </div>
              </div>
            </div>

            {/* 4. Operational Health & Inventory */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Performance Table */}
              <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                  <Package size={18} className="text-blue-500" /> Product
                  Performance
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="text-slate-500 border-b border-slate-200 dark:border-slate-700">
                        <th className="pb-2 pl-2">Product</th>
                        <th className="pb-2">Sales</th>
                        <th className="pb-2">Stock</th>
                        <th className="pb-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {shopTopProducts.map((prod) => (
                        <tr
                          key={prod.id}
                          className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                        >
                          <td className="py-3 pl-2 font-bold text-slate-800 dark:text-white">
                            {prod.name}
                          </td>
                          <td className="py-3">{prod.sales}</td>
                          <td
                            className={`py-3 font-bold ${prod.stock < 10 ? "text-red-500" : "text-slate-600 dark:text-slate-300"}`}
                          >
                            {prod.stock}
                          </td>
                          <td className="py-3">
                            <span
                              className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                                prod.status === "Low Stock"
                                  ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                                  : prod.status === "Healthy"
                                    ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                                    : "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
                              }`}
                            >
                              {prod.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Operational Efficiency & Alerts */}
              <div className="flex flex-col gap-6">
                {/* Efficiency Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-center items-center text-center">
                    <Clock size={24} className="text-cyan-500 mb-2" />
                    <span className="text-2xl font-black text-slate-900 dark:text-white">
                      1.2 Days
                    </span>
                    <span className="text-xs text-slate-500">
                      Avg Fulfillment Time
                    </span>
                  </div>
                  <div className="bg-white dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-center items-center text-center">
                    <RefreshCw size={24} className="text-orange-500 mb-2" />
                    <span className="text-2xl font-black text-slate-900 dark:text-white">
                      2.4%
                    </span>
                    <span className="text-xs text-slate-500">Return Rate</span>
                  </div>
                </div>

                {/* Low Stock Alert Box */}
                <div className="flex-1 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-2xl p-6">
                  <h4 className="text-red-600 dark:text-red-400 font-bold flex items-center gap-2 mb-4">
                    <AlertTriangle size={18} /> Critical Alerts
                  </h4>
                  <ul className="space-y-3">
                    {shopTopProducts
                      .filter((p) => p.stock < 10)
                      .map((p) => (
                        <li
                          key={p.id}
                          className="flex justify-between items-center bg-white dark:bg-slate-900 p-3 rounded-xl shadow-sm"
                        >
                          <span className="text-sm font-bold text-slate-800 dark:text-white">
                            {p.name}
                          </span>
                          <span className="text-xs font-bold text-red-500">
                            Only {p.stock} left!
                          </span>
                          <button className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded hover:bg-red-200">
                            Restock
                          </button>
                        </li>
                      ))}
                    <li className="flex justify-between items-center bg-white dark:bg-slate-900 p-3 rounded-xl shadow-sm opacity-70">
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        Pending Return #4402
                      </span>
                      <span className="text-xs font-bold text-orange-500">
                        Action Req
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      // ---------------- BUSINESS OWNER (SERVICE) VIEW ----------------
      case "BUSINESS_OWNER":
        return (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <StatCard
                title="Service Inquiries"
                value="28"
                change="+5 today"
                icon={Briefcase}
                colorClass="text-orange-500"
                actionLabel="VIEW MESSAGES"
              />
              <StatCard
                title="Active Jobs Posted"
                value="4"
                change="Hiring"
                icon={Users}
                colorClass="text-blue-500"
                actionLabel="MANAGE POSTS"
              />
              <StatCard
                title="Client Satisfaction"
                value="98%"
                change="+2%"
                icon={CheckCircle}
                colorClass="text-green-500"
              />
              <StatCard
                title="Revenue (Services)"
                value="$15k"
                change="This Month"
                icon={DollarSign}
                colorClass="text-cyan-500"
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">
                  Service Breakdown
                </h3>
                <div className="h-[300px] w-full flex justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={businessData}
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#f97316" />
                        <Cell fill="#3b82f6" />
                        <Cell fill="#22d3ee" />
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              {/* Quick Actions for Business Owner */}
              <div className="glass-panel p-6 rounded-2xl border border-white/20 dark:border-slate-800 flex flex-col justify-center gap-4">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                  Quick Management
                </h3>
                <button className="flex items-center justify-between p-4 bg-slate-100 dark:bg-white/5 rounded-xl hover:bg-orange-100 dark:hover:bg-orange-900/20 transition-colors group">
                  <span className="font-bold">Post New Job Opening</span>
                  <Plus className="text-orange-500" />
                </button>
                <button className="flex items-center justify-between p-4 bg-slate-100 dark:bg-white/5 rounded-xl hover:bg-cyan-100 dark:hover:bg-cyan-900/20 transition-colors group">
                  <span className="font-bold">Update Service Menu</span>
                  <PenTool className="text-cyan-500" />
                </button>
              </div>
            </div>
          </>
        );

      // ---------------- FREELANCER & JOB HUNTER & GUEST ----------------
      case "FREELANCER":
      case "JOB_HUNTER":
        return (
          <CandidateDashboard onNavigate={onNavigate} isDarkMode={isDarkMode} />
        );
      default:
        // No dashboard for these roles.
        return (
          <div className="flex flex-col items-center justify-center h-[50vh] text-center">
            <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-4">
              <BarChart3 size={48} className="text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
              Dashboard Unavailable
            </h3>
            <p className="text-slate-500 max-w-md">
              Your account type ({userRole.replace("_", " ")}) does not have
              access to a dashboard. Please use the Hub or Profile to manage
              your activities.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen text-start">
      {toast && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[999] flex items-center gap-3 px-6 py-4 bg-slate-900 border border-slate-800 dark:bg-white dark:border-slate-200 text-white dark:text-slate-950 shadow-2xl rounded-2xl animate-fade-in font-bold text-sm">
          <div className={`w-2.5 h-2.5 rounded-full ${toast.type === 'success' ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : toast.type === 'error' ? 'bg-rose-500 shadow-[0_0_10px_#f43f5e]' : 'bg-cyan-500 shadow-[0_0_10px_#06b6d4]'}`} />
          <span>{toast.message}</span>
        </div>
      )}

      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white brand-font uppercase">
            {lang === 'ar' ? (
              userRole === 'COMPANY' ? <>لوحة تحكم <span className="text-cyan-600 dark:text-cyan-400">الشركة والمنشأة</span></>
              : userRole === 'FREELANCER' ? <>لوحة تحكم <span className="text-cyan-600 dark:text-cyan-400">المستقل</span></>
              : userRole === 'JOB_HUNTER' ? <>لوحة تحكم <span className="text-cyan-600 dark:text-cyan-400">الباحث عن عمل</span></>
              : <>لوحة تحكم <span className="text-cyan-600 dark:text-cyan-400">المستخدم</span></>
            ) : (
              <>{userRole.replace("_", " ")}{" "}
              <span className="text-cyan-600 dark:text-cyan-400">DASHBOARD</span></>
            )}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            {userRole === "COMPANY"
              ? (lang === 'ar' ? "نظام دعم اتخاذ القرار وتتبع المؤشرات للمنشآت الكبرى." : "Enterprise Decision Support System")
              : (lang === 'ar' ? "مرحباً بعودتك مجدداً. إليك لمحة عامة وشاملة لنشاطك اليوم." : "Welcome back. Here is your ecosystem overview.")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 text-xs font-bold border border-cyan-200 dark:border-cyan-800 flex items-center gap-1 font-mono">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
            {lang === 'ar' ? 'مؤشرات فورية مباشرة' : 'LIVE DATA'}
          </span>
        </div>
      </div>

      <div className="animate-fade-in">{renderContent()}</div>
    </div>
  );
};

export default Dashboard;
