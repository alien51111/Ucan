import React from 'react';
import { mockCompany } from '@/lib/mock-data/company';
import CompanyHeader from '@/components/company/CompanyHeader';
import CompanyTabs from '@/components/company/CompanyTabs';

export default function CompanyPage({ companyId }: { companyId: string }) {
  // In a real app, use companyId to fetch the company
  const company = mockCompany;

  return (
    <div className="min-h-screen bg-slate-50">
      <CompanyHeader company={company} />
      <CompanyTabs company={company} />
    </div>
  );
}
