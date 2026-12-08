'use client';

import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Download,
  FileText,
  Loader2,
  Presentation,
} from 'lucide-react';
import { downloadPdfGuide } from '@/lib/pdf-exporter';
import { downloadPptxPresentation } from '@/lib/pptx-exporter';
import { downloadDocxGuide } from '@/lib/docx-exporter';

interface ExportButtonGroupProps {
  scope: 'full' | 'resource';
  resourceId?: string;
  compact?: boolean;
  darkSurface?: boolean;
}

type ExportFormat = 'pptx' | 'pdf' | 'docx';

export default function ExportButtonGroup({
  scope,
  resourceId,
  compact = false,
  darkSurface = false,
}: ExportButtonGroupProps) {
  const [busyFormat, setBusyFormat] = useState<ExportFormat | null>(null);
  const [doneFormat, setDoneFormat] = useState<ExportFormat | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function triggerDownload(format: ExportFormat) {
    if (busyFormat) return;
    setBusyFormat(format);
    setErrorMsg(null);
    setDoneFormat(null);

    try {
      if (format === 'pptx') {
        await downloadPptxPresentation(scope, resourceId);
      } else if (format === 'pdf') {
        await downloadPdfGuide(scope, resourceId);
      } else {
        await downloadDocxGuide(scope, resourceId);
      }

      setDoneFormat(format);
      setTimeout(() => {
        setDoneFormat((curr) => (curr === format ? null : curr));
      }, 2400);
    } catch (err) {
      console.error(err);
      setErrorMsg('امکان آماده‌سازی فایل وجود نداشت. دوباره تلاش کنید.');
    } finally {
      setBusyFormat(null);
    }
  }

  const baseBtn = compact
    ? 'inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500'
    : 'inline-flex items-center justify-center gap-2 px-4 min-h-[44px] text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500';

  const primaryClass = darkSurface
    ? 'bg-sky-500 text-slate-950 hover:bg-sky-400'
    : 'bg-sky-600 text-white hover:bg-sky-700';

  const secondaryClass = darkSurface
    ? 'bg-slate-800/90 text-slate-100 border border-slate-700 hover:bg-slate-700'
    : 'bg-white text-slate-800 border border-slate-200 hover:bg-slate-100';

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => triggerDownload('pptx')}
          disabled={busyFormat !== null}
          className={`${baseBtn} ${primaryClass} disabled:opacity-60`}
        >
          {busyFormat === 'pptx' ? (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          ) : doneFormat === 'pptx' ? (
            <Check className="w-4 h-4 shrink-0" />
          ) : (
            <Presentation className="w-4 h-4 shrink-0" />
          )}
          <span>{compact ? 'پاورپوینت' : 'دانلود پاورپوینت (PPTX)'}</span>
        </button>

        <button
          type="button"
          onClick={() => triggerDownload('pdf')}
          disabled={busyFormat !== null}
          className={`${baseBtn} ${secondaryClass} disabled:opacity-60`}
        >
          {busyFormat === 'pdf' ? (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          ) : doneFormat === 'pdf' ? (
            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
          ) : (
            <Download className="w-4 h-4 shrink-0" />
          )}
          <span>{compact ? 'پی‌دی‌اف' : 'دانلود پی‌دی‌اف (PDF)'}</span>
        </button>

        <button
          type="button"
          onClick={() => triggerDownload('docx')}
          disabled={busyFormat !== null}
          className={`${baseBtn} ${secondaryClass} disabled:opacity-60`}
        >
          {busyFormat === 'docx' ? (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          ) : doneFormat === 'docx' ? (
            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
          ) : (
            <FileText className="w-4 h-4 shrink-0" />
          )}
          <span>{compact ? 'ورد' : 'دانلود ورد (DOCX)'}</span>
        </button>
      </div>

      {errorMsg && (
        <p className="text-xs text-red-500 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMsg}</span>
        </p>
      )}
    </div>
  );
}
