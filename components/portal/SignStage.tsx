import { findSignMedia } from "@/data/clips";
import { kuwaitiSteps } from "@/data/kuwaitiSteps";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { SignMediaView } from "./SignMediaView";
import { SignMissing } from "./SignMissing";
import { SignSteps } from "./SignSteps";

type Props = { clipKey: string; label: string; lang: Locale; missingText?: string };

/** Kuwaiti sign first, as a video with its explanation, then Arabic. With none, it says so and never makes one up. */
export function SignStage({ clipKey, label, lang, missingText }: Props) {
  const media = findSignMedia(clipKey);
  const t = getPortalText(lang).sign;
  const steps = kuwaitiSteps.get(clipKey);
  if (steps) {
    // Kuwaiti words never sit under a stand-in from another sign language.
    const video = media?.language === "kuwaiti" ? media : undefined;
    return <SignSteps key={clipKey} steps={steps[lang]} video={video} label={label} hideWords={missingText !== undefined} lang={lang} />;
  }
  if (media) return <SignMediaView key={media.src} {...media} label={label} lang={lang} />;
  return <SignMissing title={missingText ?? t.missing}>{t.missingWhy}</SignMissing>;
}
