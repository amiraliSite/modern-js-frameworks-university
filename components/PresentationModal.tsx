'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquareText,
  Presentation,
  X,
} from 'lucide-react';
import { PRESENTATION_SLIDES } from '@/lib/curriculum-data';
import ExportButtonGroup from '@/components/ExportButtonGroup';

interface PresentationModalProps {
  open: boolean;
  onClose: () => void;
  initialSlide?: number;
}

export default function PresentationModal({
  open,
  onClose,
  initialSlide = 0,
}: PresentationModalProps) {
  const [currentIdx, setCurrentIdx] = useState(initialSlide);
  const [showNotes, setShowNotes] = useState(true);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' || e.key === ' ') {
        e.preventDefault();
        setCurrentIdx((prev) =>
          Math.min(prev + 1, PRESENTATION_SLIDES.length - 1)
        );
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIdx((prev) => Math.max(prev - 1, 0));
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const slide = PRESENTATION_SLIDES[currentIdx];
  const progressPct = Math.round(
    ((currentIdx + 1) / PRESENTATION_SLIDES.length) * 100
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="حالت ارائه کلاسی"
      className="fixed inset-0 z-[60] bg-slate-950 text-slate-100 flex flex-col"
    >
      {/* Top Toolbar */}
      <div className="border-b border-slate-800 px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <Presentation className="w-5 h-5 text-sky-400 shrink-0" />
          <span className="text-xs sm:text-base font-semibold truncate">
            ارائه دانشگاهی: اکوسیستم فریم‌ورک‌های جاوااسکریپت
          </span>
        </div>

        <div className="hidden lg:block">
          <ExportButtonGroup scope="full" compact darkSurface />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
              showNotes
                ? 'bg-slate-800 border-sky-500/60 text-sky-300'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <MessageSquareText className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">یادداشت ارائه‌دهنده</span>
            <span className="sm:hidden">یادداشت</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="خروج از حالت ارائه"
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 shrink-0" />
            <span>خروج</span>
          </button>
        </div>
      </div>

      {/* Progress hairline */}
      <div className="h-1 bg-slate-900 w-full shrink-0">
        <div
          className="h-full bg-sky-500 transition-transform duration-200 origin-right"
          style={{ transform: `scaleX(${progressPct / 100})` }}
        />
      </div>

      {/* Main Slide Stage */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-5 sm:py-6 flex items-start sm:items-center justify-center">
        <div className="w-full max-w-6xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.18 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-10 space-y-6 sm:space-y-8"
            >
              <div className="space-y-2.5 border-b border-slate-800 pb-5">
                <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-sky-400 font-medium">
                  <span>{slide.chapter}</span>
                  <span className="tabular-nums text-slate-400">
                    اسلاید {slide.index} از {PRESENTATION_SLIDES.length}
                  </span>
                </div>
                <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-snug">
                  {slide.title}
                </h2>
                <p className="text-xs sm:text-lg text-slate-300 leading-relaxed">
                  {slide.subtitle}
                </p>
              </div>

              <div
                className={`grid gap-6 sm:gap-8 min-w-0 ${
                  slide.codeSample ? 'lg:grid-cols-12' : 'grid-cols-1'
                }`}
              >
                <div className={slide.codeSample ? 'lg:col-span-7 min-w-0 space-y-3.5' : 'min-w-0 space-y-3.5'}>
                  {slide.keyPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 text-slate-100 text-sm sm:text-lg leading-relaxed"
                    >
                      <span className="mt-1 w-6 h-6 rounded-md bg-sky-500/15 text-sky-400 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <p>{point}</p>
                    </div>
                  ))}
                </div>

                {slide.codeSample && (
                  <div className="lg:col-span-5 min-w-0 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
                    <div className="px-4 py-2.5 border-b border-slate-800 text-xs font-medium text-sky-300 flex items-center justify-between">
                      <span>{slide.codeSample.label}</span>
                      <span className="font-mono text-slate-400">Code</span>
                    </div>
                    <pre
                      dir="ltr"
                      className="p-4 text-xs sm:text-sm font-mono text-slate-200 overflow-x-auto max-w-full leading-relaxed flex-1"
                    >
                      <code>{slide.codeSample.code}</code>
                    </pre>
                  </div>
                )}
              </div>

              <div className="bg-sky-950/50 border border-sky-800/60 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <span className="text-xs sm:text-sm font-bold text-sky-300 whitespace-nowrap shrink-0">
                  {slide.highlightTerm}:
                </span>
                <p className="text-xs sm:text-base text-slate-100 leading-relaxed">
                  {slide.highlightNote}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Controls & Speaker Notes */}
      <div className="border-t border-slate-800 bg-slate-900/95 px-4 sm:px-8 py-3 shrink-0">
        <div className="max-w-6xl mx-auto flex flex-col gap-3">
          {showNotes && (
            <div className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <span className="font-semibold text-sky-400 ml-2">
                نکته ارائه برای دانشجو:
              </span>
              {slide.speakerNotes}
            </div>
          )}

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setCurrentIdx((p) => Math.max(p - 1, 0))}
              disabled={currentIdx === 0}
              className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs sm:text-sm font-semibold rounded-xl bg-slate-800 hover:bg-slate-700 text-white disabled:opacity-40 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
              <span>اسلاید قبلی</span>
            </button>

            <div className="sm:hidden text-xs font-semibold text-slate-300 tabular-nums">
              {currentIdx + 1} / {PRESENTATION_SLIDES.length}
            </div>

            <div className="hidden sm:flex items-center gap-1.5 overflow-x-auto max-w-md py-1">
              {PRESENTATION_SLIDES.map((s, idx) => (
                <button
                  key={s.index}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  aria-label={`رفتن به اسلاید ${s.index}`}
                  className={`w-7 h-7 rounded-md text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                    idx === currentIdx
                      ? 'bg-sky-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {s.index}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setCurrentIdx((p) =>
                  Math.min(p + 1, PRESENTATION_SLIDES.length - 1)
                )
              }
              disabled={currentIdx === PRESENTATION_SLIDES.length - 1}
              className="inline-flex items-center gap-1.5 px-4 min-h-[44px] text-xs sm:text-sm font-bold rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 disabled:opacity-40 transition-colors cursor-pointer"
            >
              <span>اسلاید بعدی</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
