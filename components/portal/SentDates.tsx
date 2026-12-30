import { formatMoment } from "@/lib/dates";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

/** When it was sent, and when it was last edited. */
export function SentDates({ sentAt, editedAt, lang }: { sentAt: number; editedAt: number | null; lang: Locale }) {
  const t = getPortalText(lang).sent;
  return (
    <p className="muted">
      {t.sentAt} {formatMoment(sentAt, lang)}
      {editedAt && <><br />{t.editedAt} {formatMoment(editedAt, lang)}</>}
    </p>
  );
}
