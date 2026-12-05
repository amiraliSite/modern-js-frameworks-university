export type ResourceCategory = 'core' | 'frontend' | 'fullstack' | 'backend';

export interface KeyConcept {
  term: string;
  explanation: string;
}

export interface FrameworkItem {
  id: string;
  name: string;
  persianTitle: string;
  category: ResourceCategory;
  categoryLabel: string;
  releaseYear: string;
  maintainer: string;
  renderingModel: string;
  learningCurve: string;
  bundleSize: string;
  tagline: string;
  architectureSummary: string;
  coreStrengths: string[];
  academicUseCases: string[];
  keyConcepts: KeyConcept[];
  codeTitle: string;
  codeLanguage: string;
  codeSnippet: string;
  examTips: string[];
}

export interface EducationalResource {
  id: string;
  title: string;
  category: ResourceCategory;
  categoryLabel: string;
  level: 'مقدماتی' | 'متوسط' | 'پیشرفته';
  studyDuration: string;
  slideCount: number;
  summary: string;
  topics: string[];
  sections: {
    heading: string;
    bullets: string[];
    code?: string;
  }[];
}

export interface PresentationSlide {
  index: number;
  chapter: string;
  title: string;
  subtitle: string;
  keyPoints: string[];
  highlightTerm: string;
  highlightNote: string;
  codeSample?: {
    label: string;
    code: string;
  };
  speakerNotes: string;
}

export interface RenderingStrategy {
  id: 'csr' | 'ssr' | 'ssg' | 'rsc';
  shortName: string;
  persianName: string;
  summary: string;
  ttfbScore: number;
  fcpScore: number;
  seoScore: number;
  serverLoad: string;
  idealFrameworks: string;
  steps: {
    actor: 'مرورگر' | 'شبکه CDN' | 'سرور Node/Edge' | 'دیتابیس';
    action: string;
    detail: string;
    durationMs: number;
  }[];
  tradeoffs: {
    pros: string[];
    cons: string[];
  };
}

export const CATEGORY_LABELS: Record<ResourceCategory | 'all', string> = {
  all: 'همه حوزه‌ها',
  core: 'هسته جاوااسکریپت و تایپ‌اسکریپت',
  frontend: 'فریم‌ورک‌های رابط کاربری',
  fullstack: 'متا-فریم‌ورک‌ها و رندر سرور',
  backend: 'بک‌اند و ابزارهای ساخت',
};

