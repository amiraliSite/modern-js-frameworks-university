import { NextRequest, NextResponse } from 'next/server';
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import {
  FRAMEWORKS_DATA,
  PRESENTATION_SLIDES,
  RENDERING_STRATEGIES,
  RESOURCES_DATA,
} from '@/lib/curriculum-data';

export const runtime = 'nodejs';

function rtlParagraph(
  text: string,
  options?: {
    bold?: boolean;
    size?: number;
    color?: string;
    heading?: (typeof HeadingLevel)[keyof typeof HeadingLevel];
    spacingAfter?: number;
    spacingBefore?: number;
  }
): Paragraph {
  return new Paragraph({
    bidirectional: true,
    alignment: AlignmentType.RIGHT,
    heading: options?.heading,
    spacing: {
      before: options?.spacingBefore ?? 80,
      after: options?.spacingAfter ?? 140,
    },
    children: [
      new TextRun({
        text,
        rightToLeft: true,
        bold: options?.bold ?? false,
        size: options?.size ?? 24, // half-points (24 = 12pt)
        color: options?.color ?? '1E293B',
        font: 'Tahoma',
      }),
    ],
  });
}

function codeParagraph(code: string): Paragraph {
  return new Paragraph({
    bidirectional: false,
    alignment: AlignmentType.LEFT,
    spacing: { before: 100, after: 180 },
    shading: { fill: '0F172A' },
    border: {
      top: { style: BorderStyle.SINGLE, size: 6, color: '1E293B' },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: '1E293B' },
      left: { style: BorderStyle.SINGLE, size: 6, color: '1E293B' },
      right: { style: BorderStyle.SINGLE, size: 6, color: '1E293B' },
    },
    children: code.split('\n').flatMap((line, i, arr) => [
      new TextRun({
        text: line,
        font: 'Consolas',
        size: 19,
        color: 'E2E8F0',
      }),
      ...(i < arr.length - 1 ? [new TextRun({ break: 1 })] : []),
    ]),
  });
}

function buildFullDocument(): Document {
  const children: Array<Paragraph | Table> = [
    rtlParagraph('جزوه و مستندات جامع دانشگاهی: اکوسیستم مدرن جاوااسکریپت', {
      bold: true,
      size: 36,
      color: '0F172A',
      heading: HeadingLevel.TITLE,
      spacingAfter: 160,
    }),
    rtlParagraph(
      'تحلیل مهندسی TypeScript، React 19، Next.js 15، Vue 3، Angular، Svelte 5، Astro و Node.js همراه با الگوهای رندرینگ وب و نکات دفاع پروژه',
      { size: 24, color: '475569', spacingAfter: 320 }
    ),
    rtlParagraph('بخش اول: ساختار اسلایدها و رئوس مطالب ارائه کلاسی', {
      bold: true,
      size: 30,
      color: '0284C7',
      heading: HeadingLevel.HEADING_1,
      spacingBefore: 240,
      spacingAfter: 180,
    }),
  ];

  PRESENTATION_SLIDES.forEach((slide) => {
    children.push(
      rtlParagraph(`${slide.chapter} — ${slide.title}`, {
        bold: true,
        size: 26,
        color: '0F172A',
        heading: HeadingLevel.HEADING_2,
        spacingBefore: 200,
      }),
      rtlParagraph(slide.subtitle, { size: 22, color: '475569' })
    );
    slide.keyPoints.forEach((pt) => {
      children.push(rtlParagraph(`• ${pt}`, { size: 22, spacingAfter: 80 }));
    });
    if (slide.codeSample) {
      children.push(
        rtlParagraph(`نمونه کد: ${slide.codeSample.label}`, {
          bold: true,
          size: 21,
          color: '0284C7',
          spacingAfter: 60,
        }),
        codeParagraph(slide.codeSample.code)
      );
    }
    children.push(
      rtlParagraph(`${slide.highlightTerm}: ${slide.highlightNote}`, {
        bold: true,
        size: 22,
        color: '0369A1',
        spacingAfter: 180,
      })
    );
  });

  children.push(
    rtlParagraph('بخش دوم: کالبدشکافی فنی فریم‌ورک‌ها و ابزارها', {
      bold: true,
      size: 30,
      color: '0284C7',
      heading: HeadingLevel.HEADING_1,
      spacingBefore: 320,
    })
  );

  FRAMEWORKS_DATA.forEach((fw) => {
    children.push(
      rtlParagraph(`${fw.name} — ${fw.persianTitle}`, {
        bold: true,
        size: 26,
        color: '0F172A',
        heading: HeadingLevel.HEADING_2,
        spacingBefore: 220,
      }),
      rtlParagraph(
        `دسته: ${fw.categoryLabel} | مدل رندر: ${fw.renderingModel} | منحنی یادگیری: ${fw.learningCurve}`,
        { size: 20, color: '64748B' }
      ),
      rtlParagraph(fw.architectureSummary, { size: 22 }),
      rtlParagraph('نقاط قوت مهندسی:', { bold: true, size: 22, color: '0F172A', spacingAfter: 60 })
    );
    fw.coreStrengths.forEach((s) =>
      children.push(rtlParagraph(`• ${s}`, { size: 21, spacingAfter: 60 }))
    );
    children.push(
      rtlParagraph(`نمونه کد (${fw.codeTitle}):`, {
        bold: true,
        size: 21,
        color: '0284C7',
        spacingAfter: 60,
      }),
      codeParagraph(fw.codeSnippet),
      rtlParagraph('نکات کلیدی امتحان و دفاع پروژه:', {
        bold: true,
        size: 22,
        color: '0369A1',
        spacingAfter: 60,
      })
    );
    fw.examTips.forEach((tip) =>
      children.push(rtlParagraph(`• ${tip}`, { size: 21, color: '334155', spacingAfter: 60 }))
    );
  });

  children.push(
    rtlParagraph('بخش سوم: جدول مقایسه استراتژی‌های رندرینگ (CSR / SSR / SSG / RSC)', {
      bold: true,
      size: 30,
      color: '0284C7',
      heading: HeadingLevel.HEADING_1,
      spacingBefore: 300,
    })
  );

  const strategyTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: ['فریم‌ورک‌های شاخص', 'بار سرور', 'خلاصه عملکرد', 'استراتژی'].map(
          (headerText) =>
            new TableCell({
              shading: { fill: '0F172A' },
              children: [
                rtlParagraph(headerText, {
                  bold: true,
                  size: 21,
                  color: 'FFFFFF',
                  spacingAfter: 60,
                }),
              ],
            })
        ),
      }),
      ...RENDERING_STRATEGIES.map(
        (st) =>
          new TableRow({
            children: [
              new TableCell({
                children: [rtlParagraph(st.idealFrameworks, { size: 19, spacingAfter: 60 })],
              }),
              new TableCell({
                children: [rtlParagraph(st.serverLoad, { size: 19, spacingAfter: 60 })],
              }),
              new TableCell({
                children: [rtlParagraph(st.summary, { size: 19, spacingAfter: 60 })],
              }),
              new TableCell({
                children: [
                  rtlParagraph(`${st.shortName} — ${st.persianName}`, {
                    bold: true,
                    size: 20,
                    color: '0284C7',
                    spacingAfter: 60,
                  }),
                ],
              }),
            ],
          })
      ),
    ],
  });

  children.push(strategyTable);

  return new Document({
    sections: [
      {
        properties: {},
        children,
      },
    ],
  });
}

