'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Check, Copy, Layers } from 'lucide-react';
import {
  CATEGORY_LABELS,
  FRAMEWORKS_DATA,
  type ResourceCategory,
} from '@/lib/curriculum-data';
import typescriptBlocksImg from '@/src/assets/images/typescript_compiler_blocks_1796469615116.jpg';

type DetailTab = 'concepts' | 'code' | 'exam';

export default function FrameworkExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | 'all'>('all');
  const [activeId, setActiveId] = useState<string>('nextjs');
  const [activeTab, setActiveTab] = useState<DetailTab>('concepts');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredFrameworks = useMemo(() => {
    if (selectedCategory === 'all') return FRAMEWORKS_DATA;
    return FRAMEWORKS_DATA.filter((fw) => fw.category === selectedCategory);
  }, [selectedCategory]);

  const activeFramework = useMemo(() => {
    return (
      filteredFrameworks.find((fw) => fw.id === activeId) ??
      filteredFrameworks[0] ??
      FRAMEWORKS_DATA[0]
    );
  }, [filteredFrameworks, activeId]);

  function handleCategoryChange(cat: ResourceCategory | 'all') {
    setSelectedCategory(cat);
    const nextList =
      cat === 'all'
        ? FRAMEWORKS_DATA
        : FRAMEWORKS_DATA.filter((fw) => fw.category === cat);
    if (nextList.length > 0 && !nextList.some((f) => f.id === activeId)) {
      setActiveId(nextList[0].id);
    }
  }

  async function copyCode(id: string, code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS context; ignore cleanly
    }
  }

  return (
    <section id="frameworks" className="py-16 sm:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-semibold text-sky-700">
              ۰۱. کالبدشکافی فنی فریم‌ورک‌ها و تایپ‌اسکریپت
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              بررسی تخصصی اکوسیستم جاوااسکریپت از هسته تا فول‌استک
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              فریم‌ورک مورد نظر را انتخاب کنید تا معماری رندرینگ، مفاهیم کلیدی، نمونه کد
              استاندارد و نکات طلایی دفاع پروژه دانشگاهی آن را مشاهده کنید.
            </p>
          </div>

          {/* Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="فیلتر حوزه فریم‌ورک"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 self-start lg:self-auto"
          >
            {(Object.keys(CATEGORY_LABELS) as Array<ResourceCategory | 'all'>).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              )
            )}
          </div>
        </div>

        {/* Master-Detail Two Column Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Selector Sidebar */}
          <div className="lg:col-span-4 space-y-2">
            {filteredFrameworks.map((fw) => {
              const isSelected = fw.id === activeFramework.id;
              return (
                <button
                  key={fw.id}
                  type="button"
                  onClick={() => setActiveId(fw.id)}
                  className={`w-full text-right p-4 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span dir="ltr" className="font-mono text-sm font-semibold">
                      {fw.name}
                    </span>
                    <span
                      className={`text-xs ${
                        isSelected ? 'text-sky-300' : 'text-slate-500'
                      }`}
                    >
                      {fw.learningCurve}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-sm font-medium ${
                      isSelected ? 'text-slate-100' : 'text-slate-700'
                    }`}
                  >
                    {fw.persianTitle}
                  </p>
                  <p
                    className={`mt-1.5 text-xs line-clamp-1 ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {fw.renderingModel}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Detail Stage */}
          <div className="lg:col-span-8 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-8">
            {/* Title + Unboxed Zero-Pill Metadata */}
            <div className="space-y-4 border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-sky-700">
                  {activeFramework.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>معرفی: {activeFramework.releaseYear}</span>
                <span aria-hidden="true">·</span>
                <span>توسعه‌دهنده: {activeFramework.maintainer}</span>
                <span aria-hidden="true">·</span>
                <span>اندازه باندل: {activeFramework.bundleSize}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {activeFramework.persianTitle}
                  </h3>
                  <p className="mt-2 text-base text-slate-700 leading-relaxed">
                    {activeFramework.tagline}
                  </p>
                </div>
              </div>
            </div>

            {/* Architecture Explanation + Visual Context */}
            <div className="grid md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 space-y-3">
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-sky-600" />
                  <span>معماری داخلی و مکانیزم اجرا</span>
                </h4>
                <p className="text-sm sm:text-base text-slate-700 leading-7">
                  {activeFramework.architectureSummary}
                </p>
              </div>
              <div className="md:col-span-4 rounded-xl overflow-hidden border border-slate-200 bg-white">
                <Image
                  src={typescriptBlocksImg}
                  alt="ساختار ماژولار و امنیت نوع در فریم‌ورک‌های مدرن"
                  className="w-full h-36 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Strengths & Academic Use Cases */}
            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-slate-900">
                  مزایای مهندسی کلیدی
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                  {activeFramework.coreStrengths.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-sky-600 font-bold mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h4 className="text-sm font-bold text-slate-900">
                  کاربرد در پروژه‌های دانشگاهی و صنعتی
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                  {activeFramework.academicUseCases.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-sky-600 font-bold mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Interactive Detail Sub-Tabs */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl w-fit">
                <button
                  type="button"
                  onClick={() => setActiveTab('concepts')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'concepts'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  مفاهیم کلیدی معماری
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('code')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'code'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  نمونه کد استاندارد
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('exam')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'exam'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  نکات امتحان و دفاع پروژه
                </button>
              </div>

              {activeTab === 'concepts' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {activeFramework.keyConcepts.map((kc) => (
                    <div
                      key={kc.term}
                      className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5"
                    >
                      <h5
                        dir="ltr"
                        className="font-mono text-sm font-semibold text-sky-700 text-left"
                      >
                        {kc.term}
                      </h5>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {kc.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'code' && (
                <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-4">
                    <span className="text-xs sm:text-sm font-medium text-slate-200">
                      {activeFramework.codeTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copyCode(activeFramework.id, activeFramework.codeSnippet)
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
                    >
                      {copiedId === activeFramework.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>کپی شد</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>کپی کد</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre
                    dir="ltr"
                    className="p-5 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto leading-relaxed"
                  >
                    <code>{activeFramework.codeSnippet}</code>
                  </pre>
                </div>
              )}

              {activeTab === 'exam' && (
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <h5 className="text-sm font-bold text-slate-900">
                    سوالات و نکات کلیدی هنگام ارائه در کلاس و دفاع پروژه
                  </h5>
                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    {activeFramework.examTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded bg-sky-100 text-sky-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                          {idx + 1}
                        </span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
