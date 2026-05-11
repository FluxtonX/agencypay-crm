'use client';

import { DonutDataPoint } from '@/lib/types';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

interface DonutChartCardProps {
  title: string;
  data: DonutDataPoint[];
  centerLabel?: string;
  centerValue?: string;
  loading?: boolean;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 text-white text-xs px-3 py-2 rounded-lg shadow-xl">
        <p className="font-semibold">{payload[0].name}</p>
        <p className="text-slate-300">{typeof payload[0].value === 'number' && payload[0].value > 100
          ? `$${payload[0].value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
          : payload[0].value}
        </p>
      </div>
    );
  }
  return null;
};

export default function DonutChartCard({ title, data, centerLabel, centerValue, loading }: DonutChartCardProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-4 border border-slate-100 flex flex-col gap-3"
        style={{ boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
        <div className="skeleton h-4 w-24" />
        <div className="skeleton h-32 w-32 rounded-full mx-auto" />
        <div className="space-y-2">
          <div className="skeleton h-3 w-full" />
          <div className="skeleton h-3 w-3/4" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 hover:shadow-lg transition-all duration-300"
      style={{ boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">{title}</p>
      <div className="relative h-36">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={42}
              outerRadius={62}
              paddingAngle={2}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {centerValue && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-[10px] text-slate-400">{centerLabel}</p>
            <p className="text-sm font-bold text-slate-700">{centerValue}</p>
          </div>
        )}
      </div>
      <div className="mt-2 space-y-1.5">
        {data.filter(d => d.value > 0).map((item, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
              <span className="text-slate-600 truncate max-w-[100px]">{item.name}</span>
            </div>
            <span className="font-semibold text-slate-700">
              {typeof item.value === 'number' && item.value > 100
                ? `$${item.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
                : item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
