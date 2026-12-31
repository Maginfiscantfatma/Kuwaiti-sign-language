"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { cartoonFor } from "@/lib/spelling";
import type { Said } from "@/lib/textUnder";
import { signKeyFor, toArabic } from "@/lib/toArabic";
import { SignMissing } from "../portal/SignMissing";
import { SignStage } from "../portal/SignStage";
import { useTextUnderMouse } from "./useTextUnderMouse";

const STILL_MS = 2500;
type Shown = { element: Element; label: string; key: string; arabic?: string };

const read = ({ element, label, pieces, key }: Said, lang: Locale): Shown => {
  const arabic = lang === "ar" ? label : toArabic(pieces);
  return { element, label, arabic, key: key ?? (arabic && signKeyFor(arabic)) ?? `text:${label}` };
};

/** Stands still until the mouse rests on a text. After the mouse leaves, it finishes the text and stands still again. */
export function BoxScreen({ onHide, lang }: { onHide: () => void; lang: Locale }) {
  const [shown, setShown] = useState<Shown | null>(null);
  const [leaving, setLeaving] = useState(false);
  const t = getPortalText(lang).sign;
  const rest = () => setShown(null);
  useTextUnderMouse({
    onText: (said) => {
      setShown((now) => (now?.element === said.element && now.label === said.label ? now : read(said, lang)));
      setLeaving(false);
    },
    onLeave: () => setLeaving(true),
    onStay: () => setLeaving(false),
  });

  const element = shown?.element;
  useEffect(() => {
    element?.setAttribute("data-signed", "");
    return () => element?.removeAttribute("data-signed");
  }, [element]);

  // Without a cartoon there is no end to wait for.
  const plays = shown !== null && cartoonFor(shown.key, shown.arabic) !== undefined;
  useEffect(() => {
    if (!leaving || !shown || plays) return;
    const timer = setTimeout(() => setShown(null), STILL_MS);
    return () => clearTimeout(timer);
  }, [leaving, shown, plays]);

  return (
    <aside className="sign-box" aria-label={t.region}>
      <header>
        <p className="preview-title"><bdi>{shown?.label ?? t.region}</bdi></p>
        <button type="button" className="btn btn-plain" onClick={onHide} aria-label={t.hide}>{t.hideShort}</button>
      </header>
      {shown
        ? <SignStage clipKey={shown.key} label={shown.label} text={shown.arabic} onEnd={leaving ? rest : undefined} lang={lang} />
        : <SignMissing title={<><span className="for-mouse">{t.idleText}</span><span className="for-touch">{t.idleTouch}</span></>} />}
    </aside>
  );
}
