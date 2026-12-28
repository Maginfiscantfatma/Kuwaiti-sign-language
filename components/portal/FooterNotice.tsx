"use client";
import { usePathname } from "next/navigation";
import { getMessages, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

/** The older practice screens use made-up signs, so they keep their own warning. */
const SAMPLE_SCREENS = /^\/[^/]+\/(samples|learn|dictionary|quiz)(\/|$)/;

export function FooterNotice({ lang }: { lang: Locale }) {
  const isSample = SAMPLE_SCREENS.test(usePathname());
  return <p className="wrap">{isSample ? getMessages(lang).sampleNotice : getPortalText(lang).notice}</p>;
}
