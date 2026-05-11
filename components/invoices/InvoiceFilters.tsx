'use client';

import { useState } from 'react';
import { Search, Calendar, Plus, Download, Settings2, RefreshCw } from 'lucide-react';

interface InvoiceFiltersProps {
  onSearch: (q: string) => void;
  onDateFrom: (d: string) => void;
  onDateTo: (d: string) => void;
}

export default function InvoiceFilters({ onSearch, onDateFrom, onDateTo }: InvoiceFiltersProps) {
  const [from, setFrom] = useState('');
  const [to,   setTo]   = useState('');

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-4 mb-4"
      style={{ boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
      {/* Top row */}
      <div className="flex flex-wrap items-center gap-3 justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative flex items-center">
            <Search size={14} className="absolute left-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search invoices..."
              onChange={e => onSearch(e.target.value)}
              className="pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all w-48"
            />
          </div>

          {/* From */}
          <div className="relative flex items-center">
            <Calendar size={13} className="absolute left-3 text-slate-400" />
            <input
              type="date"
              value={from}
              onChange={e => { setFrom(e.target.value); onDateFrom(e.target.value); }}
              className="pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
            />
          </div>

          <span className="text-slate-400 text-sm">to</span>

          {/* To */}
          <div className="relative flex items-center">
            <Calendar size={13} className="absolute left-3 text-slate-400" />
            <input
              type="date"
              value={to}
              onChange={e => { setTo(e.target.value); onDateTo(e.target.value); }}
              className="pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
            />
          </div>

          <button className="px-4 py-2 text-sm font-medium text-white rounded-xl transition-all hover:opacity-90 active:scale-95"
            style={{ background: 'linear-gradient(135deg,#6366F1,#4F46E5)' }}>
            Submit
          </button>
        </div>

        {/* Right buttons */}
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-xl transition-all hover:opacity-90 active:scale-95"
            style={{ background: 'linear-gradient(135deg,#6366F1,#4F46E5)' }}>
            <Plus size={15} strokeWidth={2.5} /> New Invoice
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 transition-all text-slate-500 hover:text-indigo-600">
            <Download size={15} />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 transition-all text-slate-500 hover:text-indigo-600">
            <Settings2 size={15} />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 transition-all text-slate-500 hover:text-indigo-600">
            <RefreshCw size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
