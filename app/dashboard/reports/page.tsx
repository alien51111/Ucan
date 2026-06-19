"use client";

import React, { useState } from "react";
import { ReportsCenter } from "../../../components/dashboard/ReportsCenter";
import { useTranslationStore } from "../../../store/translationStore";
import { useHRStore } from "../../../store/hrStore";

export default function ReportsPage() {
  const { lang } = useTranslationStore();
  const { setActiveHRTab } = useHRStore();
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      {toast && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[999] flex items-center gap-3 px-6 py-4 bg-slate-900 text-white shadow-2xl rounded-2xl font-bold text-sm">
          <span>{toast.message}</span>
        </div>
      )}
      <ReportsCenter
        lang={lang}
        onBack={() => {
          if (typeof window !== "undefined") window.history.back();
        }}
        onNavigate={() => {
          if (typeof window !== "undefined") window.location.href = "/company/hr/employees";
        }}
        setActiveHRTab={setActiveHRTab}
        showToast={showToast}
      />
    </div>
  );
}
