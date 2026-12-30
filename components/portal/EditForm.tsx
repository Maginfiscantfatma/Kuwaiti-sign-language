"use client";
import type { FormEvent, ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

type Props = { decided: boolean; busy: boolean; onSave: () => void; onCancel: () => void; lang: Locale; children: ReactNode };

/** Holds the fields being edited. Warns when saving will undo the manager's decision. */
export function EditForm({ decided, busy, onSave, onCancel, lang, children }: Props) {
  const t = getPortalText(lang).sent;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!busy) onSave();
  };
  return (
    <form className="form" onSubmit={submit} noValidate>
      {decided && <p className="notice">{t.backToReview}</p>}
      {children}
      <div className="actions">
        <button type="submit" className="btn btn-primary" disabled={busy}>{t.save}</button>
        <button type="button" className="btn btn-plain" disabled={busy} onClick={onCancel}>{t.cancel}</button>
      </div>
    </form>
  );
}
