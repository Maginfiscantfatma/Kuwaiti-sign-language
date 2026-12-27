import { getMessages, type Locale } from "@/lib/i18n";
import { SaduBand } from "./SaduBand";

export function SiteFooter({ lang }: { lang: Locale }) {
  return (
    <footer className="site-footer">
      <SaduBand />
      <p className="wrap">{getMessages(lang).sampleNotice}</p>
    </footer>
  );
}
