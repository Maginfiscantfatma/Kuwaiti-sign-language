import Link from "next/link";
import { getMessages, type Locale } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { NavLinks } from "./NavLinks";
import { NoticeBell } from "./NoticeBell";
import { SignOutButton } from "./portal/SignOutButton";
import { UserName } from "./UserName";

export function SiteHeader({ lang }: { lang: Locale }) {
  return (
    <header className="wrap site-header">
      <div className="site-header-row">
        <Link href={`/${lang}`} className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- a small SVG needs no resizing */}
          <img src="/logo.svg" alt="" width={68} height={68} />
          {getMessages(lang).siteName}
        </Link>
        <div className="site-header-end">
          <NoticeBell lang={lang} />
          <SignOutButton lang={lang} />
          <LanguageToggle lang={lang} />
        </div>
      </div>
      <UserName lang={lang} />
      <NavLinks lang={lang} />
    </header>
  );
}
