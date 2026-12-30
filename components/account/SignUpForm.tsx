"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { cleanDetails, cleanEmail, cleanPassword, isEmail, isPassword, wrongDetails, type Details } from "@/lib/account";
import { sendAccount, startFresh } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Field } from "../portal/Field";
import { DetailsFields } from "./DetailsFields";
import { PasswordInput } from "./PasswordInput";

export function SignUpForm({ lang }: { lang: Locale }) {
  const { login, account: t } = getPortalText(lang);
  const [details, setDetails] = useState<Details>({ name: "", department: "", dob: "", phone: "" });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  const clean = cleanDetails(details);
  const wrong = wrongDetails(clean);
  const emailOk = isEmail(cleanEmail(email));
  const passwordOk = isPassword(cleanPassword(password));

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    setChecked(true);
    setProblem("");
    if (wrong.length || !emailOk || !passwordOk) {
      const form = e.currentTarget;
      return requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
    }
    setBusy(true);
    const status = await sendAccount("POST", "", { ...clean, email, password });
    if (status === 200) return startFresh(`/${lang}/agencies`);
    setProblem(status === 409 ? t.taken : status === 429 ? t.tooMany : t.failed);
    setBusy(false);
  };
  return (
    <form className="login-card" method="post" onSubmit={submit} noValidate>
      <h2>{t.signUp}</h2>
      <p className="notice">{t.madeUp}</p>
      <DetailsFields value={details} wrong={checked ? wrong : []} onChange={setDetails} lang={lang} />
      <Field label={t.email} hint={t.emailHint} error={checked && !emailOk ? t.errors.email : undefined}>
        <input type="email" dir="ltr" autoComplete="username" value={email} aria-invalid={checked && !emailOk} onChange={(e) => setEmail(e.target.value)} />
      </Field>
      <Field label={t.password} hint={t.passwordHint} error={checked && !passwordOk ? t.errors.password : undefined}>
        <PasswordInput isNew value={password} invalid={checked && !passwordOk} onChange={setPassword} />
      </Field>
      <p role="alert" className="field-error">{problem}</p>
      <button type="submit" className="btn btn-primary" disabled={busy}>{t.create}</button>
      <p>{login.haveAccount} <Link className="link" href={`/${lang}`}>{login.toSignIn}</Link></p>
    </form>
  );
}
