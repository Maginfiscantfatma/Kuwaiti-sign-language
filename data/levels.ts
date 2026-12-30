import type { Localized } from "@/lib/i18n";
import { num } from "@/lib/i18n";
import { agencies } from "./agencies";

/** What each level covers. There are words here only; the signs live in kuwaitiSteps.ts and clips.ts. */
/** `spelled` is what the cartoon spells when it differs from the Arabic label. */
export type Term = { key: string; label: Localized; spelled?: string };
export type Level = { id: number; name: Localized; terms: Term[] };

const LETTERS = "ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي".split(" ");

const terms = (group: string, rows: [id: string, en: string, ar: string][]): Term[] =>
  rows.map(([id, en, ar]) => ({ key: `${group}:${id}`, label: { en, ar } }));

const NUMBERS = "صفر واحد اثنان ثلاثة أربعة خمسة ستة سبعة ثمانية تسعة عشرة".split(" ");

/** The times, which also have their own screen. */
export const TIME_LEVEL = 7;

/**
 * In the order people take them. An id is saved with every result, so never
 * change or reuse one. The number on screen is the place in this list.
 */
export const levels: Level[] = [
  {
    id: 1,
    name: { en: "Alphabet", ar: "الأحرف الأبجدية" },
    terms: LETTERS.map((letter) => ({ key: `letter:${letter}`, label: { en: letter, ar: letter } })),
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
    ]),
  },
  {
    id: 2,
    name: { en: "Numbers", ar: "الأرقام" },
    terms: NUMBERS.map((spelled, n) => ({
      key: `number:${n}`,
      label: { en: num(n, "en"), ar: num(n, "ar") },
      spelled,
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
];

export const findLevel = (id: number) => levels.find((l) => l.id === id);

/** The number people see: 1 for the first level. */
export const levelNumber = (id: number) => levels.findIndex((l) => l.id === id) + 1;
export const levelBefore = (id: number): Level | undefined => levels[levelNumber(id) - 2];
export const levelAfter = (id: number): Level | undefined => levels[levelNumber(id)];
