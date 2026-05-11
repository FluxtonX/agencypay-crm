'use client';

import { useState, useMemo } from 'react';
import { Invoice } from '@/lib/types';
import StatusBadge from './StatusBadge';
import ActionDropdown from './ActionDropdown';
import { ArrowUpDown, Eye, Send } from 'lucide-react';

interface InvoiceTableProps {
  invoices: Invoice[];
  loading?: boolean;
}

type SortField = keyof Invoice;

const SkeletonRow = () => (
  <tr>
    {Array.from({ length: 12 }).map((_, i) => (
      <td key={i} className="px-4 py-3">
        <div className="skeleton h-4 rounded" style={{ width: `${60 + Math.random() * 40}%` }} />
      </td>
    ))}
  </tr>
);

export default function InvoiceTable({ invoices, loading }: InvoiceTableProps) {
  const [sortField, setSortField] = useState<SortField>('id');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const sorted = useMemo(() => {
    return [...invoices].sort((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      if (av == null) return 1;
      if (bv == null) return -1;
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [invoices, sortField, sortDir]);

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const Th = ({ label, field }: { label: string; field?: SortField }) => (
    <th
      onClick={() => field && handleSort(field)}
      className={`px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap select-none ${field ? 'cursor-pointer hover:text-indigo-600' : ''}`}
    >
      <div className="flex items-center gap-1">
        {label}
        {field && <ArrowUpDown size={11} className="opacity-40" />}
      </div>
    </th>
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden"
      style={{ boxShadow: '0 2px 16px rgba(15,23,42,0.06)' }}>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <Th label="Status"       field="status" />
              <Th label="Type"         field="type" />
              <Th label="Invoice #"    field="invoiceNumber" />
              <Th label="Created"      field="created" />
              <Th label="Expires"      field="expires" />
              <Th label="Full Name"    field="fullName" />
              <Th label="Company"      field="company" />
              <Th label="Total"        field="total" />
              <Th label="Payment Date" field="paymentDate" />
              <Th label="Sent"         field="sent" />
              <Th label="Views"        field="views" />
              <Th label="Actions" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)
              : sorted.map((inv, idx) => (
                <tr
                  key={inv.id}
                  className="invoice-row"
                  style={{ animationDelay: `${idx * 30}ms` }}
                >
                  <td className="px-4 py-3">
                    <StatusBadge
                      status={inv.status}
                      label={inv.status === 'Paid' ? 'Paid with agncypay' : undefined}
                    />
                  </td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{inv.type}</td>
                  <td className="px-4 py-3 font-mono text-indigo-600 font-semibold">#{inv.invoiceNumber}</td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{inv.created}</td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{inv.expires}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 whitespace-nowrap">{inv.fullName}</td>
                  <td className="px-4 py-3 text-slate-500 max-w-[140px] truncate">{inv.company || '—'}</td>
                  <td className="px-4 py-3 font-semibold text-slate-800">
                    ${inv.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                    {inv.paymentDate ?? <span className="text-slate-300">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Send size={12} className="text-slate-400" />
                      <span className="text-slate-600">{inv.sent}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Eye size={12} className="text-slate-400" />
                      <span className="text-slate-600">{inv.views}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <ActionDropdown invoiceId={inv.id} />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      {!loading && (
        <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-400">{sorted.length} invoices total</p>
          <div className="flex items-center gap-1">
            {[1,2,3].map(p => (
              <button key={p}
                className={`w-7 h-7 rounded-lg text-xs font-medium transition-all ${p === 1 ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:bg-slate-100'}`}>
                {p}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
