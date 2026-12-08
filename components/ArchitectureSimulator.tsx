'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Globe,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  Server,
  SkipForward,
  Workflow,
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
      barClass: 'bg-emerald-600',
      Icon: CheckCircle2,
    };
  }
  return {
    label: 'نیازمند موازنه',
    colorClass: 'text-amber-700',
    barClass: 'bg-amber-600',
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
    const intervalMs = Math.round(1350 / speedMultiplier);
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
  const currentStepData = strategy.steps[activeStep] ?? strategy.steps[0];

  return (
    <section
      id="simulator"
      className="scroll-mt-16 py-12 sm:py-20 border-t border-slate-200 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 min-w-0">
        {/* Header & Strategy Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-sky-700">
              ۰۲. شبیه‌ساز تعاملی جریان رندرینگ وب
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              آزمایشگاه مسیر درخواست کاربر تا نمایش صفحه
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              یکی از ۴ معماری رندر مدرن را انتخاب و شبیه‌سازی را اجرا کنید تا گام‌های
              پاسخ سرور، حجم کار مرورگر و شاخص‌های سئو را مقایسه کنید.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="انتخاب استراتژی رندرینگ"
            className="grid grid-cols-2 sm:flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-xl w-full lg:w-auto"
          >
            {RENDERING_STRATEGIES.map((st) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={st.id === strategy.id}
                onClick={() => handleSelectStrategy(st.id)}
                className={`px-3.5 min-h-[40px] text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  st.id === strategy.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span dir="ltr" className="font-mono">
                  {st.shortName}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Two-Zone Educational Sandbox */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch min-w-0">
          {/* Left / Top Stage: Interactive Pipeline Canvas */}
          <div className="lg:col-span-7 min-w-0 bg-[#0B1222] text-white border border-slate-800 rounded-2xl p-4 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {strategy.persianName}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                  {strategy.summary}
                </p>
              </div>
              <div className="text-right sm:text-left shrink-0 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5">
                <span className="text-[11px] text-slate-400 block">
                  تأخیر تجمعی تا این مرحله
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-lg font-bold text-sky-400 tabular-nums"
                >
                  {totalLatency} ms
                </span>
              </div>
            </div>

            {/* Interactive Step Nodes */}
            <div className="space-y-3">
              {strategy.steps.map((step, idx) => {
                const Icon = getActorIcon(step.actor);
                const isActive = idx === activeStep;
                const isDone = idx < activeStep;
                return (
                  <button
                    key={`${strategy.id}-${idx}`}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep(idx);
                    }}
                    className={`w-full text-right p-4 rounded-xl border transition-colors cursor-pointer flex items-start gap-3.5 ${
                      isActive
                        ? 'bg-sky-950/70 border-sky-400/70 text-white'
                        : isDone
                        ? 'bg-slate-900/90 border-slate-700 text-slate-200'
                        : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:bg-slate-900/70'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-sky-400 text-slate-950'
                          : isDone
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-sky-300 tabular-nums">
                          گام {idx + 1} · {step.actor}
                        </span>
                        <span
                          dir="ltr"
                          className="font-mono text-xs text-slate-400 tabular-nums shrink-0"
                        >
                          +{step.durationMs} ms
                        </span>
                      </div>
                      <p className="text-sm font-bold text-white">{step.action}</p>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Playback & Speed Controls */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePlayPause}
                  className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] text-xs sm:text-sm font-bold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>توقف</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>شروع شبیه‌سازی</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleStepForward}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <SkipForward className="w-4 h-4" />
                  <span>گام بعد</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>بازنشانی</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 self-start sm:self-auto">
                <span className="text-xs text-slate-400 ml-1">سرعت:</span>
                {[0.75, 1, 1.5].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setSpeedMultiplier(spd)}
                    className={`px-2.5 min-h-[36px] rounded-lg text-xs font-mono tabular-nums cursor-pointer transition-colors ${
                      speedMultiplier === spd
                        ? 'bg-sky-500 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {spd}×
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right / Bottom Control & Telemetry Concept Deck */}
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-5">
            {/* Active Stage Spotlight */}
            <motion.div
              key={`${strategy.id}-${activeStep}`}
              initial={{ opacity: 0.6 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.16 }}
              className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4 min-w-0"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-sky-700 tabular-nums">
                  تحلیل گام فعلی ({activeStep + 1} از {strategy.steps.length})
                </span>
                <span className="text-xs font-medium text-slate-500">
                  میزبان: {currentStepData.actor}
                </span>
              </div>
              <p className="text-sm sm:text-base font-bold text-slate-900">
                {currentStepData.action}
              </p>

              {/* Quantitative Metrics Grid with Dual-Coded Labels */}
              <div className="grid grid-cols-1 min-[360px]:grid-cols-3 gap-2 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] text-slate-500 block">
                    پاسخ اولیه TTFB
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums block">
                    {strategy.ttfbScore}/100
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold ${ttfbStatus.colorClass}`}
                  >
                    <ttfbStatus.Icon className="w-3 h-3 shrink-0" />
                    <span>{ttfbStatus.label}</span>
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] text-slate-500 block">
                    نمایش محتوا FCP
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums block">
                    {strategy.fcpScore}/100
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold ${fcpStatus.colorClass}`}
                  >
                    <fcpStatus.Icon className="w-3 h-3 shrink-0" />
                    <span>{fcpStatus.label}</span>
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] text-slate-500 block">
                    آمادگی سئو SEO
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums block">
                    {strategy.seoScore}/100
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold ${seoStatus.colorClass}`}
                  >
                    <seoStatus.Icon className="w-3 h-3 shrink-0" />
                    <span>{seoStatus.label}</span>
                  </span>
                </div>
              </div>

              <div className="text-xs sm:text-sm text-slate-700 pt-2 space-y-1.5 border-t border-slate-100">
                <p>
                  <span className="font-semibold text-slate-900">فشار روی سرور: </span>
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
            </motion.div>

            {/* Tradeoffs */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-900">
                  مزایای مهندسی این الگو
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {strategy.tradeoffs.pros.map((p, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">+</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2 pt-3 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900">
                  محدودیت‌ها و ملاحظات
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {strategy.tradeoffs.cons.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">−</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Conceptual Pipeline Artwork */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 relative h-44">
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center text-slate-500"
              >
                <Workflow className="w-8 h-8" />
              </div>
              <Image
                src={pipelineImg}
                alt="دیاگرام چرخه رندر و هیدراتاسیون در وب مدرن"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
