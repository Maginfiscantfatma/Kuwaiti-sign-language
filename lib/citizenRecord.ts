import { findAgency } from "@/data/agencies";
import { CITIZEN, type Details } from "./account";
import type { Localized } from "./i18n";

/** Made-up staff details. The database keeps code names, and the words for them are here. */
export type StaffRow = {
  virtual_number: string;
  job: string | null;
  workplace: string | null;
  salary: number | null;
  start_year: number | null;
  phone: string | null;
  area: number | null;
  sick_leave: number;
  annual_leave: number;
  promotions: number;
  courses: string[];
};

const SERVICE_YEARS = 30;
const FIRST_JOB_AGE = 21;
export const JOBS: Record<string, Localized> = {
  "data-entry": { en: "Data entry clerk", ar: "مدخل بيانات" },
  archive: { en: "Archive clerk", ar: "موظف أرشيف" },
  designer: { en: "Graphic designer", ar: "مصمم جرافيك" },
  accountant: { en: "Accountant", ar: "محاسب" },
  "lab-technician": { en: "Lab technician", ar: "فني مختبر" },
};
export const COURSES: Record<string, Localized> = {
  "computer-basics": { en: "Computer basics", ar: "أساسيات الحاسوب" },
  "customer-service": { en: "Customer service", ar: "خدمة المراجعين" },
  "time-management": { en: "Time management", ar: "إدارة الوقت" },
  "workplace-safety": { en: "Workplace safety", ar: "السلامة في العمل" },
};

const thisYear = () => new Date().getFullYear();
const pick = <T,>(list: T[], n: number) => list[n % list.length];
const words = (list: Record<string, Localized>, code: string): Localized => list[code] ?? { en: code, ar: code };

/**
 * Invents staff details for a virtual number. The workplace is the person's own
 * department, and a citizen who is not employed yet has no job.
 */
export function inventStaff({ id, department, dob, phone }: { id: string } & Details): StaffRow {
  const mix = (Number(id) * 37 + 11) % 997;
  const hired = department !== CITIZEN;
  // Nobody starts work before they are old enough.
  const startYear = Math.min(thisYear(), Math.max(1999 + (mix % 25), Number(dob.slice(0, 4)) + FIRST_JOB_AGE));
  return {
    virtual_number: id,
    job: hired ? pick(Object.keys(JOBS), mix) : null,
    workplace: hired ? department : null,
    salary: hired ? 800 + (mix % 13) * 50 : null,
    start_year: hired ? startYear : null,
    phone,
    area: (mix % 9) + 1,
    sick_leave: hired ? mix % 8 : 0,
    annual_leave: hired ? 12 + (mix % 19) : 0,
    promotions: hired ? Math.floor((thisYear() - startYear) / 6) : 0,
    courses: hired ? Object.keys(COURSES).slice(0, 1 + (mix % 4)) : [],
  };
}

/** Turns a saved row into what the screens show, and works out the rest. */
export function describeStaff(row: StaffRow) {
  const contact = { phone: row.phone ?? "", area: row.area ?? 0 };
  if (!row.job || !row.workplace || row.salary === null || row.start_year === null) {
    return { ...contact, work: null };
  }
  return {
    ...contact,
    work: {
      job: words(JOBS, row.job),
      workplace: findAgency(row.workplace)?.name ?? { en: row.workplace, ar: row.workplace },
      salary: row.salary,
      startYear: row.start_year,
      years: thisYear() - row.start_year,
      retireYear: row.start_year + SERVICE_YEARS,
      bonus: row.salary * SERVICE_YEARS,
      sickLeave: row.sick_leave,
      annualLeave: row.annual_leave,
      promotions: row.promotions,
      courses: row.courses.map((code) => words(COURSES, code)),
    },
  };
}
export type StaffRecord = ReturnType<typeof describeStaff>;
