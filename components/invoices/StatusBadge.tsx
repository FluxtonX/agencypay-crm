'use client';

import { InvoiceStatus } from '@/lib/types';

const config: Record<InvoiceStatus, { bg: string; text: string; dot: string }> = {
  Paid:    { bg: '#D1FAE5', text: '#065F46', dot: '#10B981' },
  Overdue: { bg: '#FEE2E2', text: '#991B1B', dot: '#EF4444' },
  Partial: { bg: '#FEF3C7', text: '#92400E', dot: '#F59E0B' },
  Unpaid:  { bg: '#DBEAFE', text: '#1E40AF', dot: '#3B82F6' },
};

export default function StatusBadge({ status }: { status: InvoiceStatus }) {
  const c = config[status];
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ background: c.bg, color: c.text }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: c.dot }} />
      {status}
    </span>
  );
}