export const FRAMEWORKS_DATA: FrameworkItem[] = [
  {
    id: 'typescript',
    name: 'TypeScript',
    persianTitle: 'تایپ‌اسکریپت — لایه امنیت نوع ایستا',
    category: 'core',
    categoryLabel: 'هسته جاوااسکریپت و تایپ‌اسکریپت',
    releaseYear: '۲۰۱۲',
    maintainer: 'Microsoft',
    renderingModel: 'کامپایل به JavaScript استاندارد',
    learningCurve: 'متوسط',
    bundleSize: '۰ کیلوبایت در زمان اجرا',
    tagline:
      'ابرمجموعه نوع‌دار جاوااسکریپت که خطاهای منطقی و ساختاری را پیش از اجرای برنامه در زمان کامپایل شکار می‌کند.',
    architectureSummary:
      'تایپ‌اسکریپت از سیستم تایپ ساختاری (Structural Typing) بهره می‌برد؛ یعنی سازگاری دو داده بر اساس ساختار درونی آن‌ها سنجیده می‌شود نه صرفاً نام کلاس. تمامی حاشیه‌نویسی‌های نوع هنگام کامپایل حذف می‌شوند (Type Erasure) و کد خروجی کاملاً سبک و استاندارد روی هر موتور جاوااسکریپت اجرا می‌شود.',
    coreStrengths: [
      'کشف خطاهای Null/Undefined و عدم تطابق قرارداد API پیش از اجرا',
      'تکمیل هوشمند کد (IntelliSense) و بازآرایی ایمن در پروژه‌های تیمی بزرگ',
      'پشتیبانی از Generics، Union Types و استنتاج خودکار نوع (Type Inference)',
      'ادغام بومی با Next.js، React، Vue، Angular و NestJS',
    ],
    academicUseCases: [
      'پروژه‌های مهندسی نرم‌افزار چندنفره و سامانه‌های سازمانی',
      'مدل‌سازی دقیق قراردادهای REST / GraphQL بین فرانت‌اند و بک‌اند',
      'توسعه کتابخانه‌ها و SDKهای قابل اعتماد با مستندات زنده',
    ],
    keyConcepts: [
      {
        term: 'Structural Typing',
        explanation:
          'تطابق نوع‌ها بر پایه شکل و فیلدهای شیء (Duck Typing ایستا) بدون نیاز به وراثت صریح.',
      },
      {
        term: 'Discriminated Unions',
        explanation:
          'الگوی ترکیب چند حالت مجزا با یک فیلد تگ مشترک برای مدیریت بدون خطای وضعیت‌های شبکه و فرم.',
      },
      {
        term: 'Generics',
        explanation:
          'پارامتری‌سازی نوع‌ها برای نوشتن توابع، کامپوننت‌ها و ساختارهای داده عمومی و نوع‌امن.',
      },
      {
        term: 'Type Narrowing',
        explanation:
          'محدودسازی هوشمند نوع متغیر در شاخه‌های شرطی با استفاده از typeof، in و Type Guards.',
      },
    ],
    codeTitle: 'الگوی Discriminated Union برای وضعیت دریافت داده',
    codeLanguage: 'TypeScript',
    codeSnippet: `type ApiState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T; fetchedAt: number }
  | { status: 'error'; message: string };

function renderStudentStatus(state: ApiState<{ name: string; gpa: number }>) {
  switch (state.status) {
    case 'loading':
      return 'در حال دریافت پرونده دانشجو...';
    case 'success':
      return \`\${state.data.name} — معدل: \${state.data.gpa}\`;
    case 'error':
      return \`خطا: \${state.message}\`;
  }
}`,
    examTips: [
      'در دفاع پروژه تأکید کنید که TypeScript در زمان اجرا (Runtime) سربار صفر دارد و تنها در زمان کامپایل بررسی می‌شود.',
      'تفاوت interface و type را بدانید: interface برای قراردادهای قابل گسترش شیء و type برای Union/Intersection مناسب‌تر است.',
      'استفاده از unknown به جای any امنیت نوع را حفظ می‌کند زیرا پیش از مصرف، بررسی نوع را اجباری می‌سازد.',
    ],
  },
  {
    id: 'react',
    name: 'React 19',
    persianTitle: 'ری‌اکت — معماری کامپوننت‌محور و Fiber',
    category: 'frontend',
    categoryLabel: 'فریم‌ورک‌های رابط کاربری',
    releaseYear: '۲۰۱۳',
    maintainer: 'Meta & Open Source',
    renderingModel: 'Virtual DOM + Fiber Concurrent + Server Components',
    learningCurve: 'متوسط',
    bundleSize: '~۴۲ KB (Gzipped)',
    tagline:
      'کتابخانه پیشرو ساخت رابط کاربری بر پایه کامپوننت‌های تابعی، جریان داده یک‌طرفه و زمان‌بندی هم‌روند Fiber.',
    architectureSummary:
      'در ری‌اکت رابط کاربری به عنوان تابعی از وضعیت تعریف می‌شود: UI = f(state). موتور Fiber درخت کامپوننت‌ها را به واحدهای کاری قابل وقفه تقسیم می‌کند تا تعاملات کاربر (مثل تایپ یا کلیک) هرگز پشت رندرهای سنگین مسدود نشوند. در نسخه ۱۹ مفاهیمی مانند Actions، useOptimistic و Server Components معماری تمام‌استک را یکپارچه کرده‌اند.',
    coreStrengths: [
      'معماری اعلانی (Declarative) و تفکیک شفاف منطق با Custom Hooks',
      'زمان‌بندی اولویت‌دار رندر (Concurrent Rendering) با موتور Fiber',
      'اکوسیستم بی‌رقیب ابزارها، کتابخانه‌ها و پشتیبانی مستقیم از React Native',
      'پشتیبانی بومی از Server Components و مدیریت خودکار فرم‌ها با Actions',
    ],
    academicUseCases: [
      'داشبوردهای تحلیلی و سامانه‌های تعاملی با وضعیت پیچیده',
      'اپلیکیشن‌های تک‌صفحه‌ای (SPA) و پلتفرم‌های مشترک وب و موبایل',
      'آموزش مفاهیم برنامه‌نویسی تابعی و مدیریت State غیرتغییرپذیر (Immutable)',
    ],
    keyConcepts: [
      {
        term: 'Fiber Reconciliation',
        explanation:
          'الگوریتم مقایسه درخت مجازی و زمان‌بندی غیرمسدودکننده برای به‌روزرسانی بهینه DOM واقعی.',
      },
      {
        term: 'Hooks & Closures',
        explanation:
          'اتصال وضعیت، چرخه حیات و مراجع DOM به توابع خالص با تکیه بر ترتیب فراخوانی ثابت.',
      },
      {
        term: 'Unidirectional Data Flow',
        explanation:
          'حرکت داده‌ها از والد به فرزند از طریق Props که ردیابی باگ و پیش‌بینی تغییرات را ساده می‌کند.',
      },
      {
        term: 'React Compiler',
        explanation:
          'بهینه‌سازی خودکار مموایزیشن (Memoization) در زمان بیلد بدون نیاز به useMemo و useCallback دستی.',
      },
    ],
    codeTitle: 'کامپوننت تایپ‌اسکریپتی React با Custom Hook',
    codeLanguage: 'TSX',
    codeSnippet: `function useDebouncedSearch(delayMs = 250) {
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query), delayMs);
    return () => clearTimeout(timer);
  }, [query, delayMs]);

  return { query, setQuery, debounced };
}`,
    examTips: [
      'ری‌اکت به تنهایی یک کتابخانه View است، نه فریم‌ورک کامل؛ برای مسیریابی و SSR با متا-فریم‌ورکی مثل Next.js ترکیب می‌شود.',
      'تغییر مستقیم State مجاز نیست (Immutability) زیرا مقایسه مرجع (Reference Equality) پایه تشخیص تغییرات در ری‌اکت است.',
      'ویژگی key در لیست‌ها برای حفظ هویت گره‌های Fiber هنگام جابه‌جایی یا حذف عناصر حیاتی است.',
    ],
  },
  {
    id: 'nextjs',
    name: 'Next.js 15',
    persianTitle: 'نکست‌جی‌اس — متا-فریم‌ورک فول‌استک وب',
    category: 'fullstack',
    categoryLabel: 'متا-فریم‌ورک‌ها و رندر سرور',
    releaseYear: '۲۰۱۶',
    maintainer: 'Vercel',
    renderingModel: 'Hybrid: RSC + Streaming SSR + Static / ISR',
    learningCurve: 'متوسط تا پیشرفته',
    bundleSize: 'بهینه‌سازی خودکار بر اساس مسیر (Zero-JS برای RSC)',
    tagline:
      'فریم‌ورک تولیدی مبتنی بر React که رندرینگ سرور، مسیریابی فایل‌محور، کش هوشمند و API Routes را یکجا ارائه می‌دهد.',
    architectureSummary:
      'نکست‌جی‌اس با معماری App Router مرز بین کلاینت و سرور را شفاف می‌کند. به صورت پیش‌فرض تمام کامپوننت‌ها Server Component هستند؛ یعنی مستقیماً به دیتابیس متصل می‌شوند و بدون ارسال جاوااسکریپت اضافه به مرورگر، HTML استریم‌شده تحویل می‌دهند. بخش‌های تعاملی تنها با دستور use client به باندل مرورگر اضافه می‌شوند.',
    coreStrengths: [
      'کاهش چشمگیر اندازه جاوااسکریپت سمت کاربر به کمک React Server Components',
      'مسیریابی سلسله‌مراتبی مبتنی بر فایل با پشتیبانی از Layoutهای تودرتو و Streaming',
      'پشتیبانی هم‌زمان از SSR، SSG و بازتولید تدریجی (ISR) در سطح هر مسیر',
      'اجرای ایمن منطق سرور و فراخوانی مدل‌های هوش مصنوعی در API Routes و Server Actions',
    ],
    academicUseCases: [
      'پروژه‌های نهایی کارشناسی نیازمند سئو عالی، سرعت بارگذاری بالا و بک‌اند یکپارچه',
      'پورتال‌های آموزشی، فروشگاه‌های اینترنتی و سامانه‌های محتوامحور',
      'معماری‌های Edge و میکروفرانت‌اند با بهینه‌سازی خودکار تصاویر و فونت‌ها',
    ],
    keyConcepts: [
      {
        term: 'App Router & RSC',
        explanation:
          'اجرای کامپوننت‌های داده-محور در سرور و ارسال خروجی سبک UI به کلاینت برای افزایش سرعت و امنیت.',
      },
      {
        term: 'Streaming & Suspense',
        explanation:
          'ارسال تدریجی بخش‌های آماده صفحه به مرورگر پیش از کامل شدن کوئری‌های کند دیتابیس.',
      },
      {
        term: 'Server Actions',
        explanation:
          'توابع ناهمگام سمت سرور که مستقیماً به فرم‌ها متصل می‌شوند بدون نیاز به تعریف دستی Endpoint.',
      },
      {
        term: 'Edge Middleware',
        explanation:
          'اجرای کد سبک احراز هویت و هدایت مسیر پیش از رسیدن درخواست به رندر اصلی.',
      },
    ],
    codeTitle: 'Server Component و دریافت امن داده در Next.js App Router',
    codeLanguage: 'TSX',
    codeSnippet: `// app/courses/page.tsx — اجرا exclusively در سرور
export default async function CoursesPage() {
  const res = await fetch('https://api.uni.edu/courses', {
    next: { revalidate: 3600 }, // کش هوشمند به مدت ۱ ساعت (ISR)
  });
  const courses: Array<{ id: string; title: string }> = await res.json();

  return (
    <section>
      {courses.map((course) => (
        <article key={course.id}>{course.title}</article>
      ))}
    </section>
  );
}`,
    examTips: [
      'متغیرهای حساس مثل کلیدهای API هرگز نباید در فایل‌های Client Component یا با پیشوند NEXT_PUBLIC_ استفاده شوند.',
      'تفاوت CSR و SSR/RSC در سئو و زمان اولین نمایش محتوا (FCP/LCP) یکی از پرسش‌های قطعی استادان در ارائه است.',
      'کامپوننت سرور می‌تواند یک کامپوننت کلاینت را رندر کند و حتی به صورت children درون آن قرار گیرد.',
    ],
  },
  {
    id: 'vue',
    name: 'Vue 3',
    persianTitle: 'ویو جی‌اس — فریم‌ورک پیش‌رونده و واکنش‌گرا',
    category: 'frontend',
    categoryLabel: 'فریم‌ورک‌های رابط کاربری',
    releaseYear: '۲۰۱۴',
    maintainer: 'Evan You & Vue Team',
    renderingModel: 'Proxy-based Fine Reactivity + Compiler-informed VDOM',
    learningCurve: 'آسان تا متوسط',
    bundleSize: '~۳۴ KB (Gzipped)',
    tagline:
      'فریم‌ورکی متعادل و خوش‌ساخت که با الگوی Single-File Component و سیستم واکنش‌گرایی Proxy تجربه توسعه‌ای روان می‌آفریند.',
    architectureSummary:
      'ویو ۳ بر پایه سیستم واکنش‌گرایی خودکار با شیء استاندارد Proxy جاوااسکریپت ساخته شده است. برخلاف ری‌اکت که وابسته به بازاجرای کل تابع کامپوننت است، ویو دقیقاً می‌داند کدام بخش از قالب به کدام متغیر ref یا reactive وابسته است و با کمک کامپایلر قالب، گره‌های ایستا را از مقایسه حذف (Hoisting) می‌کند.',
    coreStrengths: [
      'منحنی یادگیری ملایم و تفکیک شفاف HTML، منطق TS و استایل در فایل‌های .vue',
      'Composition API بسیار منعطف با script setup و استنتاج دقیق TypeScript',
      'اکوسیستم رسمی یکپارچه شامل Vue Router، Pinia و فریم‌ورک تمام‌استک Nuxt',
      'سرعت رندر عالی به لطف بهینه‌سازی‌های زمان کامپایل قالب (Patch Flags)',
    ],
    academicUseCases: [
      'ورود سریع تیم‌های دانشجویی به توسعه وب مدرن با حداقل پیچیدگی پیکربندی',
      'پنل‌های مدیریتی، نرم‌افزارهای آموزشی و سیستم‌های اتوماسیون دانشگاهی',
      'مهاجرت تدریجی پروژه‌های قدیمی HTML/JS به معماری کامپوننت‌محور',
    ],
    keyConcepts: [
      {
        term: 'Proxy Reactivity',
        explanation:
          'رهگیری خودکار خواندن و نوشتن داده‌ها با Proxy برای به‌روزرسانی دقیق وابستگی‌ها.',
      },
      {
        term: 'Composition API',
        explanation:
          'سازمان‌دهی منطق بر پایه توابع ترکیبی (Composables) به جای گزینه‌های پراکنده Options API.',
      },
      {
        term: 'Single-File Component',
        explanation:
          'نگهداری قالب، اسکریپت و استایل ایزوله (Scoped CSS) یک کامپوننت در یک فایل واحد.',
      },
      {
        term: 'Nuxt Meta-Framework',
        explanation:
          'معادل Next.js در دنیای ویو برای رندرینگ هیبریدی، سئو و سرور Nitro.',
      },
    ],
    codeTitle: 'کامپوننت Vue 3 با script setup و TypeScript',
    codeLanguage: 'Vue SFC',
    codeSnippet: `<script setup lang="ts">
import { computed, ref } from 'vue';

const credits = ref(18);
const tuitionPerCredit = 450000;
const totalTuition = computed(() => credits.value * tuitionPerCredit);
</script>

<template>
  <div>جمع شهریه: {{ totalTuition.toLocaleString('fa-IR') }} تومان</div>
</template>`,
    examTips: [
      'تفاوت اصلی Vue با React در مکانیزم تشخیص تغییر است: Vue از Proxy و ردیابی وابستگی دقیق استفاده می‌کند، React از Immutability و Reconciliation.',
      'مفهوم Computed Properties در Vue مقادیر مشتق‌شده را کش می‌کند و تا تغییر وابستگی اصلی بازمحاسبه نمی‌کند.',
    ],
  },
  {
    id: 'angular',
    name: 'Angular',
    persianTitle: 'انگولار — پلتفرم جامع مهندسی سازمانی',
    category: 'frontend',
    categoryLabel: 'فریم‌ورک‌های رابط کاربری',
    releaseYear: '۲۰۱۶',
    maintainer: 'Google',
    renderingModel: 'Incremental DOM + Signals + Zone-less Reactivity',
    learningCurve: 'نسبتاً شیب‌دار',
    bundleSize: '~۶۵ KB+ (بهینه‌سازی شده با Standalone APIs)',
    tagline:
      'پلتفرم تمام‌عیار و ساختاریافته گوگل با تایپ‌اسکریپت اجباری، تزریق وابستگی بومی و ابزارهای استاندارد سازمانی.',
    architectureSummary:
      'انگولار بر پایه معماری سخت‌گیرانه و استاندارد طراحی شده تا تیم‌های بزرگ با ده‌ها برنامه‌نویس ساختار کد یکدستی داشته باشند. در نسخه‌های مدرن، انگولار با Standalone Components، سیگنال‌های واکنش‌گرا (Angular Signals) و حذف تدریجی Zone.js هم از نظر سادگی و هم از نظر کارایی جهش بزرگی داشته است.',
    coreStrengths: [
      'سیستم تزریق وابستگی (Dependency Injection) سلسله‌مراتبی در سطح کلاس جهانی',
      'ساختار همه‌چیز-در-یک بسته: Router، Reactive Forms، HttpClient و تست یکپارچه',
      'برنامه‌نویسی واکنش‌گرا با Signals و جریان داده‌های پیچیده با RxJS',
      'مناسب برای نگهداری طولانی‌مدت نرم‌افزارهای بانکی، دولتی و ERP',
    ],
    academicUseCases: [
      'آموزش الگوهای طراحی کلاسیک (Dependency Injection، Observer، Singleton) در وب',
      'پروژه‌های بزرگ سازمانی با قوانین معماری مشخص و فرم‌های چندمرحله‌ای پیچیده',
    ],
    keyConcepts: [
      {
        term: 'Dependency Injection',
        explanation:
          'تزریق خودکار سرویس‌ها به کامپوننت‌ها برای کاهش وابستگی سخت و ساده‌سازی تست واحد.',
      },
      {
        term: 'Angular Signals',
        explanation:
          'مدل جدید ردیابی وضعیت دانه‌درشت که بدون اسکن کل درخت کامپوننت‌ها، بخش دقیق DOM را آپدیت می‌کند.',
      },
      {
        term: 'RxJS Observables',
        explanation:
          'مدیریت جریانات ناهمگام رویدادها و درخواست‌های شبکه با عملگرهای قدرتمند مثل switchMap و debounceTime.',
      },
      {
        term: 'Standalone Components',
        explanation:
          'حذف نیاز به NgModuleهای سنگین و تعریف مستقیم وابستگی‌ها در هر کامپوننت.',
      },
    ],
    codeTitle: 'کامپوننت مدرن Angular با Signals و Dependency Injection',
    codeLanguage: 'TypeScript',
    codeSnippet: `@Component({
  selector: 'app-lab-counter',
  standalone: true,
  template: \`<button (click)="increment()">آزمایش‌ها: {{ count() }}</button>\`,
})
export class LabCounterComponent {
  count = signal(0);
  doubleCount = computed(() => this.count() * 2);

  increment() {
    this.count.update((value) => value + 1);
  }
}`,
    examTips: [
      'انگولار یک فریم‌ورک کامل (Opinionated Framework) است که معماری پروژه را از روز اول دیکته می‌کند.',
      'تفاوت AngularJS (نسخه ۱ مبتنی بر JS) با Angular مدرن (نسخه ۲+ مبتنی بر TypeScript) را در ارائه حتماً شفاف کنید.',
    ],
  },
  {
    id: 'svelte',
    name: 'Svelte 5',
    persianTitle: 'اسولت ۵ — انقلاب کامپایلر بدون Virtual DOM',
    category: 'frontend',
    categoryLabel: 'فریم‌ورک‌های رابط کاربری',
    releaseYear: '۲۰۱۶',
    maintainer: 'Rich Harris & Svelte Team',
    renderingModel: 'Compile-time Fine-Grained Signals (Runes)',
    learningCurve: 'آسان',
    bundleSize: '~۴ تا ۱۰ KB (فوق‌سبک)',
    tagline:
      'فریم‌ورکی که به جای حمل موتور سنگین در مرورگر، کد شما را در زمان کامپایل به دستورات مستقیم و سریع DOM تبدیل می‌کند.',
    architectureSummary:
      'ایده اصلی اسولت جابه‌جایی کار فریم‌ورک از زمان اجرا (مرورگر) به زمان بیلد (کامپایلر) است. در Svelte 5 سیستم Runes (مانند $state و $derived) معرفی شد تا واکنش‌گرایی ظریف مبتنی بر Signals هم در کامپوننت‌ها و هم در فایل‌های منطق خالص خارج از رابط کاربری با حداکثر سرعت عمل کند.',
    coreStrengths: [
      'حذف کامل سربار Virtual DOM و دستکاری مستقیم و جراحی‌شده DOM',
      'کد کوتاه‌تر و خواناتر نسبت به اکثر فریم‌ورک‌های هم‌رده',
      'عملکرد استثنایی در دستگاه‌های ضعیف و شبکه‌های با پهنای باند محدود',
      'فریم‌ورک فول‌استک SvelteKit برای مسیریابی، SSR و Edge Deployment',
    ],
    academicUseCases: [
      'مباحث درس کامپایلرها و طراحی زبان‌های DSL در وب',
      'مصورسازی داده‌های لحظه‌ای، نمودارهای تعاملی و ویجت‌های سبک',
    ],
    keyConcepts: [
      {
        term: 'Zero Virtual DOM',
        explanation:
          'عدم نیاز به ساخت و مقایسه درخت مجازی در حافظه مرورگر هنگام هر تغییر.',
      },
      {
        term: 'Runes ($state, $derived)',
        explanation:
          'نشانگرهای زمان کامپایل برای تعریف وضعیت واکنش‌گرا در سراسر پروژه با رفتار قابل پیش‌بینی.',
      },
      {
        term: 'SvelteKit',
        explanation:
          'فریم‌ورک رسمی ساخت برنامه‌های تمام‌استک با آداپتورهای متنوع استقرار.',
      },
    ],
    codeTitle: 'تعریف وضعیت واکنش‌گرا با Runes در Svelte 5',
    codeLanguage: 'Svelte',
    codeSnippet: `<script lang="ts">
  let score = $state(17.5);
  let passed = $derived(score >= 10);
</script>

<input type="number" bind:value={score} min="0" max="20" step="0.5" />
<p>وضعیت درس: {passed ? 'قبول' : 'نیاز به تلاش بیشتر'}</p>`,
    examTips: [
      'مزیت کلیدی اسولت اندازه کوچک باندل اولیه و حذف مرحله Diffing درخت مجازی است.',
      'با وجود سرعت بالا، در پروژه‌های خیلی بزرگ با ده‌ها هزار خط قالب ممکن است تولید کد دستوری در مقایسه با اشتراک موتور کمی متفاوت رفتار کند.',
    ],
  },
  {
    id: 'astro',
    name: 'Astro',
    persianTitle: 'استرو — معماری جزیره‌ای و سرعت حداکثری محتوا',
    category: 'fullstack',
    categoryLabel: 'متا-فریم‌ورک‌ها و رندر سرور',
    releaseYear: '۲۰۲۱',
    maintainer: 'Astro Technology Company',
    renderingModel: 'Islands Architecture + Zero-JS Default',
    learningCurve: 'آسان',
    bundleSize: '۰ KB جاوااسکریپت پیش‌فرض',
    tagline:
      'متا-فریم‌ورک محتوامحور که صفحات را به HTML خالص تبدیل می‌کند و جاوااسکریپت را فقط برای جزایر تعاملی بارگذاری می‌نماید.',
    architectureSummary:
      'بسیاری از وب‌سایت‌های خبری، مستندات و آموزشی به جای نرم‌افزارهای پیچیده تک‌صفحه‌ای، نیاز به سرعت بارگذاری فوری دارند. استرو به شما اجازه می‌دهد حتی کامپوننت‌های React، Vue و Svelte را هم‌زمان در یک صفحه کنار هم استفاده کنید و تنها جزیره‌های تعاملی (Islands) را هیدراته (Hydrate) کنید.',
    coreStrengths: [
      'ارسال صفر بایت جاوااسکریپت برای بخش‌های ایستا و امتیازهای Core Web Vitals فوق‌العاده',
      'پشتیبانی هم‌زمان از چند فریم‌ورک UI در یک پروژه (Bring Your Own Framework)',
      'هیدراتاسیون جزئی هوشمند با دستورالعمل‌هایی مانند client:visible و client:idle',
    ],
    academicUseCases: [
      'پورتال‌های مستندات فنی، وب‌سایت‌های کنفرانس علمی و نشریات دانشجویی',
      'نمایش عملی مفهوم Partial Hydration در درس مهندسی وب',
    ],
    keyConcepts: [
      {
        term: 'Islands Architecture',
        explanation:
          'تقسیم صفحه به اقیانوسی از HTML ایستا و جزیره‌های کوچک تعاملی که مستقل از هم فعال می‌شوند.',
      },
      {
        term: 'Selective Hydration',
        explanation:
          'بارگذاری جاوااسکریپت یک کامپوننت فقط زمانی که کاربر به آن اسکرول کند (client:visible).',
      },
    ],
    codeTitle: 'هیدراتاسیون انتخابی جزیره تعاملی در Astro',
    codeLanguage: 'Astro',
    codeSnippet: `---
import StaticHeader from '../components/StaticHeader.astro';
import InteractiveChart from '../components/InteractiveChart.tsx';
---
<StaticHeader title="گزارش پژوهش" />
<!-- جاوااسکریپت نمودار فقط هنگام دیده شدن در صفحه دانلود می‌شود -->
<InteractiveChart client:visible />`,
    examTips: [
      'استرو برای وب‌سایت‌های محتوامحور بی‌رقیب است، در حالی که برای داشبوردهای تمام‌تعاملی مثل فیگما یا IDEها مناسب نیست.',
    ],
  },
  {
    id: 'nodejs-nestjs',
    name: 'Node.js & NestJS',
    persianTitle: 'نود جی‌اس و نست — مهندسی بک‌اند جاوااسکریپت',
    category: 'backend',
    categoryLabel: 'بک‌اند و ابزارهای ساخت',
    releaseYear: '۲۰۰۹ / ۲۰۱۷',
    maintainer: 'OpenJS Foundation / Kamil Myśliwiec',
    renderingModel: 'Event-Driven Non-Blocking I/O (V8 + libuv)',
    learningCurve: 'متوسط',
    bundleSize: 'اجرا در سمت سرور',
    tagline:
      'اجرای جاوااسکریپت و تایپ‌اسکریپت در سرور با مدل غیرمسدودکننده تک‌نخی و معماری ماژولار NestJS.',
    architectureSummary:
      'Node.js موتور V8 کروم را به کتابخانه C++ به نام libuv متصل می‌کند تا هزاران درخواست ورودی و خروجی شبکه را بدون ایجاد نخ (Thread) مجزا برای هر کاربر مدیریت کند. فریم‌ورک NestJS روی Node.js معماری الهام‌گرفته از Angular (ماژول‌ها، کنترلرها، سرویس‌ها و تزریق وابستگی) را به بک‌اند می‌آورد.',
    coreStrengths: [
      'هم‌زمانی بالا در عملیات I/O-Bound مثل APIها، وب‌سوکت‌ها و میکروسرویس‌ها',
      'اشتراک‌گذاری مستقیم تایپ‌ها و اعتبارسنجی Zod/TypeScript بین فرانت‌اند و بک‌اند',
      'معماری مقیاس‌پذیر و تست‌پذیر در NestJS با پشتیبانی بومی از REST، GraphQL و Microservices',
    ],
    academicUseCases: [
      'طراحی سرورهای بلادرنگ (چت، داشبورد زنده) و APIهای مقیاس‌پذیر',
      'تحلیل عملی تفاوت مدل Event Loop تک‌نخی با سرورهای Multi-threaded سنتی',
    ],
    keyConcepts: [
      {
        term: 'Event Loop & libuv',
        explanation:
          'واگذاری عملیات فایل و شبکه به هسته سیستم‌عامل و اجرای callbackها پس از تکمیل در حلقه رویداد.',
      },
      {
        term: 'Modular Architecture',
        explanation:
          'جداسازی لایه HTTP (Controller) از منطق کسب‌وکار (Service) و دسترسی داده در NestJS.',
      },
      {
        term: 'Non-Blocking I/O',
        explanation:
          'عدم توقف نخ اصلی هنگام انتظار برای پاسخ دیتابیس یا شبکه، برخلاف مدل‌های همگام سنتی.',
      },
    ],
    codeTitle: 'کنترلر و سرویس تزریق‌شده در NestJS',
    codeLanguage: 'TypeScript',
    codeSnippet: `@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.studentsService.findById(id);
  }
}`,
    examTips: [
      'Node.js برای کارهای I/O-bound عالی است، اما محاسبات سنگین CPU-bound (مثل رمزنگاری یا پردازش تصویر سنگین) بدون Worker Threads حلقه رویداد را مسدود می‌کنند.',
    ],
  },
];

