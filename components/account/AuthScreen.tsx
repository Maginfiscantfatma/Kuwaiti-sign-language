import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

/** The welcome text with a form beside it. Sign in and sign up both use it. */
export function AuthScreen({ lang, children }: { lang: Locale; children: ReactNode }) {
  const t = getPortalText(lang).login;
  return (
    <section className="hero login">
      <div className="wrap hero-row">
        <div className="hero-text">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
