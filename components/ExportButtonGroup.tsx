'use client';

import { useState } from 'react';
import { Check, Download, FileSpreadsheet, FileText, Loader2, Presentation } from 'lucide-react';
import { downloadPdfGuide } from '@/lib/pdf-exporter';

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
      if (format === 'pdf') {
        await downloadPdfGuide(scope, resourceId);
      } else {
        const query = new URLSearchParams({ scope });
        if (resourceId) query.set('id', resourceId);

        const res = await fetch(`/api/export/${format}?${query.toString()}`);
        if (!res.ok) {
          throw new Error('خطا در دریافت فایل از سرور');
        }
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        const baseName =
          scope === 'resource' && resourceId
            ? resourceId
            : 'javascript-frameworks-university';
        anchor.download = `${baseName}.${format}`;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);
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
    ? 'inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500'
    : 'inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500';

  const primaryClass = darkSurface
    ? 'bg-sky-500 text-white hover:bg-sky-400'
    : 'bg-sky-600 text-white hover:bg-sky-700';

  const secondaryClass = darkSurface
    ? 'bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-700'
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
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : doneFormat === 'pptx' ? (
            <Check className="w-4 h-4" />
          ) : (
            <Presentation className="w-4 h-4" />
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
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : doneFormat === 'pdf' ? (
            <Check className="w-4 h-4 text-emerald-600" />
          ) : (
            <Download className="w-4 h-4" />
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
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : doneFormat === 'docx' ? (
            <Check className="w-4 h-4 text-emerald-600" />
          ) : (
            <FileText className="w-4 h-4" />
          )}
          <span>{compact ? 'ورد' : 'دانلود ورد (DOCX)'}</span>
        </button>
      </div>

      {errorMsg && (
        <p className="text-xs text-red-600 flex items-center gap-1">
          <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMsg}</span>
        </p>
      )}
    </div>
  );
}
