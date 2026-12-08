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
  weight: ['500', '600', '700', '800'],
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
  title: 'معماری وب مدرن — مرجع فریم‌ورک‌های جاوااسکریپت',
  description:
    'پلتفرم ارائه دانشگاهی و منبع آموزشی دسته‌بندی‌شده برای فریم‌ورک‌های جاوااسکریپت، تایپ‌اسکریپت، ری‌اکت، ویو و نکست‌جی‌اس با خروجی واقعی پاورپوینت، پی‌دی‌اف و ورد',
  openGraph: {
    title: 'معماری وب مدرن — مرجع فریم‌ورک‌های جاوااسکریپت',
    description:
      'تحلیل مهندسی فریم‌ورک‌های وب، شبیه‌ساز تعاملی رندرینگ (CSR/SSR/SSG/RSC)، حالت ارائه کلاسی و دانلود پاورپوینت، پی‌دی‌اف و ورد.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'معماری وب مدرن — مرجع فریم‌ورک‌های جاوااسکریپت',
    description:
      'Interactive Persian RTL university presentation hub for JavaScript frameworks, rendering pipelines, and downloadable handouts.',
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
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-sky-600/20 selection:text-sky-950"
      >
        {children}
      </body>
    </html>
  );
}
