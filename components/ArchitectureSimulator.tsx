'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Database,
  Globe,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  Server,
  SkipForward,
  AlertTriangle,
} from 'lucide-react';
import { RENDERING_STRATEGIES, type RenderingStrategy } from '@/lib/curriculum-data';
import pipelineImg from '@/src/assets/images/rendering_pipeline_diagram_1796469613505.jpg';

function getActorIcon(actor: RenderingStrategy['steps'][number]['actor']) {
  switch (actor) {
    case 'مرورگر':
      return Monitor;
    case 'شبکه CDN':
      return Globe;
    case 'سرور Node/Edge':
      return Server;
    case 'دیتابیس':
      return Database;
  }
}

function getScoreBadge(score: number) {
  if (score >= 85) {
    return {
      label: 'بهینه',
      colorClass: 'text-emerald-700',
      Icon: CheckCircle2,
    };
  }
  return {
    label: 'نیازمند موازنه',
    colorClass: 'text-amber-700',
    Icon: AlertTriangle,
  };
}

export default function ArchitectureSimulator() {
  const [strategyId, setStrategyId] = useState<RenderingStrategy['id']>('rsc');
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1.0);

  const strategy =
    RENDERING_STRATEGIES.find((s) => s.id === strategyId) ??
    RENDERING_STRATEGIES[0];

  useEffect(() => {
    if (!isPlaying) return;

    const intervalMs = Math.round(1400 / speedMultiplier);
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= strategy.steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, speedMultiplier, strategy.steps.length]);

  function handleSelectStrategy(id: RenderingStrategy['id']) {
    setStrategyId(id);
    setActiveStep(0);
    setIsPlaying(false);
  }

  function handlePlayPause() {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (activeStep >= strategy.steps.length - 1) {
      setActiveStep(0);
    }
    setIsPlaying(true);
  }

  function handleStepForward() {
    setIsPlaying(false);
    setActiveStep((prev) => (prev + 1) % strategy.steps.length);
  }

  function handleReset() {
    setIsPlaying(false);
    setActiveStep(0);
  }

  const totalLatency = strategy.steps
    .slice(0, activeStep + 1)
    .reduce((acc, s) => acc + s.durationMs, 0);

  const ttfbStatus = getScoreBadge(strategy.ttfbScore);
  const fcpStatus = getScoreBadge(strategy.fcpScore);
  const seoStatus = getScoreBadge(strategy.seoScore);

  return (
    <section
      id="simulator"
      className="py-16 sm:py-20 border-t border-slate-200 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Strategy Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-semibold text-sky-700">
              ۰۲. شبیه‌ساز تعاملی جریان رندرینگ وب
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              مقایسه زنده CSR، SSR، SSG/ISR و Server Components
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              یکی از چهار معماری رندرینگ را انتخاب کرده و شبیه‌ساز را اجرا کنید تا
              مسیر درخواست بین مرورگر، CDN، سرور و دیتابیس را گام‌به‌گام مشاهده نمایید.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="انتخاب استراتژی رندرینگ"
            className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-xl border border-slate-200 self-start lg:self-auto"
          >
            {RENDERING_STRATEGIES.map((st) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={st.id === strategy.id}
                onClick={() => handleSelectStrategy(st.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  st.id === strategy.id
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {st.shortName}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Zone Sandbox Layout (60-70% Interactive Stage / 30-40% Control & Concept Deck) */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Pipeline Stage */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2 border-b border-slate-200 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-slate-900">
                  {strategy.persianName}
                </h3>
                <span className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                  تأخیر تجمعی تا گام فعلی: {totalLatency} ms
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {strategy.summary}
              </p>
            </div>

            {/* Step-by-step interactive flow */}
            <div className="space-y-3">
              {strategy.steps.map((step, idx) => {
                const Icon = getActorIcon(step.actor);
                const isCurrent = idx === activeStep;
                const isCompleted = idx < activeStep;

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep(idx);
                    }}
                    className={`w-full text-right p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
                      isCurrent
                        ? 'bg-slate-900 text-white border-slate-900'
                        : isCompleted
                        ? 'bg-sky-50/60 text-slate-900 border-sky-200'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        isCurrent
                          ? 'bg-sky-500 text-white'
                          : isCompleted
                          ? 'bg-sky-100 text-sky-700'
                          : 'bg-white text-slate-500 border border-slate-200'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold opacity-80">
                          گام {idx + 1} · {step.actor}
                        </span>
                        <span className="font-mono text-xs tabular-nums opacity-80">
                          {step.durationMs === 0 ? 'Build Time' : `+${step.durationMs} ms`}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold">
                        {step.action}
                      </h4>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isCurrent ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {step.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Playback Controls + Speed Slider */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePlayPause}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>توقف</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>پخش شبیه‌سازی</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleStepForward}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                  <span>گام بعدی</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>بازنشانی</span>
                </button>
              </div>

              <label className="flex items-center gap-3 text-xs sm:text-sm text-slate-700">
                <span className="font-medium whitespace-nowrap tabular-nums">
                  سرعت شبیه‌ساز: {speedMultiplier.toFixed(1)}x
                </span>
                <input
                  type="range"
                  min={0.5}
                  max={2.0}
                  step={0.5}
                  value={speedMultiplier}
                  onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                  className="w-28 accent-sky-600 cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Right Control & Concept Deck */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Visual Schematic Card */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <Image
                src={pipelineImg}
                alt="شمای معماری خط لوله انتقال داده میان مرورگر و سرور"
                className="w-full h-48 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="p-5 space-y-4">
                <h4 className="text-sm font-bold text-slate-900">
                  شاخص‌های ارزیابی مهندسی ({strategy.shortName})
                </h4>

                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-xs text-slate-500 block">
                      پاسخ سرور (TTFB)
                    </span>
                    <span className="text-lg font-bold text-slate-900 tabular-nums block">
                      {strategy.ttfbScore}/100
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-medium ${ttfbStatus.colorClass}`}
                    >
                      <ttfbStatus.Icon className="w-3 h-3" />
                      <span>{ttfbStatus.label}</span>
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-xs text-slate-500 block">
                      نمایش اولیه (FCP)
                    </span>
                    <span className="text-lg font-bold text-slate-900 tabular-nums block">
                      {strategy.fcpScore}/100
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-medium ${fcpStatus.colorClass}`}
                    >
                      <fcpStatus.Icon className="w-3 h-3" />
                      <span>{fcpStatus.label}</span>
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-xs text-slate-500 block">
                      آمادگی سئو (SEO)
                    </span>
                    <span className="text-lg font-bold text-slate-900 tabular-nums block">
                      {strategy.seoScore}/100
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-medium ${seoStatus.colorClass}`}
                    >
                      <seoStatus.Icon className="w-3 h-3" />
                      <span>{seoStatus.label}</span>
                    </span>
                  </div>
                </div>

                <div className="text-xs sm:text-sm text-slate-700 pt-1 space-y-1">
                  <p>
                    <span className="font-semibold text-slate-900">
                      فشار روی سرور:{' '}
                    </span>
                    {strategy.serverLoad}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">
                      فریم‌ورک‌های شاخص:{' '}
                    </span>
                    <span dir="ltr" className="inline-block font-mono text-xs text-sky-700">
                      {strategy.idealFrameworks}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Tradeoffs */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 flex-1">
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-900">
                  مزایای کلیدی این الگو
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
                  {strategy.tradeoffs.pros.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">+</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-4 space-y-2">
                <h4 className="text-sm font-bold text-slate-900">
                  محدودیت‌ها و هزینه‌ها
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
                  {strategy.tradeoffs.cons.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">−</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
