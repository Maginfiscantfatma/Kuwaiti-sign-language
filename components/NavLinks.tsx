"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getMessages, type Locale } from "@/lib/i18n";

export function NavLinks({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const t = getMessages(lang);
  const links = [
    { href: `/${lang}`, label: t.nav.home },
    { href: `/${lang}/learn`, label: t.nav.learn },
    { href: `/${lang}/dictionary`, label: t.nav.dictionary },
    { href: `/${lang}/quiz`, label: t.nav.quiz },
  ];
  const isCurrent = (href: string) =>
    pathname === href || (href !== `/${lang}` && pathname.startsWith(`${href}/`));

  return (
    <nav className="nav" aria-label={t.mainNav}>
      {links.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
