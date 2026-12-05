import { NextRequest, NextResponse } from 'next/server';
import PptxGenJS from 'pptxgenjs';
import {
  FRAMEWORKS_DATA,
  PRESENTATION_SLIDES,
  RENDERING_STRATEGIES,
  RESOURCES_DATA,
} from '@/lib/curriculum-data';

export const runtime = 'nodejs';

function addSlideChrome(
  slide: PptxGenJS.Slide,
  chapterLabel: string,
  pageNumber: number,
  totalPages: number
) {
  slide.background = { color: 'F8FAFC' };

  // Top thin accent rule
  slide.addShape('rect', {
    x: 0,
    y: 0,
    w: 13.33,
    h: 0.08,
    fill: { color: '0284C7' },
    line: { color: '0284C7', width: 0 },
  });

  // Header bar text
  slide.addText(chapterLabel, {
    x: 7.2,
    y: 0.28,
    w: 5.5,
    h: 0.35,
    fontFace: 'Tahoma',
    fontSize: 11,
    bold: true,
    color: '0284C7',
    align: 'right',
    rtlMode: true,
  });

  slide.addText('معماری وب مدرن — ارائه دانشگاهی مهندسی نرم‌افزار', {
    x: 0.6,
    y: 0.28,
    w: 6.2,
    h: 0.35,
    fontFace: 'Tahoma',
    fontSize: 10,
    color: '64748B',
    align: 'left',
    rtlMode: true,
  });

  // Bottom hairline & page number
  slide.addShape('line', {
    x: 0.6,
    y: 6.95,
    w: 12.13,
    h: 0,
    line: { color: 'CBD5E1', width: 0.75 },
  });

  slide.addText(`اسلاید ${pageNumber} از ${totalPages}`, {
    x: 0.6,
    y: 7.03,
    w: 3.0,
    h: 0.3,
    fontFace: 'Tahoma',
    fontSize: 10,
    color: '475569',
    align: 'left',
    rtlMode: true,
  });

  slide.addText('JavaScript · TypeScript · React · Next.js · Vue · Angular · Svelte', {
    x: 4.5,
    y: 7.03,
    w: 8.23,
    h: 0.3,
    fontFace: 'Arial',
    fontSize: 9.5,
    color: '64748B',
    align: 'right',
  });
}