export const RENDERING_STRATEGIES: RenderingStrategy[] = [
  {
    id: 'csr',
    shortName: 'CSR',
    persianName: 'رندر در سمت کلاینت (Client-Side Rendering)',
    summary:
      'سرور یک فایل HTML تقریباً خالی به همراه بسته جاوااسکریپت ارسال می‌کند؛ مرورگر کاربر کل رابط کاربری و دریافت داده‌ها را می‌سازد.',
    ttfbScore: 95,
    fcpScore: 42,
    seoScore: 45,
    serverLoad: 'بسیار کم (فایل ایستا)',
    idealFrameworks: 'React (Vite SPA)، Vue 3 SPA، Angular SPA',
    steps: [
      {
        actor: 'مرورگر',
        action: 'درخواست صفحه اولیه',
        detail: 'ارسال درخواست HTTP GET برای دریافت index.html',
        durationMs: 40,
      },
      {
        actor: 'شبکه CDN',
        action: 'تحویل پوسته خالی HTML و فایل‌های JS',
        detail: 'ارسال <div id="root"></div> و دانلود باندل app.js',
        durationMs: 180,
      },
      {
        actor: 'مرورگر',
        action: 'پارس، اجرا و رندر اولیه جاوااسکریپت',
        detail: 'موتور JS مرورگر کامپوننت‌ها را می‌سازد و در DOM قرار می‌دهد',
        durationMs: 240,
      },
      {
        actor: 'دیتابیس',
        action: 'فراخوانی مجزای API پس از رندر',
        detail: 'درخواست fetch از مرورگر به سرور برای پر کردن داده‌های صفحه',
        durationMs: 150,
      },
    ],
    tradeoffs: {
      pros: [
        'جابه‌جایی بسیار روان بین صفحات بدون بارگذاری مجدد مرورگر',
        'هزینه بسیار پایین میزبانی سرور (مناسب برای فایل‌های ایستا و داشبوردهای داخلی)',
      ],
      cons: [
        'تأخیر در نمایش اولین محتوای معنادار روی دستگاه‌های ضعیف یا اینترنت کند',
        'نیازمند اجرای جاوااسکریپت توسط ربات‌های جستجو برای سئو کامل',
      ],
    },
  },
  {
    id: 'ssr',
    shortName: 'SSR',
    persianName: 'رندر در سمت سرور (Server-Side Rendering)',
    summary:
      'با هر درخواست کاربر، سرور داده‌ها را می‌گیرد، HTML کامل را تولید کرده و به مرورگر می‌فرستد؛ سپس جاوااسکریپت برای تعاملی شدن صفحه هیدراته می‌شود.',
    ttfbScore: 68,
    fcpScore: 86,
    seoScore: 98,
    serverLoad: 'متوسط تا بالا (در هر درخواست)',
    idealFrameworks: 'Next.js، Nuxt، SvelteKit، Angular SSR',
    steps: [
      {
        actor: 'مرورگر',
        action: 'درخواست مسیر صفحه',
        detail: 'ارسال درخواست به سرور اپلیکیشن با کوکی و نشست کاربر',
        durationMs: 45,
      },
      {
        actor: 'سرور Node/Edge',
        action: 'واکشی داده از دیتابیس و تولید HTML',
        detail: 'رندر کامل کامپوننت‌ها با داده‌های لحظه‌ای در سمت سرور',
        durationMs: 130,
      },
      {
        actor: 'مرورگر',
        action: 'نمایش فوری HTML آماده برای کاربر و سئو',
        detail: 'کاربر محتوا را سریع می‌بیند اما دکمه‌ها هنوز منتظر Hydration هستند',
        durationMs: 55,
      },
      {
        actor: 'مرورگر',
        action: 'فرآیند Hydration',
        detail: 'اتصال Event Listenerها به HTML رندرشده برای فعال‌سازی تعاملات',
        durationMs: 110,
      },
    ],
    tradeoffs: {
      pros: [
        'سئو (SEO) و پیش‌نمایش شبکه‌های اجتماعی ۱۰۰٪ کامل در پاسخ اولیه',
        'اطلاعات همیشه تازه و شخصی‌سازی‌شده برای هر کاربر در لحظه درخواست',
      ],
      cons: [
        'بار محاسباتی بیشتر روی سرور در ترافیک‌های بالا و زمان TTFB وابسته به سرعت دیتابیس',
        'تا پیش از پایان Hydration تعامل با برخی دکمه‌ها ممکن است مکث کوتاه داشته باشد',
      ],
    },
  },
  {
    id: 'ssg',
    shortName: 'SSG / ISR',
    persianName: 'تولید ایستا و بازتولید تدریجی (Static & ISR)',
    summary:
      'صفحات در زمان بیلد (Build Time) یک بار به HTML تبدیل و در لبه شبکه (CDN) ذخیره می‌شوند؛ با ISR بدون نیاز به بیلد مجدد کل سایت، در بازه‌های زمانی مشخص بروزرسانی می‌گردند.',
    ttfbScore: 99,
    fcpScore: 98,
    seoScore: 100,
    serverLoad: 'حداقلی (تحویل مستقیم از CDN)',
    idealFrameworks: 'Next.js ISR، Astro، SvelteKit Prerender',
    steps: [
      {
        actor: 'سرور Node/Edge',
        action: 'پیش‌تولید HTML در زمان Build',
        detail: 'ساخت فایل‌های HTML از پیش آماده قبل از ورود اولین کاربر',
        durationMs: 0,
      },
      {
        actor: 'مرورگر',
        action: 'درخواست صفحه از نزدیک‌ترین سرور CDN',
        detail: 'اتصال کوتاه جغرافیایی به نود لبه (Edge Node)',
        durationMs: 20,
      },
      {
        actor: 'شبکه CDN',
        action: 'تحویل آنی فایل کش‌شده',
        detail: 'ارسال HTML کامل بدون انتظار برای کوئری دیتابیس',
        durationMs: 35,
      },
      {
        actor: 'سرور Node/Edge',
        action: 'بازتولید پس‌زمینه (ISR)',
        detail: 'پس از انقضای زمان revalidate، صفحه بی‌سروصدا در پس‌زمینه تازه می‌شود',
        durationMs: 60,
      },
    ],
    tradeoffs: {
      pros: [
        'سریع‌ترین TTFB و FCP ممکن در معماری وب با پایداری بسیار بالا',
        'سئو کامل و امنیت فوق‌العاده در برابر جهش ناگهانی ترافیک',
      ],
      cons: [
        'مناسب صفحات شخصی‌سازی‌شده مختص یک کاربر (مثل سبد خرید خصوصی) نیست',
        'در صفحات بسیار زیاد بدون ISR، زمان Build طولانی می‌شود',
      ],
    },
  },
  {
    id: 'rsc',
    shortName: 'RSC',
    persianName: 'کامپوننت‌های سرور + استریمینگ (React Server Components)',
    summary:
      'جدیدترین معماری هیبریدی که تنها کامپوننت‌های تعاملی را به مرورگر می‌فرستد و منطق سنگین سرور، دیتابیس و قالب‌های غیرتعاملی را با حجم JS صفر در سرور نگه می‌دارد.',
    ttfbScore: 92,
    fcpScore: 95,
    seoScore: 99,
    serverLoad: 'بهینه (استریمینگ موازی)',
    idealFrameworks: 'Next.js 15 App Router، React 19',
    steps: [
      {
        actor: 'مرورگر',
        action: 'درخواست مسیر برنامه',
        detail: 'ارسال درخواست به سرور اپلیکیشن یا لبه',
        durationMs: 35,
      },
      {
        actor: 'سرور Node/Edge',
        action: 'استریم فوری پوسته و بخش‌های آماده',
        detail: 'ارسال فوری هدر و بدنه ثابت پیش از اتمام کوئری‌های کند',
        durationMs: 50,
      },
      {
        actor: 'دیتابیس',
        action: 'اجرای کامپوننت‌های سرور با دسترسی مستقیم داده',
        detail: 'عدم ارسال کتابخانه‌های سنگین فرمت‌دهی یا مارک‌داون به باندل مرورگر',
        durationMs: 85,
      },
      {
        actor: 'مرورگر',
        action: 'هیدراتاسیون محدود به Client Islands',
        detail: 'فقط کامپوننت‌های دارای تعامل ("use client") جاوااسکریپت دانلود می‌کنند',
        durationMs: 65,
      },
    ],
    tradeoffs: {
      pros: [
        'کاهش شدید حجم باندل جاوااسکریپت مرورگر و حذف Waterfall درخواست‌های شبکه',
        'امکان دسترسی مستقیم و ایمن به دیتابیس و اسرار سرور درون درخت کامپوننت',
      ],
      cons: [
        'نیازمند درک دقیق مرز بین Server Component و Client Component توسط تیم توسعه',
        'وابسته به متا-فریم‌ورک‌های مدرن و زیرساخت Node/Edge برای رندر پویا',
      ],
    },
  },
];

