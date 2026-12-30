"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { sendAccount, startFresh } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Field } from "../portal/Field";
import { PasswordInput } from "./PasswordInput";

export function SignInForm({ lang }: { lang: Locale }) {
  const { login: t, account } = getPortalText(lang);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setProblem("");
    const status = await sendAccount("POST", "/session", { email, password });
    if (status === 200) return startFresh(`/${lang}/agencies`);
    setProblem(status === 401 ? t.wrong : status === 429 ? account.tooMany : account.failed);
    setBusy(false);
  };
  return (
    <form className="login-card" method="post" onSubmit={submit} noValidate>
      <h2>{t.form}</h2>
      <Field label={account.email}>
        <input type="email" dir="ltr" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Field label={account.password}>
        <PasswordInput value={password} onChange={setPassword} />
      </Field>
      <p role="alert" className="field-error">{problem}</p>
      <button type="submit" className="btn btn-primary" disabled={busy}>{t.submit}</button>
      <p>{t.noAccount} <Link className="link" href={`/${lang}/signup`}>{t.toSignUp}</Link></p>
    </form>
  );
}
