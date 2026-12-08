'use client';

import { MonitorPlay } from 'lucide-react';

interface HeaderProps {
  onOpenPresentation: () => void;
}

export default function Header({ onOpenPresentation }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/92 backdrop-blur-md border-b border-slate-800/80 text-white no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#hero"
          className="text-base sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
        >
          معماری وب مدرن
        </a>

        <nav
          aria-label="ناوبری اصلی"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <a
            href="#frameworks"
            className="hover:text-white hover:underline underline-offset-8 decoration-sky-400 transition-colors whitespace-nowrap shrink-0"
          >
            فریم‌ورک‌ها
          </a>
          <a
            href="#simulator"
            className="hover:text-white hover:underline underline-offset-8 decoration-sky-400 transition-colors whitespace-nowrap shrink-0"
          >
            شبیه‌ساز رندر
          </a>
          <a
            href="#comparison"
            className="hover:text-white hover:underline underline-offset-8 decoration-sky-400 transition-colors whitespace-nowrap shrink-0"
          >
            ماتریس مقایسه
          </a>
          <a
            href="#resources"
            className="hover:text-white hover:underline underline-offset-8 decoration-sky-400 transition-colors whitespace-nowrap shrink-0"
          >
            بانک منابع
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenPresentation}
            className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 min-h-[40px] text-xs sm:text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <MonitorPlay className="w-4 h-4 shrink-0" />
            <span>ارائه کلاسی</span>
          </button>
        </div>
      </div>
    </header>
  );
}
