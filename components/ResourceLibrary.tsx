'use client';

import { useMemo, useState } from 'react';
import { BookOpen, Check, ChevronDown, ChevronUp, Copy, Search } from 'lucide-react';
import {
  CATEGORY_LABELS,
  RESOURCES_DATA,
  type EducationalResource,
  type ResourceCategory,
} from '@/lib/curriculum-data';
import ExportButtonGroup from '@/components/ExportButtonGroup';

export default function ResourceLibrary() {
  const [category, setCategory] = useState<ResourceCategory | 'all'>('all');
  const [level, setLevel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>('res-js-core');
  const [copiedCodeKey, setCopiedCodeKey] = useState<string | null>(null);

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESOURCES_DATA.filter((res) => {
      if (category !== 'all' && res.category !== category) return false;
      if (level !== 'all' && res.level !== level) return false;
      if (!q) return true;
      return (
        res.title.toLowerCase().includes(q) ||
        res.summary.toLowerCase().includes(q) ||
        res.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, level, searchQuery]);

  function toggleExpand(res: EducationalResource) {
    setExpandedId((curr) => (curr === res.id ? null : res.id));
  }

  async function copySnippet(key: string, code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCodeKey(key);
      setTimeout(() => setCopiedCodeKey(null), 1600);
    } catch {
      // Clipboard blocked; ignore cleanly
    }
  }

  return (
    <section
      id="resources"
      className="scroll-mt-16 py-12 sm:py-20 border-t border-slate-200 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 min-w-0">
        {/* Full Presentation Package Banner */}
        <div className="bg-[#0B1222] text-white border border-slate-800 rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-sky-400">
              بسته کامل ارائه دانشگاهی و جزوه درسی
            </p>
            <h2 className="text-xl sm:text-3xl font-extrabold leading-snug">
              دریافت یکجای پاورپوینت، پی‌دی‌اف و ورد کل ارائه
            </h2>
            <p className="text-xs sm:text-base text-slate-300 leading-relaxed">
              تمامی ۱۰ اسلاید ارائه کلاسی، جداول مقایسه فنی، نمونه کدها و نکات دفاع
              پروژه را در قالب فایل استاندارد PowerPoint، PDF یا Word دانلود کنید.
            </p>
          </div>
          <div className="shrink-0">
            <ExportButtonGroup scope="full" darkSurface />
          </div>
        </div>

        {/* Resource Directory Header & Filters */}
        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-sky-700">
                ۰۴. بانک منابع آموزشی دسته‌بندی‌شده دانشجویان
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                جزوه‌ها و درسنامه‌های تفکیک‌شده بر اساس سرفصل
              </h3>
            </div>
            <span className="text-xs sm:text-sm text-slate-600 tabular-nums">
              نمایش {filteredResources.length} منبع از {RESOURCES_DATA.length} درسنامه
            </span>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row gap-4 justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {(Object.keys(CATEGORY_LABELS) as Array<ResourceCategory | 'all'>).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 min-h-[40px] text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      category === cat
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {CATEGORY_LABELS[cat]}
                  </button>
                )
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <select
                aria-label="فیلتر سطح دشواری"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="px-3 min-h-[44px] text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <option value="all">همه سطوح</option>
                <option value="مقدماتی">مقدماتی</option>
                <option value="متوسط">متوسط</option>
                <option value="پیشرفته">پیشرفته</option>
              </select>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در عنوان یا سرفصل..."
                  className="w-full sm:w-64 pr-10 pl-3 min-h-[44px] text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Resource Cards Grid */}
        {filteredResources.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
            <p className="text-base font-semibold text-slate-800">
              منبعی با این فیلتر یافت نشد.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setLevel('all');
                setSearchQuery('');
              }}
              className="px-4 min-h-[44px] text-sm font-semibold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-xl transition-colors cursor-pointer"
            >
              پاک کردن فیلترها
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 min-w-0">
            {filteredResources.map((res) => {
              const isExpanded = expandedId === res.id;

              return (
                <article
                  key={res.id}
                  className="min-w-0 w-full bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3.5 min-w-0">
                    {/* Zero-Pill Metadata Line */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                      <span className="font-semibold text-sky-700">
                        {res.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>سطح {res.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{res.studyDuration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{res.slideCount} اسلاید</span>
                    </div>

                    <h4 className="text-base sm:text-xl font-extrabold text-slate-900 leading-snug">
                      {res.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {res.summary}
                    </p>

                    <div className="text-xs text-slate-500 leading-relaxed min-w-0">
                      <span className="font-semibold text-slate-700">
                        سرفصل‌ها:{' '}
                      </span>
                      <span dir="ltr" className="block font-mono text-[11px] text-slate-600 break-words mt-1 text-left">
                        {res.topics.join(' · ')}
                      </span>
                    </div>

                    {/* Expandable Lesson Reader */}
                    {isExpanded && (
                      <div className="pt-4 border-t border-slate-200 space-y-4 min-w-0">
                        {res.sections.map((sec, sIdx) => {
                          const codeKey = `${res.id}-${sIdx}`;
                          return (
                            <div key={sIdx} className="space-y-2 min-w-0">
                              <h5 className="text-sm font-bold text-slate-900">
                                {sec.heading}
                              </h5>
                              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                                {sec.bullets.map((b, bIdx) => (
                                  <li key={bIdx} className="flex items-start gap-2">
                                    <span className="text-sky-600 font-bold">—</span>
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                              {sec.code && (
                                <div className="mt-2 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 min-w-0 max-w-full">
                                  <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-800 text-[11px] text-slate-400">
                                    <span dir="ltr" className="font-mono">
                                      Snippet
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => copySnippet(codeKey, sec.code!)}
                                      className="inline-flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
                                    >
                                      {copiedCodeKey === codeKey ? (
                                        <>
                                          <Check className="w-3 h-3 text-emerald-400" />
                                          <span>کپی شد</span>
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="w-3 h-3" />
                                          <span>کپی</span>
                                        </>
                                      )}
                                    </button>
                                  </div>
                                  <pre
                                    dir="ltr"
                                    className="p-3.5 text-slate-100 font-mono text-xs overflow-x-auto max-w-full leading-relaxed"
                                  >
                                    <code>{sec.code}</code>
                                  </pre>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <button
                      type="button"
                      onClick={() => toggleExpand(res)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-800 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 shrink-0" />
                      <span>
                        {isExpanded
                          ? 'بستن متن درسنامه'
                          : 'مطالعه آنلاین خلاصه درسنامه'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" />
                      )}
                    </button>

                    <ExportButtonGroup
                      scope="resource"
                      resourceId={res.id}
                      compact
                    />
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
