'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { Check, CheckCircle2, Copy, GraduationCap, Layers } from 'lucide-react';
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
    <section id="frameworks" className="scroll-mt-16 py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 min-w-0">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-sky-700">
              ۰۱. کالبدشکافی فنی فریم‌ورک‌ها و تایپ‌اسکریپت
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              بررسی تخصصی اکوسیستم جاوااسکریپت از هسته تا فول‌استک
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              فریم‌ورک مورد نظر را انتخاب کنید تا معماری رندرینگ، مفاهیم کلیدی، نمونه کد
              استاندارد و نکات طلایی دفاع پروژه دانشگاهی آن را مشاهده کنید.
            </p>
          </div>

          {/* Domain Filter Tabs */}
          <div
            role="tablist"
            aria-label="فیلتر حوزه فریم‌ورک"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 self-start lg:self-auto max-w-full"
          >
            {(Object.keys(CATEGORY_LABELS) as Array<ResourceCategory | 'all'>).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-2.5 sm:px-3 min-h-[38px] text-[11px] sm:text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* Mobile Quick Horizontal Selector */}
        <div className="lg:hidden w-full min-w-0">
          <div
            role="listbox"
            aria-label="انتخاب فریم‌ورک در موبایل"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2"
          >
            {filteredFrameworks.map((fw) => {
              const isSelected = fw.id === activeFramework.id;
              return (
                <button
                  key={fw.id}
                  type="button"
                  onClick={() => setActiveId(fw.id)}
                  className={`px-3.5 min-h-[44px] rounded-xl border text-right transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span dir="ltr" className="font-mono text-xs font-bold">
                    {fw.name}
                  </span>
                  <span
                    className={`text-[11px] ${
                      isSelected ? 'text-sky-300' : 'text-slate-500'
                    }`}
                  >
                    · {fw.learningCurve}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Master-Detail Grid */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start min-w-0">
          {/* Desktop Sidebar List */}
          <div className="hidden lg:flex lg:col-span-4 min-w-0 flex-col gap-2">
            {filteredFrameworks.map((fw) => {
              const isSelected = fw.id === activeFramework.id;
              return (
                <button
                  key={fw.id}
                  type="button"
                  onClick={() => setActiveId(fw.id)}
                  className={`w-full text-right p-4 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span dir="ltr" className="font-mono text-sm font-bold">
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
                    className={`text-xs mt-1.5 leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {fw.persianTitle}
                  </p>
                </button>
              );
            })}

            {/* Architectural Concept Reference Card */}
            <div className="mt-2 rounded-2xl overflow-hidden border border-slate-200 bg-slate-950">
              <div className="relative h-40 w-full bg-slate-900">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center text-slate-600"
                >
                  <Layers className="w-8 h-8" />
                </div>
                <Image
                  src={typescriptBlocksImg}
                  alt="نمودار کامپایلر تایپ‌اسکریپت و بلوک‌های نوع‌دهی ایستا"
                  fill
                  sizes="360px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-4 space-y-1">
                <p className="text-xs font-semibold text-sky-400">
                  زیرساخت تایپ ایستا در اکوسیستم
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  حذف کامل حاشیه‌نویسی‌های نوع هنگام بیلد و افزایش اطمینان تیم‌های مهندسی
                </p>
              </div>
            </div>
          </div>

          {/* Detail Stage */}
          <div className="lg:col-span-8 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFramework.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-8 space-y-6 min-w-0 overflow-hidden"
              >
                {/* Header & Unboxed Metadata */}
                <div className="space-y-3 border-b border-slate-200 pb-6 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-sky-700">
                      {activeFramework.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>معرفی: {activeFramework.releaseYear}</span>
                    <span aria-hidden="true">·</span>
                    <span>توسعه‌دهنده: {activeFramework.maintainer}</span>
                    <span aria-hidden="true">·</span>
                    <span dir="ltr" className="font-mono break-words">
                      {activeFramework.bundleSize}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 break-words">
                      <span dir="ltr" className="font-mono ml-2 text-sky-700">
                        {activeFramework.name}
                      </span>
                      — {activeFramework.persianTitle.split('—')[1] ?? activeFramework.persianTitle}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {activeFramework.architectureSummary}
                  </p>

                  <div className="text-xs sm:text-sm text-slate-600 pt-1">
                    <span className="font-semibold text-slate-900">
                      مدل رندر و اجرا:{' '}
                    </span>
                    <span dir="ltr" className="font-mono text-sky-800 break-words">
                      {activeFramework.renderingModel}
                    </span>
                  </div>
                </div>

                {/* Inner Sub-Tabs */}
                <div className="flex flex-wrap items-center gap-1.5 bg-slate-200/70 p-1 rounded-xl w-full sm:w-fit">
                  <button
                    type="button"
                    onClick={() => setActiveTab('concepts')}
                    className={`flex-1 sm:flex-initial px-4 min-h-[40px] text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'concepts'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    معماری و مفاهیم
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('code')}
                    className={`flex-1 sm:flex-initial px-4 min-h-[40px] text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'code'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    نمونه کد عملی
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('exam')}
                    className={`flex-1 sm:flex-initial px-4 min-h-[40px] text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'exam'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    نکات دفاع و امتحان
                  </button>
                </div>

                {/* Tab Body */}
                {activeTab === 'concepts' && (
                  <div className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                        <h4 className="text-sm font-bold text-slate-900">
                          نقاط قوت مهندسی
                        </h4>
                        <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                          {activeFramework.coreStrengths.map((strength, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                        <h4 className="text-sm font-bold text-slate-900">
                          کاربردهای پیشنهادی پروژه دانشگاهی
                        </h4>
                        <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                          {activeFramework.academicUseCases.map((useCase, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-sky-700 font-bold shrink-0">
                                —
                              </span>
                              <span>{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-sm font-bold text-slate-900">
                        واژگان و مکانیسم‌های کلیدی
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {activeFramework.keyConcepts.map((kc) => (
                          <div
                            key={kc.term}
                            className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5"
                          >
                            <p
                              dir="ltr"
                              className="font-mono text-xs font-bold text-sky-700 text-left"
                            >
                              {kc.term}
                            </p>
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {kc.explanation}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'code' && (
                  <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden min-w-0 max-w-full">
                    <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3">
                      <span className="text-xs sm:text-sm font-semibold text-sky-300 truncate">
                        {activeFramework.codeTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          copyCode(activeFramework.id, activeFramework.codeSnippet)
                        }
                        className="inline-flex items-center gap-1.5 px-3 min-h-[34px] text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer shrink-0"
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
                      className="p-4 sm:p-5 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto max-w-full leading-relaxed"
                    >
                      <code>{activeFramework.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                {activeTab === 'exam' && (
                  <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
                    <div className="flex items-center gap-2 text-sky-800">
                      <GraduationCap className="w-5 h-5 shrink-0" />
                      <h4 className="text-sm sm:text-base font-bold">
                        پرسش‌های متداول استاد داور و نکات کلیدی امتحان
                      </h4>
                    </div>
                    <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                      {activeFramework.examTips.map((tip, idx) => (
                        <li
                          key={idx}
                          className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3"
                        >
                          <span className="w-6 h-6 rounded-lg bg-sky-100 text-sky-800 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                            {idx + 1}
                          </span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
