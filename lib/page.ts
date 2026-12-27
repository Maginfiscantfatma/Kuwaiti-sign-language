import { notFound } from "next/navigation";
import { getMessages, isLocale } from "./i18n";

/** Reads the language from the URL and returns it with its text. */
export async function getPage(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return { lang, t: getMessages(lang) };
}
