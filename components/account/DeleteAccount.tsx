"use client";
import { useState } from "react";
import { sendAccount, startFresh } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

/** Asks once more before anything is deleted. The safe answer is focused first. */
export function DeleteAccount({ onClose, lang }: { onClose: () => void; lang: Locale }) {
  const t = getPortalText(lang).account;
  const [state, setState] = useState<"ready" | "busy" | "failed">("ready");
  const remove = async () => {
    setState("busy");
    if ((await sendAccount("DELETE", "")) !== 200) return setState("failed");
    startFresh(`/${lang}`);
  };
  return (
    <section className="confirm" role="alertdialog" aria-labelledby="remove-title" aria-describedby="remove-text">
      <h2 id="remove-title">{t.removeTitle}</h2>
      <p id="remove-text">{t.removeText}</p>
      <p role="alert" className="field-error">{state === "failed" && t.failed}</p>
      <div className="actions">
        <button type="button" className="btn btn-plain" autoFocus disabled={state === "busy"} onClick={() => onClose()}>{t.removeNo}</button>
        <button type="button" className="btn btn-primary" disabled={state === "busy"} onClick={remove}>{t.removeYes}</button>
      </div>
    </section>
  );
}
