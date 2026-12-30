import Link from "next/link";
import { getMessages, type Locale } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { NavLinks } from "./NavLinks";
import { SignOutButton } from "./portal/SignOutButton";
import { UserName } from "./UserName";

export function SiteHeader({ lang }: { lang: Locale }) {
  return (
    <header className="site-header">
      <UserName lang={lang} />
      <div className="wrap site-header-row">
        <Link href={`/${lang}`} className="brand">
          {getMessages(lang).siteName}
        </Link>
        <NavLinks lang={lang} />
        <div className="site-header-end">
          <SignOutButton lang={lang} />
          <LanguageToggle lang={lang} />
        </div>
      </div>
    </header>
  );
}
