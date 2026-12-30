"use client";
import { useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

type Props = { busy: boolean; onWithdraw: () => void; editForm: (close: () => void) => ReactNode; lang: Locale };

/** Edit and Withdraw, for the person who sent it. Withdrawing asks once more. */
export function SentActions({ busy, onWithdraw, editForm, lang }: Props) {
  const t = getPortalText(lang).sent;
  const [panel, setPanel] = useState<"none" | "edit" | "withdraw">("none");
  const close = () => setPanel("none");
  if (panel === "edit") return editForm(close);
  if (panel === "withdraw") {
    return (
      <div className="confirm" role="group" aria-label={t.withdrawAsk}>
        <p><strong>{t.withdrawAsk}</strong> {t.withdrawNote}</p>
        <div className="actions">
          <button type="button" className="btn btn-plain" autoFocus disabled={busy} onClick={close}>{t.withdrawNo}</button>
          <button type="button" className="btn btn-primary" disabled={busy} onClick={onWithdraw}>{t.withdrawYes}</button>
        </div>
      </div>
    );
  }
  return (
    <div className="actions">
      <button type="button" className="btn btn-plain" onClick={() => setPanel("edit")}>{t.edit}</button>
      <button type="button" className="btn btn-plain" onClick={() => setPanel("withdraw")}>{t.withdraw}</button>
    </div>
  );
}
