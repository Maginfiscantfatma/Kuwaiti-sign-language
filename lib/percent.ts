import type { Locale } from "./i18n";

export const percent = (score: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "ar" ? "ar-u-nu-arab" : "en", { style: "percent" }).format(score / 100);
