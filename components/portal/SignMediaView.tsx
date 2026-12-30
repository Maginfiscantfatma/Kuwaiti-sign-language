import type { SignMedia } from "@/data/clips";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { SignPlayer } from "./SignPlayer";

type Props = SignMedia & {
  language: "kuwaiti" | "arabic";
  label: string;
  lang: Locale;
};

/** A real sign with its language and source written under it. */
export function SignMediaView({ src, credit, language, label, lang }: Props) {
  const t = getPortalText(lang).sign;
  return (
    <figure className="sign-stage sign-media">
      <SignPlayer src={src} label={label} />
      <figcaption>
        <strong className={`sign-language sign-language-${language}`}>{t.language[language]}</strong>
        <span>
          {t.source} <bdi>{credit}</bdi>
        </span>
      </figcaption>
    </figure>
  );
}
