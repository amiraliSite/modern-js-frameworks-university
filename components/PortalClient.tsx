'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { BookOpen, Layers, MonitorPlay } from 'lucide-react';
import Header from '@/components/Header';
import MobileBottomNav from '@/components/MobileBottomNav';
import ExportButtonGroup from '@/components/ExportButtonGroup';
import FrameworkExplorer from '@/components/FrameworkExplorer';
import ArchitectureSimulator from '@/components/ArchitectureSimulator';
import ComparisonMatrix from '@/components/ComparisonMatrix';
import ResourceLibrary from '@/components/ResourceLibrary';
import PresentationModal from '@/components/PresentationModal';
import heroBlueprintImg from '@/src/assets/images/hero_web_architecture_1796469612939.jpg';

const HERO_METRICS = [
  {
    value: '۸ فریم‌ورک',
    label: 'تحلیل عمیق از تایپ‌اسکریپت تا متافریم‌ورک‌ها',
  },
  {
    value: '۴ استراتژی',
    label: 'شبیه‌ساز زنده جریان CSR، SSR، SSG و RSC',
  },
  {
    value: '۱۰ اسلاید',
    label: 'حالت ارائه تمام‌صفحه کلاسی با یادداشت استاد',
  },
  {
    value: '۳ فرمت',
    label: 'خروجی مستقیم PPTX، PDF و DOCX بدون نیاز به سرور',
  },
];

export default function PortalClient() {
  const [presentationOpen, setPresentationOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header onOpenPresentation={() => setPresentationOpen(true)} />

      <main className="flex-1">
        {/* Hero Showcase */}
        <section
          id="hero"
          className="relative overflow-hidden bg-[#070D1A] text-white"
        >
          {/* Subtle architectural blueprint coordinate mesh */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-0 w-72 h-72 sm:w-[480px] sm:h-[480px] rounded-full bg-sky-500/15 blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 space-y-8 sm:space-y-10">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch min-w-0">
              {/* Narrative & Primary Actions */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 min-w-0 flex flex-col justify-between gap-7"
              >
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm font-semibold text-sky-400">
                    ارائه جامع مهندسی نرم‌افزار · مباحث مدرن وب و جاوااسکریپت
                  </p>

                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white leading-[1.3] tracking-tight">
                    معماری فریم‌ورک‌های مدرن جاوااسکریپت و الگوریتم‌های رندرینگ وب
                  </h1>

                  <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-2xl">
                    تحلیل مهندسی TypeScript، React 19، Next.js 15، Vue 3، Angular،
                    Svelte 5، Astro و Node.js همراه با شبیه‌ساز مرحله‌به‌مرحله رندر،
                    نکات دفاع پروژه دانشگاهی و خروجی استاندارد اسلاید و جزوه.
                  </p>
                </div>

                <div className="space-y-5">
                  {/* Single Dominant Primary CTA + Secondary Action */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPresentationOpen(true)}
                      className="inline-flex items-center justify-center gap-2.5 px-6 min-h-[48px] text-sm font-bold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                    >
                      <MonitorPlay className="w-4 h-4 shrink-0" />
                      <span>شروع ارائه کلاسی (۱۰ اسلاید)</span>
                    </button>

                    <a
                      href="#resources"
                      className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] text-sm font-semibold text-slate-100 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <BookOpen className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>مرور درسنامه‌ها و منابع</span>
                    </a>
                  </div>

                  {/* Direct 3-Format Client-Side Export Bar */}
                  <div className="pt-4 border-t border-slate-800/80 space-y-2.5">
                    <span className="text-xs font-medium text-slate-400 block">
                      دریافت مستقیم کل پکیج ارائه برای استاد و دانشجویان (اجرای کامل روی مرورگر):
                    </span>
                    <ExportButtonGroup scope="full" compact darkSurface />
                  </div>
                </div>
              </motion.div>

              {/* Architectural Hero Media Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5 min-w-0 flex"
              >
                <div className="relative w-full min-h-[220px] sm:min-h-[320px] lg:min-h-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 flex flex-col items-center justify-center gap-3 text-slate-500 p-6 text-center"
                  >
                    <Layers className="w-10 h-10 text-sky-400/70" />
                    <span className="text-xs font-medium">
                      معماری چندلایه مرورگر، لبه شبکه و سرور
                    </span>
                  </div>
                  <Image
                    src={heroBlueprintImg}
                    alt="نمودار معماری لایه‌ای وب مدرن از مرورگر تا سرور و پایگاه داده"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                    <p className="text-xs font-semibold text-sky-300">
                      ساختار سه‌لایه وب مدرن
                    </p>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      تعامل رابط کاربری، هیدراتاسیون جزئی و رندر سمت سرور در معماری معاصر
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 4-Column Quantitative Academic Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-slate-800/80">
              {HERO_METRICS.map((item, idx) => (
                <motion.div
                  key={item.value}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: 0.12 + idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-slate-900/75 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-1.5"
                >
                  <span className="text-xl sm:text-2xl font-extrabold text-white tabular-nums block">
                    {item.value}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-300 leading-relaxed block">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Crisp SVG architectural wave separator into light reading surface */}
          <div className="relative w-full h-8 sm:h-12 overflow-hidden">
            <svg
              viewBox="0 0 1440 60"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full fill-white"
              aria-hidden="true"
            >
              <path d="M0,40 C320,8 640,56 960,28 C1180,8 1340,22 1440,36 L1440,60 L0,60 Z" />
            </svg>
          </div>
        </section>

        <FrameworkExplorer />
        <ArchitectureSimulator />
        <ComparisonMatrix />
        <ResourceLibrary />
      </main>

      <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-8 pb-24 md:py-9 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <p className="text-center sm:text-right text-slate-400">
            پلتفرم آموزشی و ارائه دانشگاهی مهندسی کامپیوتر — معماری وب مدرن
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 text-slate-300">
            <a href="#frameworks" className="hover:text-white transition-colors">
              فریم‌ورک‌ها
            </a>
            <a href="#simulator" className="hover:text-white transition-colors">
              شبیه‌ساز رندر
            </a>
            <a href="#comparison" className="hover:text-white transition-colors">
              ماتریس مقایسه
            </a>
            <a href="#resources" className="hover:text-white transition-colors">
              بانک منابع
            </a>
          </div>
        </div>
      </footer>

      <MobileBottomNav />

      {presentationOpen && (
        <PresentationModal
          open={presentationOpen}
          onClose={() => setPresentationOpen(false)}
        />
      )}
    </div>
  );
}
