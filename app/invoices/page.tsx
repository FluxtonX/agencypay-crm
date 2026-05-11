'use client';

import { useState, useEffect } from 'react';
import TopBar from '@/components/layout/TopBar';
import DonutChartCard from '@/components/invoices/DonutChartCard';
import InvoiceFilters from '@/components/invoices/InvoiceFilters';
import InvoiceTable from '@/components/invoices/InvoiceTable';
import { 
  mockInvoices, paymentsDonutData, paymentMethodsData, statusDonutData, typeDonutData 
} from '@/lib/mockData';

export default function InvoicesPage() {
  const [loading, setLoading] = useState(true);
  const [invoices, setInvoices] = useState(mockInvoices);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const handleSearch = (q: string) => {
    const lower = q.toLowerCase();
    const filtered = mockInvoices.filter(i => 
      i.fullName.toLowerCase().includes(lower) || 
      i.company.toLowerCase().includes(lower) ||
      i.invoiceNumber.includes(lower)
    );
    setInvoices(filtered);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F5F9]">
      <TopBar title="View Invoices" />
      
      <div className="p-6 flex-1 max-w-[1600px] w-full mx-auto">
        
        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6 fade-in">
          <DonutChartCard 
            loading={loading}
            title="Payments" 
            data={paymentsDonutData}
            centerLabel="Total"
            centerValue="$7,335.60" 
          />
          <DonutChartCard 
            loading={loading}
            title="Payment Methods" 
            data={paymentMethodsData} 
            centerLabel="Methods"
            centerValue="3"
          />
          <DonutChartCard 
            loading={loading}
            title="Status" 
            data={statusDonutData} 
            centerLabel="Invoices"
            centerValue="15"
          />
          <DonutChartCard 
            loading={loading}
            title="Type" 
            data={typeDonutData} 
            centerLabel="Types"
            centerValue="2"
          />
        </div>

        {/* Filters */}
        <div className="fade-in-delay-1">
          <InvoiceFilters 
            onSearch={handleSearch} 
            onDateFrom={() => {}} 
            onDateTo={() => {}} 
          />
        </div>

        {/* Table */}
        <div className="fade-in-delay-2">
          <InvoiceTable loading={loading} invoices={invoices} />
        </div>

        {/* Footer info */}
        <div className="mt-8 text-center text-xs text-slate-400 pb-4">
          @ 2024 - AgencyPay UI Demo - Built for Speed & Scale
        </div>
      </div>
    </div>
  );
}
