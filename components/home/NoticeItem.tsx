import { formatMoment } from "@/lib/dates";
import { getHomeText } from "@/lib/homeText";
import type { Locale } from "@/lib/i18n";
import type { Notice } from "@/lib/notices";
import { requestNames } from "@/lib/requests";
import { BossMessage } from "../portal/BossMessage";
import { StatusTag } from "../portal/StatusTag";

/** One reply, or one thing waiting for the manager. */
export function NoticeItem({ notice, forBoss, lang }: { notice: Notice; forBoss: boolean; lang: Locale }) {
  const t = getHomeText(lang);
  const { sent, status, isNew } = notice;
  const names = notice.kind === "request" ? requestNames(notice.sent, lang) : { item: notice.sent.name, agency: t.project };
  return (
    <article className={`notice-item${isNew && !forBoss ? " is-new" : ""}`}>
      <h3><bdi>{names.item}</bdi></h3>
      <p className="notice-tags">
        <StatusTag status={status} lang={lang} />
        {isNew && !forBoss && <span className="new-tag">{t.isNew}</span>}
      </p>
      <p>{names.agency}</p>
      {forBoss && sent.from && <p>{t.from} <bdi>{sent.from.name}</bdi></p>}
      <BossMessage status={status} message={sent.message} lang={lang} />
      <p className="muted">{formatMoment(sent.sentAt, lang)}</p>
    </article>
  );
}
