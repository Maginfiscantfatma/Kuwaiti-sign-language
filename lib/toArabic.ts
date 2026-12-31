import { agencies } from "@/data/agencies";
import { levels } from "@/data/levels";
import { topics } from "@/data/signs";
import { getChartText } from "./chartText";
import { COURSES, JOBS } from "./citizenRecord";
import { departments } from "./account";
import { getHomeText } from "./homeText";
import { getMessages } from "./i18n";
import { getPortalText } from "./portalText";
import { getWeatherText, skyNames } from "./weather";

/** The Arabic behind an English screen. The cartoon only knows Arabic letters. */
type Pattern = { match: RegExp; ar: string };
type Book = { words: Map<string, string>; patterns: Pattern[] };

const tidy = (text: string) => text.replace(/\s+/g, " ").trim();
const mark = (i: number) => `\u27E6${i}\u27E7`;
const MARKS = [0, 1, 2, 3].map(mark);
const ARABIC = /[\u0621-\u064A]/;

/** Reads the English and the Arabic of the same thing side by side. */
function add(book: Book, en: unknown, ar: unknown) {
  if (typeof en === "string" && typeof ar === "string") {
    if (!book.words.has(tidy(en))) book.words.set(tidy(en), ar);
  } else if (typeof en === "function" && typeof ar === "function") {
    // A sentence with gaps, such as "Waiting: 3".
    const [from, to]: unknown[] = [en(...MARKS), ar(...MARKS)];
    if (typeof from !== "string" || typeof to !== "string") return;
    if (from.replace(/\u27E6\d\u27E7/g, "").trim().length < 3) return;
    const places: number[] = [];
    const match = tidy(from).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\u27E6(\d)\u27E7/g, (_, i) => `(?<g${places.push(Number(i)) - 1}>.+?)`);
    book.patterns.push({ match: new RegExp(`^${match}$`), ar: to.replace(/\u27E6(\d)\u27E7/g, (_, i) => mark(places.indexOf(Number(i)))) });
  } else if (en && ar && typeof en === "object" && typeof ar === "object") {
    for (const key of Object.keys(en)) add(book, en[key as keyof typeof en], ar[key as keyof typeof ar]);
  }
}

/** Finds every { en, ar } inside some data. */
function addData(book: Book, data: unknown) {
  if (!data || typeof data !== "object") return;
  if ("en" in data && "ar" in data) add(book, data.en, data.ar);
  else Object.values(data).forEach((part) => addData(book, part));
}

const dates = (part: "month" | "weekday") =>
  Array.from({ length: part === "month" ? 12 : 7 }, (_, i) => {
    const day = new Date(Date.UTC(2023, part === "month" ? i : 0, part === "month" ? 1 : i + 1));
    const name = (lang: string, style: "long" | "short") => new Intl.DateTimeFormat(lang, { [part]: style, timeZone: "UTC" }).format(day);
    return { short: name("en-GB", "short").slice(0, 3), ar: name("ar-KW-u-ca-gregory", "long") };
  });

let saved: (Book & { dates: { short: string; ar: string }[] }) | undefined;
function open() {
  if (saved) return saved;
  const book: Book = { words: new Map(), patterns: [] };
  for (const text of [getPortalText, getHomeText, getChartText, getMessages, getWeatherText]) add(book, text("en"), text("ar"));
  for (const data of [agencies, levels, topics, skyNames, departments, JOBS, COURSES]) addData(book, data);
  saved = { ...book, dates: [...dates("month"), ...dates("weekday")] };
  return saved;
}

/** One piece of text in Arabic. Undefined when the site has no Arabic for it, such as a name in English. */
function translate(text: string): string | undefined {
  const piece = tidy(text);
  if (!/[a-z]/i.test(piece)) return piece || undefined;
  if (ARABIC.test(piece)) return piece;
  const { words, patterns, dates } = open();
  const known = words.get(piece);
  if (known) return known;
  for (const { match, ar } of patterns) {
    const gaps = piece.match(match)?.groups;
    if (gaps) return ar.replace(/\u27E6(\d)\u27E7/g, (_, i) => translate(gaps[`g${i}`]) ?? "");
  }
  // "31 Dec 2026"
  if (/\d/.test(piece) && dates.some(({ short }) => piece.includes(short))) {
    return piece.replace(/\b([A-Z][a-z]{2})[a-z]*/g, (all, short) => dates.find((d) => d.short === short)?.ar ?? all);
  }
  const parts = piece.split(/[,:()]\s*|\.\s+/).filter(Boolean);
  if (parts.length < 2) return undefined;
  return join(parts);
}

const join = (parts: string[]) => {
  const found = parts.map(translate).filter(Boolean).join(" ");
  return ARABIC.test(found) ? found : undefined;
};

/** `pieces` are the parts of one text on the screen. */
export const toArabic = (pieces: string[]) => {
  const whole = translate(pieces.join(""));
  return whole && ARABIC.test(whole) ? whole : join(pieces);
};

/** Words with a sign of their own, such as the times. */
export const signKeyFor = (arabic: string) =>
  levels.flatMap((l) => l.terms).find((t) => t.label.ar === tidy(arabic))?.key;
