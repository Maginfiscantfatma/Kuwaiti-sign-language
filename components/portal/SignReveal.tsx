"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Icon } from "../Icon";
import { SignStage } from "./SignStage";

/** Keeps the sign hidden until its button is clicked. */
export function SignReveal({ clipKey, label, text, lang }: { clipKey: string; label: string; text?: string; lang: Locale }) {
  const [open, setOpen] = useState(false);
  const t = getPortalText(lang).sign;
  if (!open) {
    return (
      <button type="button" className="btn btn-plain sign-reveal" onClick={() => setOpen(true)}>
        <Icon name="hand" />
        {t.reveal}
      </button>
    );
  }
  return (
    <div className="sign-open">
      <SignStage clipKey={clipKey} label={label} text={text} lang={lang} />
      <button type="button" className="btn btn-plain" autoFocus onClick={() => setOpen(false)}>{t.hide}</button>
    </div>
  );
}
