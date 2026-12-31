import type { Locale } from "@/lib/i18n";
import { FooterNotice } from "./portal/FooterNotice";
import { GoldLine } from "./GoldLine";

export function SiteFooter({ lang }: { lang: Locale }) {
  return (
    <footer className="site-footer">
      <GoldLine />
      <FooterNotice lang={lang} />
    </footer>
  );
}
