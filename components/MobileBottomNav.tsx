'use client';

import { useEffect, useState } from 'react';
import { BookOpen, Cpu, GitCompare, Home, Layers } from 'lucide-react';

type NavSectionId = 'hero' | 'frameworks' | 'simulator' | 'comparison' | 'resources';

const MOBILE_NAV_ITEMS: Array<{
  id: NavSectionId;
  label: string;
  href: string;
  Icon: typeof Home;
}> = [
  { id: 'hero', label: 'خانه', href: '#hero', Icon: Home },
  { id: 'frameworks', label: 'فریم‌ورک', href: '#frameworks', Icon: Layers },
  { id: 'simulator', label: 'شبیه‌ساز', href: '#simulator', Icon: Cpu },
  { id: 'comparison', label: 'مقایسه', href: '#comparison', Icon: GitCompare },
  { id: 'resources', label: 'منابع', href: '#resources', Icon: BookOpen },
];

export default function MobileBottomNav() {
  const [activeId, setActiveId] = useState<NavSectionId>('hero');

  useEffect(() => {
    const sections = MOBILE_NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id as NavSectionId);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="ناوبری پایین موبایل"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(15,23,42,0.08)] no-print"
    >
      <div className="grid grid-cols-5 h-full max-w-md mx-auto">
        {MOBILE_NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          const Icon = item.Icon;

          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveId(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-600 ${
                isActive
                  ? 'text-sky-700 font-bold'
                  : 'text-slate-500 hover:text-slate-900 font-medium'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-3 h-0.5 bg-sky-600 rounded-b-full"
                />
              )}
              <Icon className="w-[19px] h-[19px] shrink-0" strokeWidth={isActive ? 2.3 : 1.8} />
              <span className="text-[10.5px] leading-none whitespace-nowrap shrink-0">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
