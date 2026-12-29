import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Project } from "@/lib/projects";

export function ProjectUpdates({ updates, lang }: { updates: Project["updates"]; lang: Locale }) {
  if (!updates.length) return null;
  return (
    <>
      <h4>{getPortalText(lang).projects.updates}</h4>
      <ul className="project-updates">{updates.map(({ id, note }) => <li key={id} dir="auto">{note}</li>)}</ul>
    </>
  );
}
