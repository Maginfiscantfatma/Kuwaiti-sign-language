"use client";
import { useState, type FormEvent } from "react";
import { useSave } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { ButtonLink } from "../ButtonLink";
import { Field } from "./Field";
import { SaveFailed } from "./SaveFailed";
import { useSignedIn } from "./SessionGate";

export function ProjectForm({ lang }: { lang: Locale }) {
  const t = getPortalText(lang).projects;
  const { id } = useSignedIn();
  const { save, busy, failed } = useSave(id, "projects");
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [state, setState] = useState<"edit" | "error" | "sent">("edit");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!name.trim() || !goal.trim()) return setState("error");
    setState("edit");
    if (!(await save("POST", "projects", { name, goal }))) return;
    setName("");
    setGoal("");
    setState("sent");
  };
  return (
    <form className="tool form" onSubmit={submit} noValidate>
      <p className="muted">{t.note}</p>
      <Field label={t.name}>
        <input dir="auto" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
      </Field>
      <Field label={t.goal} error={state === "error" ? t.needBoth : undefined}>
        <textarea dir="auto" rows={4} maxLength={400} value={goal} onChange={(e) => setGoal(e.target.value)} />
      </Field>
      <button type="submit" className="btn btn-primary" disabled={busy}>{t.send}</button>
      <SaveFailed show={failed} lang={lang} />
      <p role="status" className="saved">{state === "sent" && t.sent}</p>
      {state === "sent" && <ButtonLink href={`/${lang}/agencies/projects/project-track`}>{t.track}</ButtonLink>}
    </form>
  );
}
