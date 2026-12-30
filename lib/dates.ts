import type { Locale } from "./i18n";

/** A date and time in Kuwait, such as "30 Dec 2026, 11:20". */
export const formatMoment = (at: number, lang: Locale) =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-KW-u-ca-gregory-nu-arab" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kuwait",
  }).format(at);
