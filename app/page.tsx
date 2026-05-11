'use client';

import { useState, useEffect } from 'react';
import TopBar from '@/components/layout/TopBar';
import StatCard from '@/components/dashboard/StatCard';
import RevenueChart from '@/components/dashboard/RevenueChart';
import RecentActivity from '@/components/dashboard/RecentActivity';
import { DollarSign, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial load for skeletons
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar title="Dashboard Overview" />
      
      <div className="p-6 flex-1 max-w-[1600px] w-full mx-auto">
        <div className="mb-6 fade-in">
          <h2 className="text-2xl font-bold text-slate-800">Welcome back, Admin! 👋</h2>
          <p className="text-slate-500 text-sm mt-1">Here's what's happening with your agency today.</p>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6 fade-in-delay-1">
          <StatCard
            loading={loading}
            title="Total Revenue" value="$124,500.00" change={12.5}
            icon={<DollarSign size={22} color="white" />}
            gradient="linear-gradient(135deg, #6366F1, #8B5CF6)"
          />
          <StatCard
            loading={loading}
            title="Total Invoices" value="1,245" change={5.2}
            icon={<FileText size={22} color="white" />}
            gradient="linear-gradient(135deg, #3B82F6, #2DD4BF)"
          />
          <StatCard
            loading={loading}
            title="Paid Invoices" value="980" change={-2.4}
            icon={<CheckCircle2 size={22} color="white" />}
            gradient="linear-gradient(135deg, #10B981, #34D399)"
          />
          <StatCard
            loading={loading}
            title="Outstanding" value="$24,300.00" change={8.1}
            icon={<AlertCircle size={22} color="white" />}
            gradient="linear-gradient(135deg, #F59E0B, #FBBF24)"
          />
        </div>

        {/* Charts & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 fade-in-delay-2">
          <div className="lg:col-span-2">
            <RevenueChart loading={loading} />
          </div>
          <div>
            <RecentActivity loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}
