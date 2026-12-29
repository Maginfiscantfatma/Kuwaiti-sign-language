import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Project } from "@/lib/projects";
import { BossMessage } from "./BossMessage";
import { ProjectUpdates } from "./ProjectUpdates";

export function ProjectCard({ project, showSubmitter, lang }: { project: Project; showSubmitter?: boolean; lang: Locale }) {
  const t = getPortalText(lang).projects;
  return (
    <article className={`project project-${project.status}`}>
      <h3 dir="auto">{project.name}</h3>
      <p dir="auto">{project.goal}</p>
      {showSubmitter && <p className="muted">{t.submitter} <bdi>{project.submittedBy}</bdi></p>}
      <BossMessage status={project.status} message={project.message} lang={lang} />
      <ProjectUpdates updates={project.updates} lang={lang} />
    </article>
  );
}
