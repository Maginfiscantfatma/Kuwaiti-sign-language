import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Field } from "./Field";

type Props = { name: string; goal: string; onName: (v: string) => void; onGoal: (v: string) => void; error?: string; lang: Locale };

/** The name and goal of a project, for sending and for editing. */
export function ProjectFields({ name, goal, onName, onGoal, error, lang }: Props) {
  const t = getPortalText(lang).projects;
  return (
    <>
      <Field label={t.name}>
        <input dir="auto" maxLength={80} value={name} onChange={(e) => onName(e.target.value)} />
      </Field>
      <Field label={t.goal} error={error}>
        <textarea dir="auto" rows={4} maxLength={400} value={goal} onChange={(e) => onGoal(e.target.value)} />
      </Field>
    </>
  );
}
