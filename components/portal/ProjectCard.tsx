import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project, lang }: { project: Project; lang: Locale }) {
  const t = getPortalText(lang).projects;
  return (
    <article className={`project project-${project.status}`}>
      <h3 dir="auto">{project.name[lang]}</h3>
      <p dir="auto">{project.goal[lang]}</p>
      {project.reason && <p><strong>{t.reason}</strong> {project.reason[lang]}</p>}
      {project.updates.length > 0 && (
        <>
          <h4>{t.updates}</h4>
          <ul>{project.updates.map((u, i) => <li key={i} dir="auto">{u[lang]}</li>)}</ul>
        </>
      )}
    </article>
  );
}
