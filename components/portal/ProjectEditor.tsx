"use client";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { editProject, useProjects, type Project } from "@/lib/projects";
import { Field } from "./Field";
import { ProjectCard } from "./ProjectCard";

export function ProjectEditor({ lang }: { lang: Locale }) {
  const t = getPortalText(lang).projects;
  const accepted = useProjects().filter((p) => p.status === "accepted");
  const [picked, setPicked] = useState("");
  const project = accepted.find((p) => p.id === picked) ?? accepted[0];
  if (!project) return <p className="muted">{t.none}</p>;
  return (
    <div className="tool form">
      <Field label={t.pick}>
        <select value={project.id} onChange={(e) => setPicked(e.target.value)}>
          {accepted.map((p) => <option key={p.id} value={p.id}>{p.name[lang]}</option>)}
        </select>
      </Field>
      <EditFields key={project.id} project={project} lang={lang} />
      <ProjectCard project={project} lang={lang} />
    </div>
  );
}

function EditFields({ project, lang }: { project: Project; lang: Locale }) {
  const t = getPortalText(lang).projects;
  const [name, setName] = useState(project.name[lang]);
  const [goal, setGoal] = useState(project.goal[lang]);
  const [update, setUpdate] = useState("");
  const [state, setState] = useState<"edit" | "error" | "saved">("edit");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next = { name: name.trim(), goal: goal.trim(), update: update.trim() };
    if (!next.name || !next.goal) return setState("error");
    editProject(project.id, {
      name: next.name === project.name[lang] ? undefined : next.name,
      goal: next.goal === project.goal[lang] ? undefined : next.goal,
      update: next.update || undefined,
    });
    setUpdate("");
    setState("saved");
  };
  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field label={t.name}>
        <input dir="auto" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
      </Field>
      <Field label={t.goal} error={state === "error" ? t.needBoth : undefined}>
        <textarea dir="auto" rows={3} maxLength={400} value={goal} onChange={(e) => setGoal(e.target.value)} />
      </Field>
      <Field label={t.update}>
        <textarea dir="auto" rows={2} maxLength={400} value={update} onChange={(e) => setUpdate(e.target.value)} />
      </Field>
      <button type="submit" className="btn btn-primary">{t.save}</button>
      <p role="status" className="saved">{state === "saved" && t.saved}</p>
    </form>
  );
}
