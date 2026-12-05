import { jsPDF } from 'jspdf';
import {
  FRAMEWORKS_DATA,
  PRESENTATION_SLIDES,
  RESOURCES_DATA,
} from '@/lib/curriculum-data';

const PAGE_W = 1240;
const PAGE_H = 1754;
const MARGIN_X = 88;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_Y = 96;
const BOTTOM_LIMIT = PAGE_H - 96;

interface PageCursor {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  y: number;
  pages: HTMLCanvasElement[];
  titleHeader: string;
}

function createCanvasPage(titleHeader: string, pageNum: number): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement('canvas');
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext('2d')!;

  // Clean off-white paper canvas
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  // Top azure bar
  ctx.fillStyle = '#0284C7';
  ctx.fillRect(0, 0, PAGE_W, 8);

  // Running header
  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.font = '600 18px Vazirmatn, sans-serif';
  ctx.fillStyle = '#64748B';
  ctx.fillText(titleHeader, PAGE_W - MARGIN_X, 56);

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.font = '500 17px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText(`Page ${pageNum}`, MARGIN_X, 56);

  // Header hairline
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(MARGIN_X, 72);
  ctx.lineTo(PAGE_W - MARGIN_X, 72);
  ctx.stroke();

  // Footer hairline
  ctx.beginPath();
  ctx.moveTo(MARGIN_X, PAGE_H - 68);
  ctx.lineTo(PAGE_W - MARGIN_X, PAGE_H - 68);
  ctx.stroke();

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  ctx.font = '400 17px Vazirmatn, sans-serif';
  ctx.fillStyle = '#64748B';
  ctx.fillText(
    'معماری وب مدرن — مرجع دانشگاهی فریم‌ورک‌های جاوااسکریپت و تایپ‌اسکریپت',
    PAGE_W - MARGIN_X,
    PAGE_H - 38
  );

  return { canvas, ctx };
}

