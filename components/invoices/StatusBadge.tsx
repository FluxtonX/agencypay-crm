'use client';

import { InvoiceStatus } from '@/lib/types';

const config: Record<InvoiceStatus, { bg: string; text: string; dot: string }> = {
  Paid:    { bg: '#D1FAE5', text: '#065F46', dot: '#10B981' },
  Overdue: { bg: '#FEE2E2', text: '#991B1B', dot: '#EF4444' },
  Partial: { bg: '#FEF3C7', text: '#92400E', dot: '#F59E0B' },
  Unpaid:  { bg: '#DBEAFE', text: '#1E40AF', dot: '#3B82F6' },
};

export default function StatusBadge({ status, label }: { status: InvoiceStatus; label?: string }) {
  const c = config[status];
  const display = label ?? status;
  const isAgncyLabel = typeof display === 'string' && display.toLowerCase().includes('agncypay');
  const fontSize = isAgncyLabel ? '11px' : 'clamp(11px, 1.2vw, 13px)';
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-semibold"
      style={{ background: c.bg, color: c.text, fontSize }}
    >
      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: c.dot }} />
      <span style={{ display: 'inline-block', maxWidth: isAgncyLabel ? '7rem' : '9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {display}
      </span>
    </span>
  );
}
