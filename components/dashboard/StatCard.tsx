'use client';

import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  gradient: string;
  loading?: boolean;
}

export default function StatCard({ title, value, change, icon, gradient, loading }: StatCardProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-5 border border-slate-100" style={{ boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
        <div className="skeleton h-4 w-24 mb-4" />
        <div className="skeleton h-8 w-32 mb-3" />
        <div className="skeleton h-3 w-20" />
      </div>
    );
  }

  const isPositive = change >= 0;

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 hover:shadow-lg transition-all duration-300 group cursor-default"
      style={{ boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{ background: gradient }}>
          {icon}
        </div>
        <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${
          isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'
        }`}>
          {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {Math.abs(change)}%
        </span>
      </div>
      <p className="text-slate-500 text-xs font-medium mb-1">{title}</p>
      <p className="text-2xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{value}</p>
    </div>
  );
}
