'use client';

import { revenueChartData } from '@/lib/mockData';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 text-white text-xs px-4 py-3 rounded-xl shadow-xl">
        <p className="font-semibold mb-2">{label}</p>
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
            <span className="capitalize">{p.dataKey}:</span>
            <span className="font-bold">${p.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function RevenueChart({ loading }: { loading?: boolean }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-5 border border-slate-100"
        style={{ boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
        <div className="skeleton h-5 w-40 mb-4" />
        <div className="skeleton h-48 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100"
      style={{ boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-base font-bold text-slate-800">Revenue Overview</p>
          <p className="text-xs text-slate-400">Monthly revenue vs expenses</p>
        </div>
        <select className="text-xs border border-slate-200 rounded-lg px-2 py-1 outline-none text-slate-600">
          <option>This Year</option>
          <option>Last Year</option>
        </select>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={revenueChartData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366F1" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false}
            tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="revenue" stroke="#6366F1" strokeWidth={2.5}
            fill="url(#revGrad)" dot={false} activeDot={{ r: 5, fill: '#6366F1' }} />
          <Area type="monotone" dataKey="expenses" stroke="#10B981" strokeWidth={2}
            fill="url(#expGrad)" dot={false} activeDot={{ r: 5, fill: '#10B981' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
