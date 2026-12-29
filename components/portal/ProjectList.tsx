"use client";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useProjects, type ProjectStatus } from "@/lib/projects";
import { isManager } from "@/lib/session";
import { ProjectCard } from "./ProjectCard";
import { useSignedIn } from "./SessionGate";

/** Projects grouped by status. The boss sees them all, everyone else sees their own. */
export function ProjectList({ statuses, lang }: { statuses: ProjectStatus[]; lang: Locale }) {
  const citizen = useSignedIn();
  const all = isManager(citizen);
  const projects = useProjects().filter((p) => all || p.submittedBy === citizen.id);
  const t = getPortalText(lang).projects;
  return (
    <div className="tool">
      {statuses.map((status) => {
        const group = projects.filter((p) => p.status === status);
        return (
          <section key={status}>
            <h2>{t.states[status]}</h2>
            {group.length === 0 && <p className="muted">{t.none}</p>}
            <ul className="project-list">
              {group.map((p) => <li key={p.id}><ProjectCard project={p} showSubmitter={all} lang={lang} /></li>)}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
