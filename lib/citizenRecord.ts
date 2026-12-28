import type { Localized } from "./i18n";

/** Made-up staff details, worked out from the 3-digit virtual number so they stay the same. */
const DEMO_YEAR = 2026;
const SERVICE_YEARS = 30;

const JOBS: Localized[] = [
  { en: "Data entry clerk", ar: "مدخل بيانات" },
  { en: "Archive clerk", ar: "موظف أرشيف" },
  { en: "Graphic designer", ar: "مصمم جرافيك" },
  { en: "Accountant", ar: "محاسب" },
  { en: "Lab technician", ar: "فني مختبر" },
];
const WORKPLACES: Localized[] = [
  { en: "Virtual Education Agency", ar: "جهة التعليم الافتراضية" },
  { en: "Virtual Health Agency", ar: "جهة الصحة الافتراضية" },
  { en: "Virtual Commerce Agency", ar: "جهة التجارة الافتراضية" },
  { en: "Virtual Environment Agency", ar: "جهة البيئة الافتراضية" },
];
const COURSES: Localized[] = [
  { en: "Computer basics", ar: "أساسيات الحاسوب" },
  { en: "Customer service", ar: "خدمة المراجعين" },
  { en: "Time management", ar: "إدارة الوقت" },
  { en: "Workplace safety", ar: "السلامة في العمل" },
];

export function recordFor(id: string) {
  const n = Number(id);
  const mix = (n * 37 + 11) % 997;
  const startYear = 1999 + (mix % 25);
  const salary = 800 + (mix % 13) * 50;
  const years = DEMO_YEAR - startYear;
  return {
    /** Numbers ending in 0 are still waiting, so both answers can be seen. */
    hired: n % 10 !== 0,
    job: JOBS[mix % JOBS.length],
    workplace: WORKPLACES[mix % WORKPLACES.length],
    salary,
    startYear,
    years,
    retireYear: startYear + SERVICE_YEARS,
    bonus: salary * SERVICE_YEARS,
    phone: `000-0${id}`,
    area: (mix % 9) + 1,
    sickLeave: mix % 8,
    annualLeave: 12 + (mix % 19),
    promotions: Math.floor(years / 6),
    courses: COURSES.slice(0, 1 + (mix % COURSES.length)),
  };
}
