"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { SignMediaView } from "./SignMediaView";
import { SignMissing } from "./SignMissing";
import { useAslSign } from "./useAslSign";

type Props = { clipKey: string; label: string; lang: Locale; missingText?: string };

/** The American sign from /api/asl, marked as trial only. */
export function AslSign({ clipKey, label, lang, missingText }: Props) {
  const sign = useAslSign(clipKey);
  const [broken, setBroken] = useState(false);
  const t = getPortalText(lang).sign;
  if (sign === undefined) return <SignMissing title={t.loading} />;
  if (!sign || broken) return <SignMissing title={missingText ?? t.missing}>{t.offline}</SignMissing>;
  const { src, credit, sourcePage } = sign;
  const media = { src, credit, sourcePage, label, lang };
  return <SignMediaView {...media} language="american" onError={() => setBroken(true)} />;
}
