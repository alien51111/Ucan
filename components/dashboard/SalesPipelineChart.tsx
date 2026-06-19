import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowUpRight } from "lucide-react";
import { getRevenueForecastData } from "./RevenueChart";

interface SalesPipelineChartProps {
  lang: "ar" | "en";
  chartGridColor: string;
  chartTextColor: string;
  onClick?: () => void;
}

export const SalesPipelineChart: React.FC<SalesPipelineChartProps> = ({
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
          {t("مراحل مسار المرشحين", "Candidate Pipeline Stages")}
          <ArrowUpRight size={16} className="opacity-50" />
        </h3>
        <div className="flex gap-2">
          <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />{" "}
            {t("المرشحون", "Candidates")}
          </span>
          <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-slate-400">
            <div className="w-2 h-2 rounded-full bg-[#22B8C4]" />{" "}
            {t("الهدف", "Target")}
          </span>
        </div>
      </div>

      <div className="h-[300px] w-full pointer-events-none">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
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
        </ResponsiveContainer>
      </div>
    </div>
  );
};
