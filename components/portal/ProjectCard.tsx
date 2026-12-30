import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Project } from "@/lib/projects";
import { isOpen } from "@/lib/review";
import { BossMessage } from "./BossMessage";
import { ProjectChanges } from "./ProjectChanges";
import { ProjectUpdates } from "./ProjectUpdates";
import { SentDates } from "./SentDates";

export function ProjectCard({ project, showSubmitter, mine, lang }: { project: Project; showSubmitter?: boolean; mine?: boolean; lang: Locale }) {
  const t = getPortalText(lang).projects;
  return (
    <article className={`project project-${project.status}`}>
      <h3 dir="auto">{project.name}</h3>
      <p dir="auto">{project.goal}</p>
      {showSubmitter && <p className="muted">{t.submitter} <bdi>{project.submittedBy}</bdi></p>}
      <BossMessage status={project.status} message={project.message} lang={lang} />
      <ProjectUpdates updates={project.updates} lang={lang} />
      <SentDates sentAt={project.sentAt} editedAt={project.editedAt} lang={lang} />
      {mine && isOpen(project.status) && <ProjectChanges key={project.version} project={project} lang={lang} />}
    </article>
  );
}
