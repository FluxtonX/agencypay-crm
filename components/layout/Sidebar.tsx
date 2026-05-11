'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, FileText, Receipt, RefreshCw,
  BookOpen, CreditCard, Mail, Settings, ChevronLeft, ChevronRight,
  Zap
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard',          href: '/',                   icon: LayoutDashboard },
  { label: 'Contacts',           href: '/contacts',           icon: Users },
  { label: 'Estimates',          href: '/estimates',          icon: FileText },
  { label: 'Invoices',           href: '/invoices',           icon: Receipt },
  { label: 'Recurring Invoices', href: '/recurring-invoices', icon: RefreshCw },
  { label: 'Statement',          href: '/statement',          icon: BookOpen },
  { label: 'Expenses',           href: '/expenses',           icon: CreditCard },
  { label: 'Email Logs',         href: '/email-logs',         icon: Mail },
  { label: 'Settings',           href: '/settings',           icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className="fixed top-0 left-0 h-screen z-50 flex flex-col transition-all duration-300"
      style={{
        width: collapsed ? 68 : 240,
        background: 'linear-gradient(180deg, #0F172A 0%, #1E1B4B 100%)',
        boxShadow: '4px 0 24px rgba(99,102,241,0.12)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}>
          <Zap size={18} color="white" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <span className="text-white font-bold text-lg tracking-tight">
            Agency<span style={{ color: '#818CF8' }}>Pay</span>
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className="flex items-center gap-3 mx-2 my-0.5 px-3 py-2.5 rounded-xl transition-all duration-200 group relative"
              style={{
                background: active ? 'rgba(99,102,241,0.2)' : 'transparent',
                color: active ? '#A5B4FC' : '#94A3B8',
                borderLeft: active ? '3px solid #6366F1' : '3px solid transparent',
              }}
            >
              <Icon size={18} className="flex-shrink-0 transition-transform group-hover:scale-110"
                style={{ color: active ? '#818CF8' : '#64748B' }} />
              {!collapsed && (
                <span className="text-sm font-medium whitespace-nowrap"
                  style={{ color: active ? '#E0E7FF' : '#94A3B8' }}>
                  {item.label}
                </span>
              )}
              {active && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full pulse-dot"
                  style={{ background: '#6366F1' }} />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center py-2 rounded-xl transition-all duration-200 hover:bg-white/10"
          style={{ color: '#64748B' }}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!collapsed && <span className="ml-2 text-xs">Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
