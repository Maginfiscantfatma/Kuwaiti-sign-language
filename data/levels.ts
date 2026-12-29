import type { Localized } from "@/lib/i18n";
import { num } from "@/lib/i18n";
import { agencies } from "./agencies";

/** What each level covers. There are words here only; the signs live in kuwaitiSteps.ts and clips.ts. */
export type Term = { key: string; label: Localized };
export type Level = { id: number; name: Localized; terms: Term[] };

const LETTERS = "ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي".split(" ");

const terms = (group: string, rows: [id: string, en: string, ar: string][]): Term[] =>
  rows.map(([id, en, ar]) => ({ key: `${group}:${id}`, label: { en, ar } }));

/** The level that the times screen also shows. */
export const TIME_LEVEL = 7;

export const levels: Level[] = [
  {
    id: 1,
    name: { en: "Alphabet", ar: "الأحرف الأبجدية" },
    terms: LETTERS.map((letter) => ({ key: `letter:${letter}`, label: { en: letter, ar: letter } })),
  },
  {
    id: 2,
    name: { en: "Numbers", ar: "الأرقام" },
    terms: Array.from({ length: 11 }, (_, n) => ({
      key: `number:${n}`,
      label: { en: num(n, "en"), ar: num(n, "ar") },
    })),
  },
  {
    id: 3,
    name: { en: "Third-person pronouns", ar: "ضمائر الغائب" },
    terms: terms("pronoun", [
      ["he", "He", "هو"],
      ["she", "She", "هي"],
      ["they-two", "They (two people)", "هما"],
      ["they-men", "They (men or mixed)", "هم"],
      ["they-women", "They (women)", "هنّ"],
    ]),
  },
  {
    id: 4,
    name: { en: "Job names", ar: "أسماء الوظائف" },
    terms: terms("job", [
      ["teacher", "Teacher", "معلم"],
      ["doctor", "Doctor", "طبيب"],
      ["engineer", "Engineer", "مهندس"],
      ["nurse", "Nurse", "ممرض"],
      ["accountant", "Accountant", "محاسب"],
      ["lawyer", "Lawyer", "محامٍ"],
      ["police", "Police officer", "شرطي"],
      ["firefighter", "Firefighter", "إطفائي"],
      ["driver", "Driver", "سائق"],
      ["cook", "Cook", "طباخ"],
    ]),
  },
  {
    id: 5,
    name: { en: "Agency names", ar: "أسماء الجهات" },
    terms: agencies.map(({ id, name }) => ({ key: `agency:${id}`, label: name })),
  },
  {
    id: 6,
    name: { en: "Phrases for a visit", ar: "عبارات المراجعة" },
    terms: terms("phrase", [
      ["interpreter", "I need an interpreter", "أحتاج مترجم إشارة"],
      ["write", "Please write it down", "اكتبها لي من فضلك"],
      ["where", "Where is the office?", "أين المكتب؟"],
      ["when", "When do I come back?", "متى أرجع؟"],
      ["papers", "Which papers do I need?", "ما الأوراق المطلوبة؟"],
      ["ready", "Is my request ready?", "هل طلبي جاهز؟"],
      ["repeat", "Please repeat", "أعد من فضلك"],
      ["understand", "I did not understand", "لم أفهم"],
    ]),
  },
  {
    id: TIME_LEVEL,
    name: { en: "Times", ar: "الأوقات" },
    terms: terms("time", [
      ["time", "Time", "وقت"],
      ["late", "Late", "متأخر"],
      ["early", "Early", "مبكر"],
      ["clock-hands", "Clock hands", "عقارب الساعة"],
      ["seconds", "Seconds", "الثواني"],
      ["minutes", "Minutes", "الدقائق"],
      ["hour-1", "One hour", "ساعة"],
      ["hour-2", "Two hours", "ساعتين"],
      ["hour-3", "Three hours", "ثلاث ساعات"],
      ["hour-4", "Four hours", "أربع ساعات"],
      ["hour-5", "Five hours", "خمس ساعات"],
      ["hour-6", "Six hours", "ست ساعات"],
      ["dawn", "Dawn", "الفجر"],
      ["sunrise", "Sunrise", "الشروق"],
      ["morning", "Morning", "الصباح"],
      ["noon", "Noon", "الظهر"],
      ["afternoon", "Afternoon", "العصر"],
      ["evening", "Evening", "المساء"],
    ]),
  },
];

export const findLevel = (id: number) => levels.find((l) => l.id === id);
