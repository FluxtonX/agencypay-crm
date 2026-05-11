'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown, FileText, Send, Copy, CopyPlus } from 'lucide-react';

const actions = [
  { label: 'Extract to PDF', icon: FileText },
  { label: 'Send Invoice',   icon: Send },
  { label: 'Copy Link',      icon: Copy },
  { label: 'Duplicate',      icon: CopyPlus },
];

export default function ActionDropdown({ invoiceId }: { invoiceId: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
      >
        Actions <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-1 w-44 bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden"
          style={{ boxShadow: '0 8px 32px rgba(15,23,42,0.12)' }}
        >
          {actions.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => { console.log(label, invoiceId); setOpen(false); }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors text-left"
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