function buildFullPresentation(pptx: PptxGenJS) {
  const totalPages = PRESENTATION_SLIDES.length + 2;

  // Cover slide
  const cover = pptx.addSlide();
  cover.background = { color: '0F172A' };
  cover.addShape('rect', {
    x: 0,
    y: 0,
    w: 13.33,
    h: 0.12,
    fill: { color: '0284C7' },
    line: { color: '0284C7', width: 0 },
  });

  cover.addText('ارائه جامع دانشگاهی مهندسی کامپیوتر و وب', {
    x: 1.0,
    y: 1.4,
    w: 11.33,
    h: 0.5,
    fontFace: 'Tahoma',
    fontSize: 15,
    bold: true,
    color: '38BDF8',
    align: 'right',
    rtlMode: true,
  });

  cover.addText('معماری فریم‌ورک‌های مدرن جاوااسکریپت و تایپ‌اسکریپت', {
    x: 1.0,
    y: 2.1,
    w: 11.33,
    h: 1.3,
    fontFace: 'Tahoma',
    fontSize: 32,
    bold: true,
    color: 'FFFFFF',
    align: 'right',
    rtlMode: true,
  });

  cover.addText(
    'تحلیل تطبیقی React 19، Next.js 15، TypeScript، Vue 3، Angular، Svelte 5، Astro و Node.js به همراه الگوهای رندرینگ وب',
    {
      x: 1.0,
      y: 3.65,
      w: 11.33,
      h: 0.9,
      fontFace: 'Tahoma',
      fontSize: 16,
      color: 'CBD5E1',
      align: 'right',
      rtlMode: true,
    }
  );

  cover.addShape('rect', {
    x: 1.0,
    y: 5.1,
    w: 11.33,
    h: 1.15,
    fill: { color: '1E293B' },
    line: { color: '334155', width: 1 },
  });

  cover.addText(
    'شامل: مدل‌های رندرینگ (CSR / SSR / SSG / RSC) · نمونه کدهای عملی · جدول مقایسه مهندسی · راهنمای انتخاب پروژه',
    {
      x: 1.3,
      y: 5.35,
      w: 10.73,
      h: 0.65,
      fontFace: 'Tahoma',
      fontSize: 13,
      color: 'E2E8F0',
      align: 'right',
      rtlMode: true,
    }
  );
  cover.addNotes('اسلاید آغازین ارائه دانشگاهی — خوش‌آمدگویی و معرفی سرفصل‌های کلیدی.');

  // Content slides from curriculum
  PRESENTATION_SLIDES.forEach((s, idx) => {
    const slide = pptx.addSlide();
    addSlideChrome(slide, s.chapter, idx + 2, totalPages);

    slide.addText(s.title, {
      x: 0.7,
      y: 0.78,
      w: 11.93,
      h: 0.7,
      fontFace: 'Tahoma',
      fontSize: 23,
      bold: true,
      color: '0F172A',
      align: 'right',
      rtlMode: true,
    });

    slide.addText(s.subtitle, {
      x: 0.7,
      y: 1.48,
      w: 11.93,
      h: 0.48,
      fontFace: 'Tahoma',
      fontSize: 13,
      color: '475569',
      align: 'right',
      rtlMode: true,
    });

    const hasCode = Boolean(s.codeSample);
    const pointsWidth = hasCode ? 6.6 : 11.93;
    const pointsX = hasCode ? 6.03 : 0.7;

    // Key points container
    slide.addShape('rect', {
      x: pointsX,
      y: 2.15,
      w: pointsWidth,
      h: 3.45,
      fill: { color: 'FFFFFF' },
      line: { color: 'E2E8F0', width: 1 },
    });

    const bulletLines = s.keyPoints.map((pt) => ({
      text: `• ${pt}`,
      options: {
        fontFace: 'Tahoma',
        fontSize: hasCode ? 12.5 : 14,
        color: '1E293B',
        align: 'right' as const,
        rtlMode: true,
        breakLine: true,
        paraSpaceAfter: 10,
      },
    }));

    slide.addText(bulletLines, {
      x: pointsX + 0.25,
      y: 2.35,
      w: pointsWidth - 0.5,
      h: 3.1,
      valign: 'top',
      rtlMode: true,
    });

    if (s.codeSample) {
      slide.addShape('rect', {
        x: 0.7,
        y: 2.15,
        w: 5.05,
        h: 3.45,
        fill: { color: '0F172A' },
        line: { color: '1E293B', width: 1 },
      });

      slide.addText(s.codeSample.label, {
        x: 0.9,
        y: 2.28,
        w: 4.65,
        h: 0.35,
        fontFace: 'Tahoma',
        fontSize: 11,
        bold: true,
        color: '38BDF8',
        align: 'right',
        rtlMode: true,
      });

      slide.addText(s.codeSample.code, {
        x: 0.9,
        y: 2.72,
        w: 4.65,
        h: 2.7,
        fontFace: 'Consolas',
        fontSize: 10.5,
        color: 'E2E8F0',
        align: 'left',
        valign: 'top',
      });
    }

    // Highlight callout at bottom
    slide.addShape('rect', {
      x: 0.7,
      y: 5.78,
      w: 11.93,
      h: 0.96,
      fill: { color: 'E0F2FE' },
      line: { color: 'BAE6FD', width: 1 },
    });

    slide.addText(`${s.highlightTerm}: ${s.highlightNote}`, {
      x: 0.95,
      y: 5.9,
      w: 11.43,
      h: 0.72,
      fontFace: 'Tahoma',
      fontSize: 12,
      bold: true,
      color: '0C4A6E',
      align: 'right',
      valign: 'middle',
      rtlMode: true,
    });

    slide.addNotes(s.speakerNotes);
  });

  // Final comparative matrix slide
  const matrixSlide = pptx.addSlide();
  addSlideChrome(matrixSlide, 'جدول جمع‌بندی و مقایسه فنی', totalPages, totalPages);

  matrixSlide.addText('جدول مقایسه مهندسی فریم‌ورک‌ها و استراتژی‌های رندر', {
    x: 0.7,
    y: 0.78,
    w: 11.93,
    h: 0.6,
    fontFace: 'Tahoma',
    fontSize: 22,
    bold: true,
    color: '0F172A',
    align: 'right',
    rtlMode: true,
  });

  const rows: PptxGenJS.TableRow[] = [
    [
      { text: 'کاربرد کلیدی', options: { bold: true, fill: { color: '0F172A' }, color: 'FFFFFF', align: 'right' } },
      { text: 'منحنی یادگیری', options: { bold: true, fill: { color: '0F172A' }, color: 'FFFFFF', align: 'center' } },
      { text: 'مدل رندر / اجرا', options: { bold: true, fill: { color: '0F172A' }, color: 'FFFFFF', align: 'right' } },
      { text: 'فناوری', options: { bold: true, fill: { color: '0F172A' }, color: 'FFFFFF', align: 'right' } },
    ],
    ...FRAMEWORKS_DATA.slice(0, 7).map((fw) => [
      { text: fw.tagline, options: { fontSize: 10, color: '1E293B', align: 'right' as const } },
      { text: fw.learningCurve, options: { fontSize: 10, color: '0284C7', bold: true, align: 'center' as const } },
      { text: fw.renderingModel, options: { fontSize: 9.5, color: '334155', align: 'left' as const } },
      { text: fw.name, options: { fontSize: 11, bold: true, color: '0F172A', align: 'left' as const } },
    ]),
  ];

  matrixSlide.addTable(rows, {
    x: 0.7,
    y: 1.55,
    w: 11.93,
    colW: [5.4, 1.7, 3.1, 1.73],
    fontFace: 'Tahoma',
    border: { type: 'solid', color: 'CBD5E1', pt: 0.75 },
    fill: { color: 'FFFFFF' },
    valign: 'middle',
    rowH: 0.68,
  });

  matrixSlide.addNotes(
    `جدول جمع‌بندی فریم‌ورک‌ها و ${RENDERING_STRATEGIES.length} استراتژی اصلی رندرینگ (CSR, SSR, SSG/ISR, RSC).`
  );
}