export const PRESENTATION_SLIDES: PresentationSlide[] = [
  {
    index: 1,
    chapter: 'فصل ۰۱ — مقدمه',
    title: 'اکوسیستم مدرن جاوااسکریپت و معماری فریم‌ورک‌های وب',
    subtitle: 'از اسکریپت‌های ساده مرورگر تا مهندسی نرم‌افزار فول‌استک، تایپ‌اسکریپت و رندرینگ هیبریدی',
    keyPoints: [
      'چرا جاوااسکریپت از یک زبان ۱۰ روزه در مرورگر Netscape به ستون فقرات وب مدرن و سرورها تبدیل شد؟',
      'شناخت مرزهای فنی بین کتابخانه (React)، فریم‌ورک (Vue, Angular, Svelte) و متا-فریم‌ورک (Next.js, Astro).',
      'نقش تایپ‌اسکریپت در تبدیل کدهای پویا به نرم‌افزارهای قابل نگهداری و مقیاس‌پذیر سازمانی.',
      'تحلیل استراتژی‌های مدرن رندرینگ (CSR, SSR, SSG, RSC) و معیارهای انتخاب فناوری در پروژه‌های دانشگاهی.',
    ],
    highlightTerm: 'مفهوم محوری ارائه',
    highlightNote:
      'انتخاب فریم‌ورک صرفاً سلیقه برنامه‌نویس نیست؛ بلکه یک تصمیم مهندسی بر اساس الگوی رندرینگ، ساختار تیم و هزینه نگهداری است.',
    speakerNotes:
      'در شروع ارائه با این پرسش جذاب شروع کنید: «اگر امروز بخواهید یک سامانه دانشگاهی برای ۵۰ هزار دانشجو بسازید، چرا دیگر HTML و jQuery کافی نیست؟» سپس نقشه راه ۱۰ اسلایدی را معرفی کنید.',
  },
  {
    index: 2,
    chapter: 'فصل ۰۲ — تاریخچه و تکامل',
    title: 'تکامل معماری وب: سه نسل مهندسی فرانت‌اند',
    subtitle: 'چگونه بار پردازش بین سرور و مرورگر طی ۲۰ سال جابه‌جا شد؟',
    keyPoints: [
      'نسل اول (Server-Rendered Classic): تولید HTML در PHP/ASP/JSP؛ بارگذاری کامل صفحه در هر کلیک و تغییر دستوری DOM با jQuery.',
      'نسل دوم (SPA Revolution): ظهور AngularJS، React و Vue؛ انتقال کل منطق و مسیریابی به مرورگر با JSON API.',
      'چالش نسل دوم: بزرگ شدن باندل جاوااسکریپت، افت سئو در صفحات عمومی و کندی در موبایل‌های میان‌رده.',
      'نسل سوم (Hybrid Meta-Frameworks): بازگشت هوشمندانه به سرور با Next.js، Nuxt، Astro و React Server Components.',
    ],
    highlightTerm: 'نتیجه‌گیری معماری',
    highlightNote:
      'وب مدرن به جای حذف سرور یا حذف مرورگر، بهترین ویژگی‌های هر دو دنیا (سرعت سرور + پویایی کلاینت) را هم‌زمان ترکیب می‌کند.',
    speakerNotes:
      'این اسلاید به استاد نشان می‌دهد که شما فقط نام ابزارها را حفظ نکرده‌اید، بلکه منطق تاریخی و مهندسی پشت ظهور فریم‌ورک‌ها را درک کرده‌اید.',
  },
  {
    index: 3,
    chapter: 'فصل ۰۳ — هسته زبان',
    title: 'کالبدشکافی موتور اجرای جاوااسکریپت و Event Loop',
    subtitle: 'چطور یک زبان تک‌نخی (Single-Threaded) هزاران عملیات ناهمگام را هم‌زمان مدیریت می‌کند؟',
    keyPoints: [
      'Call Stack: پشته اجرای دستورات همگام به صورت LIFO در موتور V8 یا SpiderMonkey.',
      'Web APIs و libuv: برون‌سپاری تایمرها، شبکه (fetch) و I/O فایل بدون مسدود کردن نخ اصلی UI.',
      'Microtask Queue در برابر Macrotask Queue: اولویت اجرای Promise.then و async/await پیش از setTimeout.',
      'قانون طلایی کارایی: هر محاسبه طولانی‌تر از ۱۶ میلی‌ثانیه روی نخ اصلی، نرخ فریم ۶۰fps رابط کاربری را مختل می‌کند.',
    ],
    highlightTerm: 'نکته کلیدی سیستم‌عامل و وب',
    highlightNote:
      'اولویت Microtasks به معنی اجرای تمام زنجیره‌های Promise آماده، پیش از رندر فریم بعدی مرورگر است.',
    codeSample: {
      label: 'ترتیب واقعی اجرا در Event Loop',
      code: `console.log('1: Sync');
setTimeout(() => console.log('4: Macrotask'), 0);
Promise.resolve().then(() => console.log('3: Microtask'));
console.log('2: Sync End');`,
    },
    speakerNotes:
      'حتماً خروجی قطعه کد (1 -> 2 -> 3 -> 4) را از مخاطبان بپرسید تا تعامل کلاس بالا برود، سپس اولویت Microtask Queue را توضیح دهید.',
  },
  {
    index: 4,
    chapter: 'فصل ۰۴ — امنیت نوع',
    title: 'TypeScript: از تایپ پویا به قراردادهای مهندسی دقیق',
    subtitle: 'چرا تقریباً تمام فریم‌ورک‌های مدرن به سمت TypeScript-First حرکت کرده‌اند؟',
    keyPoints: [
      'در جاوااسکریپت خالص خطاهای تایپی مانند undefined is not a function تا زمان اجرای دقیق آن شاخه از کد پنهان می‌مانند.',
      'تایپ‌اسکریپت نوع‌ها را در زمان کامپایل (Static Analysis) بررسی و هنگام تولید کد نهایی به کلی حذف می‌کند (Zero Runtime Overhead).',
      'تایپ ساختاری (Structural Typing)، Generics و Discriminated Unions قراردادهای داده را مستند و خودکار می‌کنند.',
      'تحقیقات صنعتی نشان می‌دهد تایپ‌اسکریپت بخش بزرگی از باگ‌های رایج هنگام Refactoring تیمی را پیش از انتشار حذف می‌کند.',
    ],
    highlightTerm: 'مقایسه علمی',
    highlightNote:
      'تایپ‌اسکریپت جایگزین تست نرم‌افزار نیست، بلکه یک لایه اثبات ساختاری پیوسته پیش از مرحله تست است.',
    codeSample: {
      label: 'تضمین صحت قرارداد در زمان کامپایل',
      code: `interface Course { code: string; credits: number; }
function register<T extends Course>(item: T): string {
  return \`ثبت درس \${item.code} (\${item.credits} واحد)\`;
}`,
    },
    speakerNotes:
      'تأکید کنید که Angular به صورت اجباری، Next.js و Vue 3 به صورت بومی و Svelte 5 با پشتیبانی کامل از TypeScript بهره می‌برند.',
  },
  {
    index: 5,
    chapter: 'فصل ۰۵ — مقایسه مدل‌های رندرینگ',
    title: 'رقابت بزرگ: Virtual DOM در برابر Signals و Compiler',
    subtitle: 'فریم‌ورک‌ها چگونه تغییرات داده را به صفحه مرورگر منتقل می‌کنند؟',
    keyPoints: [
      'Virtual DOM (React, Vue): نگهداری یک نمایش سبک از DOM در حافظه، محاسبه تفاوت (Diffing) و اعمال حداقل تغییرات به DOM واقعی.',
      'Signals / Fine-Grained Reactivity (Vue Proxy, Angular Signals, Svelte 5 Runes): ردیابی مستقیم متغیر به گره DOM بدون پیمایش کل درخت کامپوننت.',
      'Compile-Time Approach (Svelte, Solid): تحلیل الگوها در زمان بیلد و حذف حداکثری کد موتور فریم‌ورک از باندل کاربر.',
      'هر رویکرد موازنه‌ای بین قدرت پیش‌بینی تابعی، اندازه فایل و پیچیدگی ابزارهای ساخت ایجاد می‌کند.',
    ],
    highlightTerm: 'جمع‌بندی فنی',
    highlightNote:
      'امروز حتی فریم‌ورک‌های مبتنی بر Virtual DOM نیز از بهینه‌سازهای زمان کامپایل (مانند React Compiler و Vue Vapor) استفاده می‌کنند.',
    speakerNotes:
      'این اسلاید قلب علمی مقایسه فریم‌ورک‌هاست. توضیح دهید دستکاری مستقیم DOM به دلیل Reflow و Repaint پرهزینه است و همه این الگوها برای مدیریت هوشمند همین هزینه خلق شده‌اند.',
  },
  {
    index: 6,
    chapter: 'فصل ۰۶ — بازیگران اصلی UI',
    title: 'کالبدشکافی React 19 و Vue 3 در پروژه‌های واقعی',
    subtitle: 'دو فلسفه موفق در طراحی رابط کاربری کامپوننت‌محور',
    keyPoints: [
      'React 19: تاکید بر جاوااسکریپت و JSX خالص، مدل داده‌ای تغییرناپذیر (Immutable)، موتور هم‌روند Fiber و اکوسیستم عظیم کتابخانه‌ها.',
      'Vue 3: تاکید بر فایل‌های منظم SFC (.vue)، واکنش‌گرایی خودکار با Proxy، منحنی یادگیری بسیار نرم و ابزارهای رسمی یکپارچه (Pinia, Router).',
      'هر دو فریم‌ورک از تایپ‌اسکریپت پشتیبانی کامل دارند و با متا-فریم‌ورک‌های قدرتمند (Next.js و Nuxt) ترکیب می‌شوند.',
      'انتخاب بین این دو معمولاً به مهارت تیم، نیاز به بازار کار و اکوسیستم کتابخانه‌های جانبی برمی‌گردد.',
    ],
    highlightTerm: 'مقایسه مستقیم',
    highlightNote:
      'در React همه‌چیز در جاوااسکریپت (JSX) نوشته می‌شود؛ در Vue جداسازی منطقی قالب HTML، منطق TS و استایل حفظ شده است.',
    speakerNotes:
      'در این بخش می‌توانید مثال کد Vue و React را با هم مقایسه کنید تا دانشجویان تفاوت ذهنی این دو را حس کنند.',
  },
  {
    index: 7,
    chapter: 'فصل ۰۷ — ساختار سازمانی و سرعت کامپایلری',
    title: 'Angular و Svelte 5: از انضباط سازمانی تا مینیمالیسم سرعت',
    subtitle: 'طیف کامل مهندسی فرانت‌اند از گوگل تا نسل جدید کامپایلرها',
    keyPoints: [
      'Angular: پلتفرم کامل گوگل با تایپ‌اسکریپت، Dependency Injection، فرم‌های پیشرفته، RxJS و ابزارهای تست داخلی؛ ایده‌آل برای سیستم‌های بانکی و ERP.',
      'تحول Angular مدرن: حذف اجبار NgModule با Standalone APIs و جایگزینی تدریجی Zone.js با Angular Signals.',
      'Svelte 5: بدون Virtual DOM؛ معرفی Runes ($state, $derived, $effect) برای واکنش‌گرایی فوق‌سریع با حداقل حجم باندل.',
      'تضاد آموزشی ارزشمند: Angular بیشترین ساختار از پیش تعیین‌شده و Svelte کمترین اصطکاک نوشتاری را ارائه می‌دهند.',
    ],
    highlightTerm: 'درس مهندسی نرم‌افزار',
    highlightNote:
      'در تیم‌های ۲۰+ نفره، چارچوب صریح مثل Angular هزینه هماهنگی را کم می‌کند؛ در محصولات چابک و سبک، Svelte سرعت توسعه را بالا می‌برد.',
    speakerNotes:
      'به دانشجویان بگویید که «هیچ فریم‌ورک مطلقاً بهترین وجود ندارد»؛ مسئله انطباق ابزار با مقیاس پروژه است.',
  },
  {
    index: 8,
    chapter: 'فصل ۰۸ — انقلاب فول‌استک',
    title: 'Next.js 15 App Router و معماری Server Components',
    subtitle: 'چرا متا-فریم‌ورک‌ها استاندارد جدید توسعه وب حرفه‌ای شده‌اند؟',
    keyPoints: [
      'Next.js مشکلات کلاسیک React خالص (سئو، پیکربندی بیلدر، مسیریابی، رندر سرور و تقسیم کد) را به صورت خودکار حل می‌کند.',
      'React Server Components (RSC): کامپوننت‌ها در سرور اجرا می‌شوند، داده را امن می‌خوانند و صفر بایت JS به مرورگر اضافه می‌کنند.',
      'Streaming SSR با Suspense: نمایش فوری اسکلت صفحه و ارسال تدریجی بخش‌های سنگین بدون انتظار کامل کاربر.',
      'Server Actions و API Routes: یکپارچه‌سازی فرانت‌اند و لایه بک‌اند تایپ‌امن در یک پروژه واحد.',
    ],
    highlightTerm: 'الگوی متا-فریم‌ورک',
    highlightNote:
      'در معماری جدید Next.js، پیش‌فرض سرور است و تنها بخش‌های دارای تعامل مستقیم کاربر در کلاینت هیدراته می‌شوند.',
    codeSample: {
      label: 'تفکیک سرور و کلاینت در Next.js',
      code: `// Server Component: دسترسی مستقیم به دیتابیس، باندل JS صفر
export default async function Dashboard() {
  const stats = await db.query('SELECT count(*) FROM students');
  return <InteractiveChart initialData={stats} />; // جزیره کلاینت
}`,
    },
    speakerNotes:
      'در این اسلاید یادآوری کنید که همین وب‌سایت ارائه خودمان با Next.js 15 و TypeScript ساخته شده است!',
  },
  {
    index: 9,
    chapter: 'فصل ۰۹ — استراتژی‌های رندرینگ و بک‌اند',
    title: 'CSR، SSR، SSG، ISR و جایگاه Astro و Node.js',
    subtitle: 'بهینه‌سازی Core Web Vitals، سئو و هزینه زیرساخت ابری',
    keyPoints: [
      'CSR: مناسب پنل‌های بسته و اپلیکیشن‌های پشت لاگین؛ بار سرور بسیار کم اما FCP کندتر.',
      'SSR: تولید HTML تازه در هر درخواست؛ ایده‌آل برای صفحات پویا و نیازمند سئو لحظه‌ای.',
      'SSG و ISR: سرعت بی‌رقیب CDN به همراه بروزرسانی دوره‌ای بدون بیلد کامل مجدد.',
      'Astro برای سایت‌های محتوامحور با معماری Islands و Node.js / NestJS برای بک‌اندهای تایپ‌اسکریپتی مقیاس‌پذیر.',
    ],
    highlightTerm: 'پیشنهاد زنده در ارائه',
    highlightNote:
      'در صفحه اصلی پلتفرم، شبیه‌ساز تعاملی رندرینگ را باز کنید و جریان شبکه CSR در برابر SSR و RSC را به صورت زنده نمایش دهید.',
    speakerNotes:
      'این اسلاید بهترین پل برای بازگشت از اسلایدشو به بخش «شبیه‌ساز تعاملی معماری رندر» روی سایت است تا کلاس با نمایش عملی شگفت‌زده شود.',
  },
  {
    index: 10,
    chapter: 'فصل ۱۰ — نقشه راه دانشجویی',
    title: 'ماتریس انتخاب فناوری برای پروژه‌های دانشگاهی و صنعتی',
    subtitle: 'جمع‌بندی علمی و چک‌لیست تصمیم‌گیری معمار نرم‌افزار',
    keyPoints: [
      'پروژه وب‌سایت معرفی، بلاگ یا مستندات علمی سریع ⟵ Astro یا Next.js (SSG/ISR).',
      'پروژه کارشناسی کامل با احراز هویت، سئو و دیتابیس ⟵ Next.js 15 + TypeScript + PostgreSQL/Prisma.',
      'داشبورد تعاملی تیمی یا اپلیکیشن یادگیری سریع ⟵ Vue 3 + Pinia یا React + Vite + TypeScript.',
      'سامانه بزرگ سازمانی چندماژوله با ساختار استاندارد ⟵ Angular یا ترکیب Next.js + NestJS.',
    ],
    highlightTerm: 'پیام پایانی',
    highlightNote:
      'تسلط بر مفاهیم پایه (جاوااسکریپت ناهمگام، تایپ‌اسکریپت و ساختار مرورگر) ماندگار است؛ فریم‌ورک‌ها ابزار اجرای همین اصول هستند.',
    speakerNotes:
      'در پایان ارائه به دانشجویان یادآوری کنید که تمام جزوه‌ها، کدها، فایل پاورپوینت، پی‌دی‌اف و ورد همین ارائه مستقیماً از روی سایت قابل دانلود است.',
  },
];

