"use client";
import { useState, type FormEvent } from "react";
import { useSave } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { ButtonLink } from "../ButtonLink";
import { ProjectFields } from "./ProjectFields";
import { SaveFailed } from "./SaveFailed";

export function ProjectForm({ lang }: { lang: Locale }) {
  const t = getPortalText(lang).projects;
  const { save, busy, failed } = useSave("projects");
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
      <ProjectFields name={name} goal={goal} onName={setName} onGoal={setGoal} error={state === "error" ? t.needBoth : undefined} lang={lang} />
      <button type="submit" className="btn btn-primary" disabled={busy}>{t.send}</button>
      <SaveFailed show={failed} lang={lang} />
      <p role="status" className="saved">{state === "sent" && t.sent}</p>
      {state === "sent" && <ButtonLink href={`/${lang}/agencies/projects/project-track`}>{t.track}</ButtonLink>}
    </form>
  );
}
