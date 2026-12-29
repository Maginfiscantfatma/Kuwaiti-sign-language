import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project, showSubmitter, lang }: { project: Project; showSubmitter?: boolean; lang: Locale }) {
  const t = getPortalText(lang).projects;
  return (
    <article className={`project project-${project.status}`}>
      <h3 dir="auto">{project.name[lang]}</h3>
      <p dir="auto">{project.goal[lang]}</p>
      {showSubmitter && <p className="muted">{t.submitter} <bdi>{project.submittedBy}</bdi></p>}
      {project.message && (
        <p>
          <strong>{project.status === "rejected" ? t.reason : t.message}</strong> <bdi>{project.message[lang]}</bdi>
        </p>
      )}
      {project.updates.length > 0 && (
        <>
          <h4>{t.updates}</h4>
          <ul>{project.updates.map((u, i) => <li key={i} dir="auto">{u[lang]}</li>)}</ul>
        </>
      )}
    </article>
  );
}
