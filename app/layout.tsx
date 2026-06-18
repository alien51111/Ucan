import React from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="antialiased bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-white">
      {children}
    </div>
  );
}