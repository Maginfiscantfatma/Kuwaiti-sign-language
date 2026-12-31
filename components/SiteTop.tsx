import type { Locale } from "@/lib/i18n";
import { KuwaitNowBar } from "./kuwait-now/KuwaitNowBar";
import { SiteHeader } from "./SiteHeader";
import { Waves } from "./Waves";

/** The top of every screen, on light waves: weather and time, the site name, the person, then the menu. */
export function SiteTop({ lang }: { lang: Locale }) {
  return (
    <div className="site-top">
      <Waves className="waves-top" />
      <KuwaitNowBar lang={lang} />
      <SiteHeader lang={lang} />
    </div>
  );
}
