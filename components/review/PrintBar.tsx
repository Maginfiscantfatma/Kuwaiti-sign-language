"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { formatMoment } from "@/lib/dates";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Icon } from "../Icon";

/** Prints what is on the screen, or saves it as a PDF. On paper it becomes a line with the subject and the time. */
export function PrintBar({ subject, ready, lang }: { subject: string; ready: boolean; lang: Locale }) {
  const t = getPortalText(lang).review;
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => {
    // The browser's own print command comes here too. Drawn at once, so it is on the paper.
    const stamp = () => flushSync(() => setAt(Date.now()));
    window.addEventListener("beforeprint", stamp);
    return () => window.removeEventListener("beforeprint", stamp);
  }, []);
  return (
    <>
      <button type="button" className="btn print-button" disabled={!ready} onClick={() => window.print()}>
        <Icon name="printer" />
        {t.print}
      </button>
      <p className="print-line">
        <strong>{subject}</strong>
        {at !== null && <span>{t.printedAt} {formatMoment(at, lang)}</span>}
      </p>
    </>
  );
}