function ensureSpace(cursor: PageCursor, neededHeight: number) {
  if (cursor.y + neededHeight <= BOTTOM_LIMIT) return;
  const nextPage = createCanvasPage(cursor.titleHeader, cursor.pages.length + 1);
  cursor.pages.push(nextPage.canvas);
  cursor.canvas = nextPage.canvas;
  cursor.ctx = nextPage.ctx;
  cursor.y = TOP_Y + 18;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRtlParagraph(
  cursor: PageCursor,
  text: string,
  opts: {
    font: string;
    color: string;
    lineHeight: number;
    gapAfter?: number;
    indent?: number;
  }
) {
  cursor.ctx.font = opts.font;
  const maxW = CONTENT_W - (opts.indent ?? 0);
  const lines = wrapTextLines(cursor.ctx, text, maxW);

  for (const line of lines) {
    ensureSpace(cursor, opts.lineHeight + 8);
    cursor.ctx.direction = 'rtl';
    cursor.ctx.textAlign = 'right';
    cursor.ctx.font = opts.font;
    cursor.ctx.fillStyle = opts.color;
    cursor.ctx.fillText(line, PAGE_W - MARGIN_X - (opts.indent ?? 0), cursor.y);
    cursor.y += opts.lineHeight;
  }

  cursor.y += opts.gapAfter ?? 12;
}

function drawCodeBlock(cursor: PageCursor, label: string, code: string) {
  const codeLines = code.split('\n');
  const boxPadding = 24;
  const lineH = 26;
  const boxH = boxPadding * 2 + codeLines.length * lineH + 34;

  ensureSpace(cursor, boxH + 16);

  const boxY = cursor.y;
  cursor.ctx.fillStyle = '#0F172A';
  cursor.ctx.fillRect(MARGIN_X, boxY, CONTENT_W, boxH);

  cursor.ctx.direction = 'rtl';
  cursor.ctx.textAlign = 'right';
  cursor.ctx.font = '600 18px Vazirmatn, sans-serif';
  cursor.ctx.fillStyle = '#38BDF8';
  cursor.ctx.fillText(label, PAGE_W - MARGIN_X - 24, boxY + 32);

  cursor.ctx.direction = 'ltr';
  cursor.ctx.textAlign = 'left';
  cursor.ctx.font = '400 19px "IBM Plex Mono", monospace';
  cursor.ctx.fillStyle = '#E2E8F0';

  codeLines.forEach((line, i) => {
    cursor.ctx.fillText(line, MARGIN_X + 24, boxY + 68 + i * lineH);
  });

  cursor.y = boxY + boxH + 20;
}

export async function downloadPdfGuide(scope: 'full' | 'resource', resourceId?: string) {
  await document.fonts.ready;

  const resource = resourceId
    ? RESOURCES_DATA.find((r) => r.id === resourceId)
    : undefined;

  const titleHeader =
    scope === 'resource' && resource
      ? resource.categoryLabel
      : 'جزوه و خلاصه اسلایدهای ارائه دانشگاهی جاوااسکریپت';

  const first = createCanvasPage(titleHeader, 1);
  const cursor: PageCursor = {
    canvas: first.canvas,
    ctx: first.ctx,
    y: TOP_Y + 30,
    pages: [first.canvas],
    titleHeader,
  };

  if (scope === 'resource' && resource) {
    drawRtlParagraph(cursor, resource.title, {
      font: '800 34px Vazirmatn, sans-serif',
      color: '#0F172A',
      lineHeight: 50,
      gapAfter: 12,
    });
    drawRtlParagraph(
      cursor,
      `${resource.categoryLabel}  ·  سطح: ${resource.level}  ·  ${resource.studyDuration}`,
      {
        font: '600 20px Vazirmatn, sans-serif',
        color: '#0284C7',
        lineHeight: 34,
        gapAfter: 18,
      }
    );
    drawRtlParagraph(cursor, resource.summary, {
      font: '400 23px Vazirmatn, sans-serif',
      color: '#334155',
      lineHeight: 38,
      gapAfter: 26,
    });

    resource.sections.forEach((sec) => {
      drawRtlParagraph(cursor, sec.heading, {
        font: '700 26px Vazirmatn, sans-serif',
        color: '#0F172A',
        lineHeight: 40,
        gapAfter: 10,
      });
      sec.bullets.forEach((b) => {
        drawRtlParagraph(cursor, `• ${b}`, {
          font: '400 22px Vazirmatn, sans-serif',
          color: '#1E293B',
          lineHeight: 36,
          gapAfter: 10,
          indent: 14,
        });
      });
      if (sec.code) {
        drawCodeBlock(cursor, 'نمونه کد استاندارد', sec.code);
      }
      cursor.y += 10;
    });
  } else {
    drawRtlParagraph(cursor, 'معماری وب مدرن و فریم‌ورک‌های جاوااسکریپت', {
      font: '800 38px Vazirmatn, sans-serif',
      color: '#0F172A',
      lineHeight: 54,
      gapAfter: 12,
    });
    drawRtlParagraph(
      cursor,
      'مستندات کامل ارائه دانشگاهی شامل تحلیل TypeScript، React 19، Next.js 15، Vue 3، Angular، Svelte 5، Astro و Node.js',
      {
        font: '400 23px Vazirmatn, sans-serif',
        color: '#475569',
        lineHeight: 38,
        gapAfter: 28,
      }
    );

    drawRtlParagraph(cursor, 'بخش اول — رئوس مطالب ۱۰ اسلاید ارائه کلاسی', {
      font: '700 28px Vazirmatn, sans-serif',
      color: '#0284C7',
      lineHeight: 42,
      gapAfter: 16,
    });

    PRESENTATION_SLIDES.forEach((s) => {
      drawRtlParagraph(cursor, `${s.chapter}: ${s.title}`, {
        font: '700 24px Vazirmatn, sans-serif',
        color: '#0F172A',
        lineHeight: 38,
        gapAfter: 6,
      });
      s.keyPoints.forEach((pt) => {
        drawRtlParagraph(cursor, `• ${pt}`, {
          font: '400 21px Vazirmatn, sans-serif',
          color: '#1E293B',
          lineHeight: 34,
          gapAfter: 6,
          indent: 14,
        });
      });
      if (s.codeSample) {
        drawCodeBlock(cursor, s.codeSample.label, s.codeSample.code);
      }
      drawRtlParagraph(cursor, `${s.highlightTerm}: ${s.highlightNote}`, {
        font: '600 20px Vazirmatn, sans-serif',
        color: '#0369A1',
        lineHeight: 33,
        gapAfter: 22,
      });
    });

    drawRtlParagraph(cursor, 'بخش دوم — خلاصه فنی فریم‌ورک‌ها و نکات دفاع پروژه', {
      font: '700 28px Vazirmatn, sans-serif',
      color: '#0284C7',
      lineHeight: 42,
      gapAfter: 16,
    });

    FRAMEWORKS_DATA.forEach((fw) => {
      drawRtlParagraph(cursor, `${fw.name} — ${fw.persianTitle}`, {
        font: '700 24px Vazirmatn, sans-serif',
        color: '#0F172A',
        lineHeight: 38,
        gapAfter: 6,
      });
      drawRtlParagraph(
        cursor,
        `مدل رندر: ${fw.renderingModel}  ·  منحنی یادگیری: ${fw.learningCurve}`,
        {
          font: '600 19px Vazirmatn, sans-serif',
          color: '#64748B',
          lineHeight: 32,
          gapAfter: 8,
        }
      );
      drawRtlParagraph(cursor, fw.architectureSummary, {
        font: '400 21px Vazirmatn, sans-serif',
        color: '#1E293B',
        lineHeight: 35,
        gapAfter: 10,
      });
      drawCodeBlock(cursor, fw.codeTitle, fw.codeSnippet);
      fw.examTips.forEach((tip) => {
        drawRtlParagraph(cursor, `نکته دفاع: ${tip}`, {
          font: '600 20px Vazirmatn, sans-serif',
          color: '#0369A1',
          lineHeight: 34,
          gapAfter: 8,
          indent: 10,
        });
      });
      cursor.y += 12;
    });
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true,
  });

  const pdfW = pdf.internal.pageSize.getWidth();
  const pdfH = pdf.internal.pageSize.getHeight();

  cursor.pages.forEach((pageCanvas, idx) => {
    if (idx > 0) pdf.addPage();
    const imgData = pageCanvas.toDataURL('image/jpeg', 0.92);
    pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH, undefined, 'FAST');
  });

  const filename =
    scope === 'resource' && resource
      ? `${resource.id}.pdf`
      : 'javascript-frameworks-university-booklet.pdf';

  pdf.save(filename);
}