export const RESOURCES_DATA: EducationalResource[] = [
  {
    id: 'res-js-core',
    title: 'جزوه جامع هسته جاوااسکریپت مدرن (ES2024+) و Event Loop',
    category: 'core',
    categoryLabel: 'هسته جاوااسکریپت و تایپ‌اسکریپت',
    level: 'مقدماتی',
    studyDuration: '۲۵ دقیقه مطالعه',
    slideCount: 14,
    summary:
      'تحلیل دقیق مدل حافظه، Closureها، زنجیره Prototype، مکانیزم Promise و تفاوت Microtask و Macrotask در موتور V8 ویژه درس طراحی وب و سیستم‌های نرم‌افزاری.',
    topics: ['Call Stack & Heap', 'Event Loop', 'Async / Await', 'Closures & Scope'],
    sections: [
      {
        heading: '۱. ساختار اجرای تک‌نخی و حلقه رویداد',
        bullets: [
          'تمامی کدهای همگام ابتدا در Call Stack اجرا می‌شوند و تا خالی شدن پشته، هیچ Callback جدیدی وارد اجرا نمی‌شود.',
          'عملیات ناهمگام شبکه و تایمر توسط محیط میزبان (Browser Web APIs یا libuv در Node.js) مدیریت می‌شوند.',
          'صف Microtasks (شامل Promise.then و queueMicrotask) بلافاصله بعد از اتمام هر تسک و پیش از رندر مرورگر تخلیه می‌شود.',
        ],
        code: `async function fetchCourseData(id: string) {
  const response = await fetch(\`/api/courses/\${id}\`);
  if (!response.ok) throw new Error('خطا در دریافت اطلاعات درس');
  return response.json();
}`,
      },
      {
        heading: '۲. Closure و مدیریت حافظه',
        bullets: [
          'هر تابع در جاوااسکریپت دسترسی به Lexical Scope محیط تعریف خود را حتی پس از اتمام اجرای تابع والد حفظ می‌کند.',
          'پایه پیاده‌سازی الگوهای ماژول، Hookهای React و توابع Factory در جاوااسکریپت مدرن بر مبنای Closure است.',
        ],
      },
    ],
  },
  {
    id: 'res-typescript',
    title: 'کارگاه مهندسی TypeScript: از مبانی تا تایپ‌های پیشرفته',
    category: 'core',
    categoryLabel: 'هسته جاوااسکریپت و تایپ‌اسکریپت',
    level: 'متوسط',
    studyDuration: '۳۰ دقیقه مطالعه',
    slideCount: 16,
    summary:
      'آموزش کاربردی Structural Typing، نوع‌های Union و Intersection، Generics، Utility Types و نوشتن کدهای بدون باگ برای پروژه‌های تیمی.',
    topics: ['Structural Typing', 'Generics', 'Discriminated Unions', 'Type Narrowing'],
    sections: [
      {
        heading: '۱. فلسفه سیستم تایپ ساختاری',
        bullets: [
          'برخلاف جاوا و C# که Nominal Typing دارند، TypeScript سازگاری داده‌ها را بر اساس فیلدهای موجود می‌سنجد.',
          'حالت strict در tsconfig.json با فعال‌سازی strictNullChecks از خطاهای رایج null و undefined جلوگیری می‌کند.',
        ],
        code: `type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };`,
      },
      {
        heading: '۲. ابزارهای Utility در پروژه‌های واقعی',
        bullets: [
          'استفاده از Pick، Omit، Partial و Record برای اشتراک‌گذاری ایمن مدل‌های داده بین فرم‌ها و API.',
          'تبدیل ایمن داده‌های ناشناخته ورودی از شبکه با کمک Type Guards یا کتابخانه‌های اعتبارسنجی مانند Zod.',
        ],
      },
    ],
  },
  {
    id: 'res-react-fiber',
    title: 'معماری React 19: از Virtual DOM و Fiber تا Hooks',
    category: 'frontend',
    categoryLabel: 'فریم‌ورک‌های رابط کاربری',
    level: 'متوسط',
    studyDuration: '۳۵ دقیقه مطالعه',
    slideCount: 18,
    summary:
      'بررسی چگونگی کارکرد الگوریتم Reconciliation، ساختار گره‌های Fiber، طراحی Custom Hooks، مدیریت وضعیت و اصول بهینه‌سازی رندر.',
    topics: ['Fiber Engine', 'Hooks Lifecycle', 'State Immutability', 'React 19 Actions'],
    sections: [
      {
        heading: '۱. چرا Virtual DOM و Fiber طراحی شدند؟',
        bullets: [
          'تغییرات مکرر روی DOM واقعی باعث محاسبه مجدد چیدمان (Reflow) و کندی صفحه می‌شود.',
          'موتور Fiber امکان زمان‌بندی اولویت‌دار و وقفه کارهای سنگین رندر را در اختیار مرورگر می‌گذارد.',
        ],
      },
      {
        heading: '۲. قوانین طلایی Hooks و بهینه‌سازی',
        bullets: [
          'فراخوانی Hookها همیشه باید در سطح اول تابع و با ترتیب یکسان انجام شود.',
          'استفاده از state مشتق‌شده به جای نگهداری داده‌های تکراری در state جداگانه، منبع باگ‌های همگام‌سازی را از بین می‌برد.',
        ],
      },
    ],
  },
  {
    id: 'res-vue-angular-svelte',
    title: 'تحلیل تطبیقی Vue 3، Angular و Svelte 5 در معماری رابط کاربری',
    category: 'frontend',
    categoryLabel: 'فریم‌ورک‌های رابط کاربری',
    level: 'متوسط',
    studyDuration: '۳۰ دقیقه مطالعه',
    slideCount: 15,
    summary:
      'مقایسه فنی سه رویکرد متفاوت واکنش‌گرایی: Proxy Reactivity در ویو، Dependency Injection و Signals در انگولار و Compile-time Runes در اسولت.',
    topics: ['Vue Composition API', 'Angular Signals & DI', 'Svelte 5 Runes', 'Benchmarking'],
    sections: [
      {
        heading: '۱. مدل‌های واکنش‌گرایی دانه‌درشت',
        bullets: [
          'در Vue 3 با Proxy و در Svelte 5 با Runes، تنها گره‌ای که به داده تغییر یافته وابسته است به‌روزرسانی می‌شود.',
          'انگولار با معرفی Signals و حذف تدریجی Zone.js هم‌زمان ساختار سازمانی و سرعت بالا را ترکیب کرده است.',
        ],
      },
      {
        heading: '۲. معیار انتخاب در تیم‌های توسعه',
        bullets: [
          'برای سرعت راه‌اندازی بالا و خوانایی قالب: Vue 3 یا Svelte 5.',
          'برای معماری یکسان در سازمان‌های بزرگ با کنترل شدید وابستگی‌ها: Angular.',
        ],
      },
    ],
  },
  {
    id: 'res-nextjs-fullstack',
    title: 'راهنمای مهندسی Next.js 15 App Router و رندرینگ هیبریدی',
    category: 'fullstack',
    categoryLabel: 'متا-فریم‌ورک‌ها و رندر سرور',
    level: 'پیشرفته',
    studyDuration: '۴۰ دقیقه مطالعه',
    slideCount: 20,
    summary:
      'تشریح کامل Server Components، مرزهای use client، الگوی Streaming با Suspense، سیاست‌های کش، Server Actions و امنیت API Routes.',
    topics: ['App Router', 'Server Components', 'Streaming SSR', 'ISR & Caching'],
    sections: [
      {
        heading: '۱. تفکیک مسئولیت سرور و کلاینت',
        bullets: [
          'دسترسی به دیتابیس، خواندن فایل‌ها و فراخوانی سرویس‌های دارای کلید محرمانه در Server Components انجام می‌شود.',
          'کامپوننت‌های تعاملی دارای رویدادهای کلیک، فرم یا State با دستور use client به کلاینت ارسال می‌شوند.',
        ],
        code: `// app/api/health/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ ok: true, runtime: 'nodejs' });
}`,
      },
      {
        heading: '۲. استراتژی‌های تولید صفحه و سئو',
        bullets: [
          'ترکیب صفحات ایستا (SSG) برای معرفی و داینامیک (SSR) برای پنل کاربری بهترین توازن هزینه و سرعت را می‌سازد.',
        ],
      },
    ],
  },
  {
    id: 'res-astro-islands',
    title: 'معماری جزیره‌ای (Islands Architecture) و بهینه‌سازی Core Web Vitals',
    category: 'fullstack',
    categoryLabel: 'متا-فریم‌ورک‌ها و رندر سرور',
    level: 'متوسط',
    studyDuration: '۲۰ دقیقه مطالعه',
    slideCount: 12,
    summary:
      'بررسی چگونگی کاهش جاوااسکریپت کلاینت با هیدراتاسیون جزئی در Astro و تاثیر مستقیم آن بر معیارهای LCP، INP و CLS گوگل.',
    topics: ['Islands Architecture', 'Partial Hydration', 'Core Web Vitals', 'Astro'],
    sections: [
      {
        heading: '۱. چرا ارسال بیش از حد جاوااسکریپت به مرورگر مضر است؟',
        bullets: [
          'هر کیلوبایت جاوااسکریپت علاوه بر دانلود، نیاز به Parse، Compile و Execution روی CPU دستگاه کاربر دارد.',
          'معماری جزیره‌ای تنها بخش‌های تعاملی صفحه را زنده می‌کند و مابقی صفحه را به عنوان HTML سبک نگه می‌دارد.',
        ],
      },
    ],
  },
  {
    id: 'res-node-nestjs',
    title: 'معماری بک‌اند تایپ‌اسکریپتی با Node.js و فریم‌ورک NestJS',
    category: 'backend',
    categoryLabel: 'بک‌اند و ابزارهای ساخت',
    level: 'پیشرفته',
    studyDuration: '۳۵ دقیقه مطالعه',
    slideCount: 16,
    summary:
      'طراحی APIهای مقیاس‌پذیر REST و WebSocket، معماری سه‌لایه Controller/Service/Repository، تزریق وابستگی و مدیریت خطا در سمت سرور.',
    topics: ['Node.js libuv', 'NestJS Modules', 'Dependency Injection', 'API Security'],
    sections: [
      {
        heading: '۱. جریان درخواست در معماری NestJS',
        bullets: [
          'درخواست پس از عبور از Middleware و Guardهای احراز هویت، توسط Pipeها اعتبارسنجی شده و به Controller می‌رسد.',
          'منطق اصلی در Serviceها قرار می‌گیرد تا تست واحد بدون وابستگی به لایه HTTP ممکن باشد.',
        ],
      },
    ],
  },
  {
    id: 'res-build-tools',
    title: 'مهندسی ابزارهای ساخت مدرن: Vite، Turbopack و تست خودکار',
    category: 'backend',
    categoryLabel: 'بک‌اند و ابزارهای ساخت',
    level: 'مقدماتی',
    studyDuration: '۲۰ دقیقه مطالعه',
    slideCount: 11,
    summary:
      'چرا باندلرهای سنتی کند شدند و چگونه Native ESM، esbuild و Rust (در Turbopack و SWC) سرعت توسعه را ده برابر کردند؟',
    topics: ['Vite & ESM', 'SWC & Turbopack', 'Tree Shaking', 'Vitest / Playwright'],
    sections: [
      {
        heading: '۱. از Webpack تا ابزارهای بومی Rust و Go',
        bullets: [
          'Vite در محیط توسعه کل پروژه را باندل نمی‌کند؛ بلکه ماژول‌ها را بر اساس درخواست مرورگر با Native ES Modules سرو می‌کند.',
          'قابلیت Tree Shaking در زمان بیلد نهایی کدهای استفاده نشده کتابخانه‌ها را حذف می‌کند تا فایل خروجی کوچک بماند.',
        ],
      },
    ],
  },
];
