"use client";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { addUpdate, useProjectsOf } from "@/lib/projects";
import { Field } from "./Field";
import { ProjectCard } from "./ProjectCard";
import { useSignedIn } from "./SessionGate";

/** Adds updates to the citizen's own accepted projects. The name and goal stay as the boss approved them. */
export function ProjectEditor({ lang }: { lang: Locale }) {
  const { id } = useSignedIn();
  const t = getPortalText(lang).projects;
  const accepted = useProjectsOf(id).filter((p) => p.status === "accepted");
  const [picked, setPicked] = useState("");
  const project = accepted.find((p) => p.id === picked) ?? accepted[0];
  if (!project) return <p className="muted">{t.noAccepted}</p>;
  return (
    <div className="tool form">
      <Field label={t.pick}>
        <select value={project.id} onChange={(e) => setPicked(e.target.value)}>
          {accepted.map((p) => <option key={p.id} value={p.id}>{p.name[lang]}</option>)}
        </select>
      </Field>
      <UpdateForm key={project.id} projectId={project.id} citizenId={id} lang={lang} />
      <ProjectCard project={project} lang={lang} />
    </div>
  );
}

function UpdateForm({ projectId, citizenId, lang }: { projectId: string; citizenId: string; lang: Locale }) {
  const t = getPortalText(lang).projects;
  const [note, setNote] = useState("");
  const [state, setState] = useState<"edit" | "error" | "saved">("edit");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return setState("error");
    addUpdate(projectId, citizenId, note.trim());
    setNote("");
    setState("saved");
  };
  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field label={t.update} error={state === "error" ? t.needUpdate : undefined}>
        <textarea dir="auto" rows={3} maxLength={400} value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>
      <button type="submit" className="btn btn-primary">{t.save}</button>
      <p role="status" className="saved">{state === "saved" && t.saved}</p>
    </form>
  );
}
