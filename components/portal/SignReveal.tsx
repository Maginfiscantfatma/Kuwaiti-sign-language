"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useMouseRest } from "@/lib/useMouseRest";
import { Icon } from "../Icon";
import { SignStage } from "./SignStage";

type Props = { clipKey: string; label: string; text?: string; canHide: boolean; lang: Locale };

/** Shows the sign from the start. With `canHide` it can be hidden, then shown again by a click or by resting the mouse. */
export function SignReveal({ clipKey, label, text, canHide, lang }: Props) {
  const [hidden, setHidden] = useState(false);
  const onButton = useMouseRest(() => setHidden(false));
  const t = getPortalText(lang).sign;
  if (hidden) {
    return (
      <button type="button" className="btn btn-plain sign-reveal" autoFocus onClick={() => setHidden(false)} {...onButton}>
        <Icon name="hand" />
        {t.reveal}
      </button>
    );
  }
  return (
    <div className="sign-open">
      <SignStage clipKey={clipKey} label={label} text={text} lang={lang} />
      {canHide && <button type="button" className="btn btn-plain" onClick={() => setHidden(true)}>{t.hide}</button>}
    </div>
  );
}
