'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowDown, MonitorPlay } from 'lucide-react';
import Header from '@/components/Header';
import PresentationModal from '@/components/PresentationModal';
import FrameworkExplorer from '@/components/FrameworkExplorer';
import ArchitectureSimulator from '@/components/ArchitectureSimulator';
import ComparisonMatrix from '@/components/ComparisonMatrix';
import ResourceLibrary from '@/components/ResourceLibrary';
import ExportButtonGroup from '@/components/ExportButtonGroup';
import heroBlueprintImg from '@/src/assets/images/hero_web_architecture_1796469612939.jpg';

export default function PortalClient() {
  const [presentationOpen, setPresentationOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenPresentation={() => setPresentationOpen(true)} />

      <main className="flex-1">
        {/* Hero Section (Split 2-Column with Balanced Visual Anchor) */}
        <section className="py-14 sm:py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                <p className="text-sm font-semibold text-sky-700">
                  مرجع دانشگاهی مهندسی کامپیوتر و توسعه وب مدرن
                </p>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
                  معماری فریم‌ورک‌های جاوااسکریپت و تایپ‌اسکریپت
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  تحلیل عمیق TypeScript، React 19، Next.js 15، Vue 3، Angular،
                  Svelte 5، Astro و Node.js همراه با شبیه‌ساز زنده رندرینگ، حالت
                  ارائه کلاسی تمام‌صفحه و دریافت آنی فایل‌های پاورپوینت، پی‌دی‌اف و ورد.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setPresentationOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MonitorPlay className="w-4 h-4" />
                    <span>شروع ارائه کلاسی (۱۰ اسلاید)</span>
                  </button>

                  <a
                    href="#resources"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <ArrowDown className="w-4 h-4" />
                    <span>دانلود منابع و جزوه‌ها</span>
                  </a>
                </div>

                <div className="pt-2 space-y-2">
                  <span className="text-xs font-medium text-slate-500 block">
                    دریافت مستقیم کل پکیج ارائه برای استاد و دانشجویان:
                  </span>
                  <ExportButtonGroup scope="full" compact />
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 bg-white">
                  <Image
                    src={heroBlueprintImg}
                    alt="نمودار معماری لایه‌ای وب مدرن از مرورگر تا سرور و پایگاه داده"
                    className="w-full h-full object-cover"
                    priority
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Academic Strip below Hero */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-200">
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                <span className="text-2xl font-extrabold text-slate-900 tabular-nums block">
                  ۸
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-600">
                  فریم‌ورک و هسته تخصصی بررسی‌شده
                </span>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                <span className="text-2xl font-extrabold text-slate-900 tabular-nums block">
                  ۴
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-600">
                  معماری رندر در شبیه‌ساز تعاملی
                </span>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                <span className="text-2xl font-extrabold text-slate-900 tabular-nums block">
                  ۱۰
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-600">
                  اسلاید آماده ارائه در کلاس دانشگاه
                </span>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1">
                <span className="text-2xl font-extrabold text-slate-900 tabular-nums block">
                  ۳ فرمت
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-600">
                  خروجی واقعی PPTX · PDF · DOCX
                </span>
              </div>
            </div>
          </div>
        </section>

        <FrameworkExplorer />
        <ArchitectureSimulator />
        <ComparisonMatrix />
        <ResourceLibrary />
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <p>
            پلتفرم آموزشی و ارائه دانشگاهی مهندسی کامپیوتر — مباحث مدرن جاوااسکریپت و وب
          </p>
          <div className="flex items-center gap-6">
            <a href="#frameworks" className="hover:text-slate-900 transition-colors">
              فریم‌ورک‌ها
            </a>
            <a href="#simulator" className="hover:text-slate-900 transition-colors">
              شبیه‌ساز رندر
            </a>
            <a href="#resources" className="hover:text-slate-900 transition-colors">
              بانک منابع
            </a>
          </div>
        </div>
      </footer>

      {presentationOpen && (
        <PresentationModal
          open={presentationOpen}
          onClose={() => setPresentationOpen(false)}
        />
      )}
    </div>
  );
}
