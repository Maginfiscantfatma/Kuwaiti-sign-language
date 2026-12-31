"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getHomeText } from "@/lib/homeText";
import { getMessages, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useCitizen } from "./portal/SessionGate";

/** Shown after signing in. */
export function NavLinks({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const citizen = useCitizen();
  const t = getPortalText(lang).nav;
  if (!citizen) return null;

  const agencies = `/${lang}/agencies`;
  const reference = `${agencies}/deaf-reference`;
  const review = `${agencies}/review`;
  const inReview = pathname === review;
  const inReference = pathname.startsWith(reference);
  const links = [
    { href: `/${lang}/home`, label: getHomeText(lang).title, current: pathname === `/${lang}/home` },
    { href: agencies, label: t.agencies, current: pathname.startsWith(agencies) && !inReference && !inReview },
    { href: reference, label: t.reference, current: inReference },
    ...(citizen.boss ? [{ href: review, label: t.review, current: inReview }] : []),
    { href: `/${lang}/requests`, label: t.requests, current: pathname === `/${lang}/requests` },
  ];
  return (
    <nav className="nav" aria-label={getMessages(lang).mainNav}>
      {links.map(({ href, label, current }) => (
        <Link key={href} href={href} aria-current={current ? "page" : undefined}>{label}</Link>
      ))}
    </nav>
  );
}
