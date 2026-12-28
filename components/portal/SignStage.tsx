import { findSignMedia } from "@/data/clips";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Person } from "../Person";
import { SignMediaView } from "./SignMediaView";

type Props = { clipKey: string; label: string; lang: Locale; missingText?: string };

/** Shows the Kuwaiti sign, or the Arabic one with a label. With neither, it says so and never makes one up. */
export function SignStage({ clipKey, label, lang, missingText }: Props) {
  const media = findSignMedia(clipKey);
  const t = getPortalText(lang).sign;
  if (media) return <SignMediaView key={media.src} {...media} label={label} lang={lang} />;
  return (
    <div className="sign-stage sign-stage-empty">
      <svg viewBox="40 30 160 214" aria-hidden="true">
        <Person />
      </svg>
      <p>
        <strong>{missingText ?? t.missing}</strong>
        <span>{t.missingWhy}</span>
      </p>
    </div>
  );
}
