"use client";
import { useState, type FormEvent } from "react";
import { cleanPassword, isPassword } from "@/lib/account";
import { sendAccount } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Field } from "../portal/Field";
import { PasswordInput } from "./PasswordInput";

type Props = { email: string; onClose: (message?: string) => void; lang: Locale };

export function PasswordForm({ email, onClose, lang }: Props) {
  const t = getPortalText(lang).account;
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const nextOk = isPassword(cleanPassword(next));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setChecked(true);
    setProblem("");
    if (!nextOk) return;
    setBusy(true);
    const status = await sendAccount("POST", "/password", { current, next });
    if (status === 200) return onClose(t.passwordSaved);
    setProblem(status === 403 ? t.wrongCurrent : status === 429 ? t.tooMany : t.failed);
    setBusy(false);
  };
  return (
    <form className="form" method="post" onSubmit={submit} noValidate>
      <h2>{t.changePassword}</h2>
      {/* Tells password managers which account this is. */}
      <input type="hidden" name="username" autoComplete="username" value={email} readOnly />
      <Field label={t.current}>
        <PasswordInput value={current} onChange={setCurrent} />
      </Field>
      <Field label={t.next} hint={t.passwordHint} error={checked && !nextOk ? t.errors.password : undefined}>
        <PasswordInput isNew value={next} invalid={checked && !nextOk} onChange={setNext} />
      </Field>
      <p role="alert" className="field-error">{problem}</p>
      <div className="actions">
        <button type="submit" className="btn btn-primary" disabled={busy}>{t.save}</button>
        <button type="button" className="btn btn-plain" onClick={() => onClose()}>{t.cancel}</button>
      </div>
    </form>
  );
}
