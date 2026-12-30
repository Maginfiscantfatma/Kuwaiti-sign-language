import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { ProjectStatus } from "@/lib/projects";

/** A short status, in words and color. */
export function StatusTag({ status, lang }: { status: ProjectStatus; lang: Locale }) {
  return <span className={`status status-${status}`}>{getPortalText(lang).sent.states[status]}</span>;
}
