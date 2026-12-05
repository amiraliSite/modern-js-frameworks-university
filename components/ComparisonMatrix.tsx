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
    label: 'نمای کامل مقایسه همه فریم‌ورک‌ها',
    recommendedIds: [],
    rationale:
      'تمامی فناوری‌ها را از نظر مدل رندر، اندازه باندل، منحنی یادگیری و کاربرد مهندسی کنار هم مقایسه کنید.',
  },
  {
    id: 'thesis-fullstack',
    label: 'پروژه کارشناسی فول‌استک و سئو-محور',
    recommendedIds: ['nextjs', 'typescript', 'react'],
    rationale:
      'ترکیب Next.js 15 با React 19 و TypeScript هم رندر سرور سریع برای سئو ارائه می‌دهد و هم لایه API/دیتابیس را یکپارچه مدیریت می‌کند.',
  },
  {
    id: 'dashboard-spa',
    label: 'داشبورد تعاملی سریع و تیم دانشجویی',
    recommendedIds: ['vue', 'svelte', 'typescript'],
    rationale:
      'Vue 3 و Svelte 5 با یادگیری سریع و واکنش‌گرایی دقیق، بهترین بازده زمانی را برای ساخت پنل‌های تحلیلی و پروژه‌های کلاسی دارند.',
  },
  {
    id: 'enterprise',
    label: 'سامانه سازمانی بزرگ و چندتیمی',
    recommendedIds: ['angular', 'nodejs-nestjs', 'typescript'],
    rationale:
      'Angular در فرانت‌اند و NestJS در بک‌اند هر دو بر پایه TypeScript و Dependency Injection معماری یکپارچه‌ای به تیم‌های بزرگ تحمیل می‌کنند.',
  },
  {
    id: 'content-speed',
    label: 'وب‌سایت مستندات، نشریه یا همایش علمی',
    recommendedIds: ['astro', 'nextjs'],
    rationale:
      'معماری جزیره‌ای Astro با ارسال صفر جاوااسکریپت پیش‌فرض، بالاترین سرعت بارگذاری و امتیاز Core Web Vitals را تضمین می‌کند.',
  },
];

export default function ComparisonMatrix() {
  const [scenarioId, setScenarioId] = useState<string>('all');
  const activeScenario =
    SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];

  return (
    <section
      id="comparison"
      className="py-16 sm:py-20 border-t border-slate-200 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 max-w-3xl">
          <p className="text-sm font-semibold text-sky-700">
            ۰۳. ماتریس مقایسه مهندسی و انتخاب فناوری
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            مقایسه تطبیقی ابزارهای اکوسیستم جاوااسکریپت
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            نوع پروژه دانشگاهی یا صنعتی خود را انتخاب کنید تا فناوری‌های متناسب در
            جدول زیر برجسته شوند.
          </p>
        </div>

        {/* Scenario Recommender Bar */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioId(sc.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scenarioId === sc.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="flex items-start gap-2.5 text-sm text-slate-700 pt-1">
            <Compass className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
            <p className="leading-relaxed">{activeScenario.rationale}</p>
          </div>
        </div>

        {/* Responsive Data Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-2xl">
          <table className="w-full text-right border-collapse min-w-[780px]">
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
