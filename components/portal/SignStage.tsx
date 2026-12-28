import { americanSigns } from "@/data/americanSigns";
import { findSignMedia } from "@/data/clips";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { AslSign } from "./AslSign";
import { SignMediaView } from "./SignMediaView";
import { SignMissing } from "./SignMissing";

type Props = { clipKey: string; label: string; lang: Locale; missingText?: string };

/** Kuwaiti sign first, then Arabic, then American for the trial. With none, it says so and never makes one up. */
export function SignStage(props: Props) {
  const { clipKey, label, lang, missingText } = props;
  const media = findSignMedia(clipKey);
  const t = getPortalText(lang).sign;
  if (media) return <SignMediaView key={media.src} {...media} label={label} lang={lang} />;
  if (americanSigns.has(clipKey)) return <AslSign key={clipKey} {...props} />;
  return <SignMissing title={missingText ?? t.missing}>{t.missingWhy}</SignMissing>;
}
