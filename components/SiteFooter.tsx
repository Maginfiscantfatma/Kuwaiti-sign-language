import type { Locale } from "@/lib/i18n";
import { FooterNotice } from "./portal/FooterNotice";
import { Waves } from "./Waves";

export function SiteFooter({ lang }: { lang: Locale }) {
  return (
    <footer className="site-footer">
      <Waves className="waves-footer" />
      <FooterNotice lang={lang} />
    </footer>
  );
}
