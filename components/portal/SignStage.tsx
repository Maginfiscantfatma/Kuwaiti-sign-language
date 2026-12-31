import { findSignMedia } from "@/data/clips";
import { kuwaitiSteps } from "@/data/kuwaitiSteps";
import { arabicFor } from "@/lib/arabicWords";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { cartoonFor } from "@/lib/spelling";
import { SignMediaView } from "./SignMediaView";
import { SignMissing } from "./SignMissing";
import { SignSpelled } from "./SignSpelled";
import { SignSteps } from "./SignSteps";

/** With `onEnd` the cartoon stops after this round. `text` is the Arabic to spell when the key has no words of its own. A `quiz` hides the words. */
type Props = { clipKey: string; label: string; text?: string; quiz?: boolean; onEnd?: () => void; lang: Locale };

/** A Kuwaiti video first, then the cartoon, then an Arabic sign. It never makes a sign up. */
export function SignStage({ clipKey, label, text = arabicFor(clipKey), quiz, onEnd, lang }: Props) {
  const media = findSignMedia(clipKey);
  const video = media?.language === "kuwaiti" ? media : undefined;
  const steps = kuwaitiSteps.get(clipKey);
  const cartoon = cartoonFor(clipKey, text);
  if (steps) {
    return <SignSteps key={clipKey} steps={steps[lang]} video={video} cartoon={cartoon} label={label} hideWords={quiz} onEnd={onEnd} lang={lang} />;
  }
  if (cartoon && !video) return <SignSpelled key={`${clipKey} ${text}`} cartoon={cartoon} label={label} hideWords={quiz} onEnd={onEnd} lang={lang} />;
  if (media) return <SignMediaView key={media.src} {...media} label={label} lang={lang} />;
  const t = getPortalText(lang).sign;
  return <SignMissing title={t.missing}>{t.missingWhy}</SignMissing>;
}
