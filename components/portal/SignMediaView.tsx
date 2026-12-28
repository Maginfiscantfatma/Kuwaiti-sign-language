import type { SignMedia } from "@/data/clips";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

type Props = SignMedia & {
  language: "kuwaiti" | "arabic" | "american";
  label: string;
  lang: Locale;
  sourcePage?: string;
  onError?: () => void;
};

/** A real sign with its language and source written under it. */
export function SignMediaView({ src, credit, sourcePage, language, label, lang, onError }: Props) {
  const t = getPortalText(lang).sign;
  const isVideo = /\.(mp4|webm)$/i.test(src);
  return (
    <figure className="sign-stage sign-media">
      {isVideo ? (
        <video src={src} aria-label={label} autoPlay loop muted playsInline controls onError={onError} />
      ) : (
        // Small pictures in many shapes, so the plain element is enough.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label} referrerPolicy="no-referrer" onError={onError} />
      )}
      <figcaption>
        <strong className={`sign-language sign-language-${language}`}>{t.language[language]}</strong>
        <span>
          {t.source} {sourcePage ? <a href={sourcePage}><bdi>{credit}</bdi></a> : <bdi>{credit}</bdi>}
        </span>
      </figcaption>
    </figure>
  );
}
