import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Cartoon } from "@/lib/spelling";
import { CartoonPlayer } from "../cartoon/CartoonPlayer";

type Props = { cartoon: Cartoon; label: string; hideWords?: boolean; onEnd?: () => void; lang: Locale };

/** Words without a sign of their own, spelled by the cartoon. */
export function SignSpelled({ cartoon, label, hideWords, onEnd, lang }: Props) {
  const t = getPortalText(lang);
  return (
    <figure className="sign-stage sign-media">
      <CartoonPlayer cartoon={cartoon} label={label} hideWords={hideWords} onEnd={onEnd} lang={lang} />
      <figcaption>
        <strong className="sign-language sign-language-kuwaiti">{t.cartoon.alphabet}</strong>
        {cartoon.spells && <span>{t.cartoon.spelled}</span>}
        {cartoon.usesClosest && <span>{t.cartoon.closest}</span>}
        <span>{t.sign.source} {t.sign.course}</span>
      </figcaption>
    </figure>
  );
}
