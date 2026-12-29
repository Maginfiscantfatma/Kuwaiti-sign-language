"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useDoubleClick } from "@/lib/useDoubleClick";
import { Icon } from "../Icon";
import { SignStage } from "./SignStage";

/** Keeps the sign hidden until its button is double-clicked. */
export function SignReveal({ clipKey, label, lang }: { clipKey: string; label: string; lang: Locale }) {
  const [open, setOpen] = useState(false);
  const onClick = useDoubleClick(() => setOpen(true));
  const t = getPortalText(lang).sign;
  if (!open) {
    return (
      <button type="button" className="btn btn-plain sign-reveal" onClick={onClick}>
        <Icon name="hand" />
        {t.reveal}
      </button>
    );
  }
  return (
    <div className="sign-open">
      <SignStage clipKey={clipKey} label={label} lang={lang} />
      <button type="button" className="btn btn-plain" autoFocus onClick={() => setOpen(false)}>{t.hide}</button>
    </div>
  );
}
