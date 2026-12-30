import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { ProjectStatus } from "@/lib/projects";

/** What the boss wrote. An acceptance without a message shows the standard one. */
export function BossMessage({ status, message, lang }: { status: ProjectStatus; message: string | null; lang: Locale }) {
  const { projects: t, review } = getPortalText(lang);
  if (status === "review" || (status === "withdrawn" && !message)) return null;
  return (
    <p>
      <strong>{status === "rejected" ? t.reason : t.message}</strong> <bdi>{message ?? review.standard}</bdi>
    </p>
  );
}
