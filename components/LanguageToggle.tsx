"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

const remember = (lang: Locale) => {
  document.cookie = `${LOCALE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
};

/** Switches language and stays on the same screen. */
export function LanguageToggle({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const other: Locale = lang === "ar" ? "en" : "ar";
  return (
    <Link
      className="lang-toggle"
      href={pathname.replace(/^\/[^/]+/, `/${other}`)}
      lang={other}
      hrefLang={other}
      scroll={false}
      onClick={() => remember(other)}
    >
      {other === "ar" ? "العربية" : "English"}
    </Link>
  );
}
