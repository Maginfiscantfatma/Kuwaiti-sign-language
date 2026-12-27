import Link from "next/link";
import { getMessages, type Locale } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { NavLinks } from "./NavLinks";

export function SiteHeader({ lang }: { lang: Locale }) {
  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <Link href={`/${lang}`} className="brand">
          {getMessages(lang).siteName}
        </Link>
        <NavLinks lang={lang} />
        <LanguageToggle lang={lang} />
      </div>
    </header>
  );
}
