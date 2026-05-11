'use client';

import { Construction, Sparkles } from 'lucide-react';

export default function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] fade-in">
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-indigo-500 blur-[40px] opacity-20 rounded-full" />
        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center relative shadow-xl border border-slate-100">
          <Construction size={40} className="text-indigo-600" />
          <Sparkles size={20} className="absolute -top-2 -right-2 text-amber-400 animate-pulse" />
        </div>
      </div>
      
      <h2 className="text-3xl font-extrabold text-slate-800 mb-2">{title}</h2>
      <p className="text-slate-500 max-w-sm text-center mb-8 leading-relaxed">
        We're working hard to bring you the best experience. This module is currently under construction and will be available soon!
      </p>
      
      <button className="px-6 py-2.5 rounded-xl font-medium text-sm text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors">
        Notify Me When Ready
      </button>
    </div>
  );
}
