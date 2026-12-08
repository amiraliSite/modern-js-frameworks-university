'use client';

import { useState } from 'react';
import { Compass } from 'lucide-react';
import { FRAMEWORKS_DATA } from '@/lib/curriculum-data';

interface ProjectScenario {
  id: string;
  label: string;
  recommendedIds: string[];
  rationale: string;
}

const SCENARIOS: ProjectScenario[] = [
  {
    id: 'all',
    label: 'نمایش همه فناوری‌ها',
    recommendedIds: [],
    rationale:
      'تمامی فناوری‌های اصلی فرانت‌اند، متا-فریم‌ورک‌ها و ابزارهای بک‌اند بدون اولویت‌دهی فیلتر نمایش داده می‌شوند.',
  },
  {
    id: 'seo-commerce',
    label: 'فروشگاه اینترنتی و سامانه سئو محور',
    recommendedIds: ['nextjs', 'typescript', 'react'],
    rationale:
      'ترکیب Next.js + React + TypeScript با رندر سرور (SSR/RSC) بالاترین بازده در سئو، سرعت ایندکس گوگل و امنیت قرارداد API را ارائه می‌دهد.',
  },
  {
    id: 'enterprise-panel',
    label: 'داشبورد سازمانی و پنل مدیریت پیچیده',
    recommendedIds: ['angular', 'typescript', 'react', 'nodejs'],
    rationale:
      'در سامانه‌های بزرگ سازمانی، ساختار ماژولار Angular یا اکوسیستم TypeScript + React در کنار بک‌اند Node.js مقیاس‌پذیری تیمی را تضمین می‌کند.',
  },
  {
    id: 'content-speed',
    label: 'وب‌سایت محتوایی، مستندات و سرعت بالا',
    recommendedIds: ['astro', 'svelte', 'vue'],
    rationale:
      'Astro با معماری جزیره‌ای و ارسال صفر جاوااسکریپت پیش‌فرض یا کامپایل مستقیم Svelte، بالاترین امتیاز Core Web Vitals را به دست می‌آورد.',
  },
  {
    id: 'student-fast',
    label: 'پروژه کلاسی یا MVP دانشجویی سریع',
    recommendedIds: ['vue', 'svelte', 'nextjs'],
    rationale:
      'Vue 3 و Svelte 5 کمترین منحنی یادگیری را دارند و Next.js نیاز به راه‌اندازی سرور جداگانه را برای تحویل پروژه کامل حذف می‌کند.',
  },
];

export default function ComparisonMatrix() {
  const [scenarioId, setScenarioId] = useState<string>('all');

  const activeScenario =
    SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];

  return (
    <section
      id="comparison"
      className="scroll-mt-16 py-12 sm:py-20 border-t border-slate-200 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 min-w-0">
        <div className="space-y-2.5 max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-sky-700">
            ۰۳. ماتریس مقایسه مهندسی و انتخاب فناوری
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            مقایسه تطبیقی ابزارهای اکوسیستم جاوااسکریپت
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            نوع پروژه دانشگاهی یا صنعتی خود را انتخاب کنید تا فناوری‌های متناسب در
            جدول و کارت‌های زیر برجسته شوند.
          </p>
        </div>

        {/* Scenario Recommender Bar */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioId(sc.id)}
                className={`px-3 sm:px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-semibold rounded-xl border transition-colors text-right max-w-full cursor-pointer ${
                  scenarioId === sc.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 pt-1">
            <Compass className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{activeScenario.rationale}</p>
          </div>
        </div>

        {/* Mobile Card Matrix (Zero Horizontal Squeeze) */}
        <div className="sm:hidden space-y-3">
          {FRAMEWORKS_DATA.map((fw) => {
            const isRecommended =
              activeScenario.recommendedIds.length > 0 &&
              activeScenario.recommendedIds.includes(fw.id);
            const isDimmed =
              activeScenario.recommendedIds.length > 0 && !isRecommended;

            return (
              <article
                key={fw.id}
                className={`rounded-2xl border p-4 space-y-3 transition-opacity ${
                  isRecommended
                    ? 'bg-sky-50/70 border-sky-300'
                    : isDimmed
                    ? 'bg-white border-slate-200 opacity-55'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 dir="ltr" className="font-mono text-base font-extrabold text-slate-900">
                      {fw.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{fw.categoryLabel}</p>
                  </div>
                  {isRecommended ? (
                    <span className="text-xs font-bold text-sky-700 shrink-0">
                      پیشنهاد این سناریو
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-slate-600 shrink-0">
                      یادگیری: {fw.learningCurve}
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-700 leading-relaxed">{fw.tagline}</p>

                <div className="pt-2 border-t border-slate-200/80 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500 block">مدل رندر</span>
                    <span dir="ltr" className="font-mono text-slate-900 font-medium">
                      {fw.renderingModel}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">حجم باندل</span>
                    <span className="text-slate-900 font-medium tabular-nums">
                      {fw.bundleSize}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop & Tablet Structured Comparison Table */}
        <div className="hidden sm:block overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-right border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-slate-900 text-white text-xs sm:text-sm">
                <th className="py-3.5 px-4 font-semibold">فناوری</th>
                <th className="py-3.5 px-4 font-semibold">حوزه</th>
                <th className="py-3.5 px-4 font-semibold">مدل رندر / اجرا</th>
                <th className="py-3.5 px-4 font-semibold">حجم باندل</th>
                <th className="py-3.5 px-4 font-semibold">منحنی یادگیری</th>
                <th className="py-3.5 px-4 font-semibold">کاربرد شاخص</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {FRAMEWORKS_DATA.map((fw) => {
                const isRecommended =
                  activeScenario.recommendedIds.length > 0 &&
                  activeScenario.recommendedIds.includes(fw.id);
                const isDimmed =
                  activeScenario.recommendedIds.length > 0 && !isRecommended;

                return (
                  <tr
                    key={fw.id}
                    className={`transition-colors ${
                      isRecommended
                        ? 'bg-sky-50/80'
                        : isDimmed
                        ? 'bg-white opacity-55'
                        : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-4 px-4 font-bold text-slate-900 whitespace-nowrap">
                      <span dir="ltr" className="font-mono">
                        {fw.name}
                      </span>
                      {isRecommended && (
                        <span className="block text-[11px] font-semibold text-sky-700 mt-0.5">
                          پیشنهاد این سناریو
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-slate-600 text-xs sm:text-sm">
                      {fw.categoryLabel}
                    </td>
                    <td
                      dir="ltr"
                      className="py-4 px-4 font-mono text-xs text-slate-800 text-left"
                    >
                      {fw.renderingModel}
                    </td>
                    <td className="py-4 px-4 text-slate-700 tabular-nums text-xs sm:text-sm">
                      {fw.bundleSize}
                    </td>
                    <td className="py-4 px-4 text-slate-800 font-medium whitespace-nowrap">
                      {fw.learningCurve}
                    </td>
                    <td className="py-4 px-4 text-slate-600 text-xs sm:text-sm max-w-xs leading-relaxed">
                      {fw.tagline}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
