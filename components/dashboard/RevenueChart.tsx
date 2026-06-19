import React from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight } from "lucide-react";

interface RevenueChartProps {
  lang: "ar" | "en";
  chartGridColor: string;
  chartTextColor: string;
  onClick?: () => void;
}

// ✓ hiring-chart-data updated
export const getRevenueForecastData = (lang: "ar" | "en") => {
  const months =
    lang === "ar"
      ? ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو"]
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  const actual = [82, 95, 110, 118, 130, null, null];
  const forecast = [82, 95, 110, 118, 130, 145, 160];
  return months.map((name, i) => ({
    name,
    actual: actual[i],
    forecast: forecast[i],
  }));
};

export const RevenueChart: React.FC<RevenueChartProps> = ({
  lang,
  chartGridColor,
  chartTextColor,
  onClick,
}) => {
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const data = getRevenueForecastData(lang);

  return (
    <div
      className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-[#22B8C4]/50 transition-colors"
      onClick={onClick}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
          {t("اتجاه التقديمات والتوظيف", "Applications & Hiring Trend")}
          <ArrowUpRight size={16} className="opacity-50" />
        </h3>
        <div className="flex gap-2">
          <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400">
            <div className="w-2 h-2 rounded-full bg-blue-500" />{" "}
            {t("المتقدمون", "Applicants")}
          </span>
          <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400">
            <div className="w-2 h-2 rounded-full bg-[#22B8C4]" />{" "}
            {t("التوقعات", "Forecast")}
          </span>
        </div>
      </div>

      <div className="h-[300px] w-full pointer-events-none">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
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
              stroke="#22B8C4"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ r: 4 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
