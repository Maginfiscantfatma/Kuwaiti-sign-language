"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useProjects, type Project } from "@/lib/projects";
import { Field } from "./Field";
import { Loaded } from "./Loaded";
import { ProjectCard } from "./ProjectCard";
import { useSignedIn } from "./SessionGate";
import { UpdateForm } from "./UpdateForm";

/** Adds updates to the citizen's own accepted projects. The name and goal stay as the boss approved them. */
export function ProjectEditor({ lang }: { lang: Locale }) {
  const { id } = useSignedIn();
  const saved = useProjects(id);
  return (
    <Loaded from={saved} lang={lang}>
      {(projects) => (
        <PickAndUpdate accepted={projects.filter((p) => p.submittedBy === id && p.status === "accepted")} lang={lang} />
      )}
    </Loaded>
  );
}

function PickAndUpdate({ accepted, lang }: { accepted: Project[]; lang: Locale }) {
  const t = getPortalText(lang).projects;
  const [picked, setPicked] = useState("");
  const project = accepted.find((p) => String(p.id) === picked) ?? accepted[0];
  if (!project) return <p className="muted">{t.noAccepted}</p>;
  return (
    <div className="tool form">
      <Field label={t.pick}>
        <select value={project.id} onChange={(e) => setPicked(e.target.value)}>
          {accepted.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </Field>
      <UpdateForm key={project.id} projectId={project.id} lang={lang} />
      <ProjectCard project={project} lang={lang} />
    </div>
  );
}
