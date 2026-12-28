"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { plainDigits, signIn, useCitizen } from "@/lib/session";
import { ButtonLink } from "../ButtonLink";
import { Field } from "./Field";

export function LoginForm({ lang }: { lang: Locale }) {
  const t = getPortalText(lang).login;
  const router = useRouter();
  const citizen = useCitizen();
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [checked, setChecked] = useState(false);

  const cleanName = name.trim();
  const cleanId = plainDigits(id.trim());
  const nameOk = cleanName.length >= 2;
  const idOk = /^\d{3}$/.test(cleanId);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setChecked(true);
    if (!nameOk || !idOk) return;
    signIn({ name: cleanName, id: cleanId });
    router.push(`/${lang}/agencies`);
  };

  if (citizen) {
    return (
      <div className="login-card">
        <h2>{t.welcome(citizen.name)}</h2>
        <ButtonLink href={`/${lang}/agencies`} variant="primary">{t.go}</ButtonLink>
      </div>
    );
  }
  return (
    <form className="login-card" onSubmit={submit} noValidate>
      <h2>{t.form}</h2>
      <Field label={t.name} hint={t.nameHint} error={checked && !nameOk ? t.nameError : undefined}>
        <input value={name} maxLength={40} autoComplete="off" dir="auto" onChange={(e) => setName(e.target.value)} />
      </Field>
      <Field label={t.id} hint={t.idHint} error={checked && !idOk ? t.idError : undefined}>
        <input value={id} maxLength={3} inputMode="numeric" autoComplete="off" className="input-id" onChange={(e) => setId(e.target.value)} />
      </Field>
      <button type="submit" className="btn btn-primary">{t.submit}</button>
      <p className="muted">{t.manager}</p>
    </form>
  );
}
