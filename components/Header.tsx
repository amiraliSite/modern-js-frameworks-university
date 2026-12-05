'use client';

import { MonitorPlay } from 'lucide-react';

interface HeaderProps {
  onOpenPresentation: () => void;
}

export default function Header({ onOpenPresentation }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#"
          className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
        >
          معماری وب مدرن
        </a>

        <nav
          aria-label="ناوبری اصلی"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#frameworks"
            className="hover:text-slate-900 hover:underline underline-offset-8 decoration-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            فریم‌ورک‌ها
          </a>
          <a
            href="#simulator"
            className="hover:text-slate-900 hover:underline underline-offset-8 decoration-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            شبیه‌ساز رندر
          </a>
          <a
            href="#comparison"
            className="hover:text-slate-900 hover:underline underline-offset-8 decoration-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            مقایسه فنی
          </a>
          <a
            href="#resources"
            className="hover:text-slate-900 hover:underline underline-offset-8 decoration-sky-600 transition-colors whitespace-nowrap shrink-0"
          >
            منابع درسی
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenPresentation}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <MonitorPlay className="w-4 h-4" />
            <span>حالت ارائه کلاسی</span>
          </button>
        </div>
      </div>
    </header>
  );
}