function buildResourceDocument(resourceId: string): Document {
  const resource = RESOURCES_DATA.find((r) => r.id === resourceId) ?? RESOURCES_DATA[0];
  const children: Array<Paragraph | Table> = [
    rtlParagraph(resource.title, {
      bold: true,
      size: 34,
      color: '0F172A',
      heading: HeadingLevel.TITLE,
      spacingAfter: 120,
    }),
    rtlParagraph(
      `دسته‌بندی: ${resource.categoryLabel} | سطح: ${resource.level} | ${resource.studyDuration}`,
      { size: 21, color: '0284C7', spacingAfter: 180 }
    ),
    rtlParagraph(resource.summary, { size: 23, color: '334155', spacingAfter: 240 }),
    rtlParagraph(`سرفصل‌های پوشش‌داده‌شده: ${resource.topics.join(' · ')}`, {
      bold: true,
      size: 21,
      color: '475569',
      spacingAfter: 240,
    }),
  ];

  resource.sections.forEach((sec) => {
    children.push(
      rtlParagraph(sec.heading, {
        bold: true,
        size: 26,
        color: '0F172A',
        heading: HeadingLevel.HEADING_2,
        spacingBefore: 200,
      })
    );
    sec.bullets.forEach((b) =>
      children.push(rtlParagraph(`• ${b}`, { size: 22, spacingAfter: 90 }))
    );
    if (sec.code) {
      children.push(codeParagraph(sec.code));
    }
  });

  return new Document({
    sections: [{ properties: {}, children }],
  });
}

export async function GET(req: NextRequest) {
  try {
    const scope = req.nextUrl.searchParams.get('scope') ?? 'full';
    const resourceId = req.nextUrl.searchParams.get('id') ?? '';

    const doc =
      scope === 'resource' && resourceId
        ? buildResourceDocument(resourceId)
        : buildFullDocument();

    const buffer = await Packer.toBuffer(doc);
    const filename =
      scope === 'resource' && resourceId
        ? `handout-${resourceId}.docx`
        : 'javascript-frameworks-university-guide.docx';

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    console.error('DOCX export error:', err);
    return NextResponse.json(
      { error: 'خطا در تولید فایل ورد' },
      { status: 500 }
    );
  }
}
