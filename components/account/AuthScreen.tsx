import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Greeter } from "../welcome/Greeter";

/** One box with two halves: a short welcome with the greeting, and a form. Sign in and sign up both use it. */
export function AuthScreen({ lang, children }: { lang: Locale; children: ReactNode }) {
  const t = getPortalText(lang).login;
  return (
    <section className="login">
      <div className="wrap">
        <div className="login-box">
          <div className="welcome">
            <div className="welcome-text">
              <h1>{t.title}</h1>
              <p>{t.intro}</p>
            </div>
            <Greeter lang={lang} />
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
