import type { Metadata } from 'next';
import { Vazirmatn, Plus_Jakarta_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'معماری وب مدرن — مرجع دانشگاهی فریم‌ورک‌های جاوااسکریپت',
  description:
    'پلتفرم ارائه دانشگاهی و مرجع دسته‌بندی‌شده فریم‌ورک‌های جاوااسکریپت، تایپ‌اسکریپت، ری‌اکت، ویو، انگولار و نکست‌جی‌اس با قابلیت دانلود پاورپوینت، پی‌دی‌اف و ورد.',
  openGraph: {
    title: 'معماری وب مدرن — مرجع دانشگاهی فریم‌ورک‌های جاوااسکریپت',
    description:
      'مرجع جامع آموزش و مقایسه فریم‌ورک‌های جاوااسکریپت و تایپ‌اسکریپت ویژه ارائه کلاسی و دانشجویان مهندسی کامپیوتر.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'معماری وب مدرن — مرجع دانشگاهی فریم‌ورک‌های جاوااسکریپت',
    description:
      'مرجع جامع آموزش و مقایسه فریم‌ورک‌های جاوااسکریپت و تایپ‌اسکریپت با خروجی PPTX، PDF و DOCX.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-sky-100 selection:text-sky-900"
      >
        {children}
      </body>
    </html>
  );
}