function buildResourceDeck(pptx: PptxGenJS, resourceId: string) {
  const resource = RESOURCES_DATA.find((r) => r.id === resourceId) ?? RESOURCES_DATA[0];
  const totalPages = resource.sections.length + 1;

  const titleSlide = pptx.addSlide();
  titleSlide.background = { color: '0F172A' };
  titleSlide.addText(resource.categoryLabel, {
    x: 1.0,
    y: 1.5,
    w: 11.33,
    h: 0.45,
    fontFace: 'Tahoma',
    fontSize: 14,
    bold: true,
    color: '38BDF8',
    align: 'right',
    rtlMode: true,
  });
  titleSlide.addText(resource.title, {
    x: 1.0,
    y: 2.15,
    w: 11.33,
    h: 1.3,
    fontFace: 'Tahoma',
    fontSize: 28,
    bold: true,
    color: 'FFFFFF',
    align: 'right',
    rtlMode: true,
  });
  titleSlide.addText(resource.summary, {
    x: 1.0,
    y: 3.7,
    w: 11.33,
    h: 1.0,
    fontFace: 'Tahoma',
    fontSize: 15,
    color: 'CBD5E1',
    align: 'right',
    rtlMode: true,
  });
  titleSlide.addText(`سطح: ${resource.level} · ${resource.studyDuration} · سرفصل‌ها: ${resource.topics.join(' / ')}`, {
    x: 1.0,
    y: 5.2,
    w: 11.33,
    h: 0.5,
    fontFace: 'Tahoma',
    fontSize: 12,
    color: '94A3B8',
    align: 'right',
    rtlMode: true,
  });

  resource.sections.forEach((sec, idx) => {
    const slide = pptx.addSlide();
    addSlideChrome(slide, resource.categoryLabel, idx + 2, totalPages);

    slide.addText(sec.heading, {
      x: 0.7,
      y: 0.85,
      w: 11.93,
      h: 0.65,
      fontFace: 'Tahoma',
      fontSize: 22,
      bold: true,
      color: '0F172A',
      align: 'right',
      rtlMode: true,
    });

    const hasCode = Boolean(sec.code);
    const wBox = hasCode ? 6.6 : 11.93;
    const xBox = hasCode ? 6.03 : 0.7;

    slide.addShape('rect', {
      x: xBox,
      y: 1.75,
      w: wBox,
      h: 4.5,
      fill: { color: 'FFFFFF' },
      line: { color: 'E2E8F0', width: 1 },
    });

    slide.addText(
      sec.bullets.map((b) => ({
        text: `• ${b}`,
        options: {
          fontFace: 'Tahoma',
          fontSize: 14,
          color: '1E293B',
          align: 'right' as const,
          rtlMode: true,
          breakLine: true,
          paraSpaceAfter: 14,
        },
      })),
      {
        x: xBox + 0.3,
        y: 2.0,
        w: wBox - 0.6,
        h: 4.0,
        valign: 'top',
        rtlMode: true,
      }
    );

    if (sec.code) {
      slide.addShape('rect', {
        x: 0.7,
        y: 1.75,
        w: 5.05,
        h: 4.5,
        fill: { color: '0F172A' },
        line: { color: '1E293B', width: 1 },
      });
      slide.addText(sec.code, {
        x: 0.9,
        y: 2.0,
        w: 4.65,
        h: 4.0,
        fontFace: 'Consolas',
        fontSize: 11,
        color: 'E2E8F0',
        align: 'left',
        valign: 'top',
      });
    }
  });
}

export async function GET(req: NextRequest) {
  try {
    const scope = req.nextUrl.searchParams.get('scope') ?? 'full';
    const resourceId = req.nextUrl.searchParams.get('id') ?? '';

    const pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_16x9';
    pptx.rtlMode = true;
    pptx.author = 'Modern Web Architecture Hub';
    pptx.title =
      scope === 'resource' && resourceId
        ? `درسنامه ${resourceId}`
        : 'ارائه دانشگاهی فریم‌ورک‌های جاوااسکریپت و تایپ‌اسکریپت';

    if (scope === 'resource' && resourceId) {
      buildResourceDeck(pptx, resourceId);
    } else {
      buildFullPresentation(pptx);
    }

    const output = await pptx.write({ outputType: 'nodebuffer' });
    const buffer = Buffer.isBuffer(output)
      ? output
      : Buffer.from(output as ArrayBuffer);

    const filename =
      scope === 'resource' && resourceId
        ? `presentation-${resourceId}.pptx`
        : 'javascript-frameworks-university-presentation.pptx';

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    console.error('PPTX export error:', err);
    return NextResponse.json(
      { error: 'خطا در تولید فایل پاورپوینت' },
      { status: 500 }
    );
  }
}
