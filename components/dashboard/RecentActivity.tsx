'use client';

import { CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';

const activities = [
  { id: 1, title: 'Invoice #0016 Paid', time: '2 mins ago', amount: '+$406.80', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 2, title: 'Invoice #0017 Overdue', time: '1 hour ago', amount: 'Unpaid', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
  { id: 3, title: 'New Estimate Sent', time: '3 hours ago', amount: '$1,200.00', icon: Clock, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { id: 4, title: 'Payment Failed', time: 'Yesterday', amount: '$250.00', icon: XCircle, color: 'text-amber-500', bg: 'bg-amber-50' },
  { id: 5, title: 'Invoice #0015 Paid', time: 'Yesterday', amount: '+$507.48', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
];

export default function RecentActivity({ loading }: { loading?: boolean }) {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-5 border border-slate-100" style={{ boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
        <div className="skeleton h-5 w-32 mb-4" />
        <div className="space-y-4">
          {[1,2,3,4].map(i => (
            <div key={i} className="flex gap-3 items-center">
              <div className="skeleton w-10 h-10 rounded-full flex-shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="skeleton h-3 w-3/4" />
                <div className="skeleton h-2 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100"
      style={{ boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
      <div className="flex items-center justify-between mb-4">
        <p className="text-base font-bold text-slate-800">Recent Activity</p>
        <button className="text-xs text-indigo-600 font-medium hover:underline">View All</button>
      </div>
      <div className="space-y-4">
        {activities.map(act => {
          const Icon = act.icon;
          return (
            <div key={act.id} className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${act.bg}`}>
                <Icon size={16} className={act.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate">{act.title}</p>
                <p className="text-xs text-slate-400">{act.time}</p>
              </div>
              <div className={`text-sm font-bold whitespace-nowrap ${act.amount.startsWith('+') ? 'text-emerald-600' : 'text-slate-700'}`}>
                {act.amount}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
