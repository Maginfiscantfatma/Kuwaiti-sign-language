import type { Locale } from "@/lib/i18n";
import { FooterNotice } from "./portal/FooterNotice";
import { SaduBand } from "./SaduBand";

export function SiteFooter({ lang }: { lang: Locale }) {
  return (
    <footer className="site-footer">
      <SaduBand />
      <FooterNotice lang={lang} />
    </footer>
  );
}
