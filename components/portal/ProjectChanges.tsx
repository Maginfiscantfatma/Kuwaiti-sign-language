"use client";
import { useState } from "react";
import { useSave } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Project } from "@/lib/projects";
import { EditForm } from "./EditForm";
import { ProjectFields } from "./ProjectFields";
import { SaveFailed } from "./SaveFailed";
import { SentActions } from "./SentActions";

/** Edit and Withdraw for your own project. */
export function ProjectChanges({ project, lang }: { project: Project; lang: Locale }) {
  const { save, busy, failed } = useSave("projects");
  const change = (body: object) => save("PATCH", `projects/${project.id}`, { version: project.version, ...body });
  return (
    <>
      <SentActions
        busy={busy}
        onWithdraw={() => change({ status: "withdrawn" })}
        editForm={(close) => <ProjectEdit project={project} busy={busy} onSave={change} onCancel={close} lang={lang} />}
        lang={lang}
      />
      <SaveFailed show={failed} lang={lang} />
    </>
  );
}

type EditProps = { project: Project; busy: boolean; onSave: (body: { name: string; goal: string }) => void; onCancel: () => void; lang: Locale };

function ProjectEdit({ project, onSave, lang, ...form }: EditProps) {
  const [name, setName] = useState(project.name);
  const [goal, setGoal] = useState(project.goal);
  const [error, setError] = useState(false);
  const save = () => (name.trim() && goal.trim() ? onSave({ name, goal }) : setError(true));
  return (
    <EditForm {...form} decided={project.status !== "review"} onSave={save} lang={lang}>
      <ProjectFields name={name} goal={goal} onName={setName} onGoal={setGoal} error={error ? getPortalText(lang).projects.needBoth : undefined} lang={lang} />
    </EditForm>
  );
}
