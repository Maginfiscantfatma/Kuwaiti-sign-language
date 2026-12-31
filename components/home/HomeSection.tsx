import Link from "next/link";
import type { ReactNode } from "react";

type Props = { title: string; href: string; more: string; children: ReactNode };

/** A part of the home page, with a link to the full page. */
export function HomeSection({ title, href, more, children }: Props) {
  return (
    <section className="home-section">
      <header>
        <h2>{title}</h2>
        <Link className="link" href={href}>{more}</Link>
      </header>
      {children}
    </section>
  );
}
