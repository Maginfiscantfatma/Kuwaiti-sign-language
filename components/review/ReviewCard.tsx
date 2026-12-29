import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

type Props = { title: string; submitter: string; sentAt?: number; lang: Locale; children: ReactNode };

const dateFormat = (lang: Locale) =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-KW-u-ca-gregory-nu-arab" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kuwait",
  });

/** One request or project, with who sent it and what the boss can do. */
export function ReviewCard({ title, submitter, sentAt, lang, children }: Props) {
  const t = getPortalText(lang);
  return (
    <li>
      <article className="review-card">
        <h3 dir="auto">{title}</h3>
        <p className="muted">{t.projects.submitter} <bdi>{submitter}</bdi></p>
        {sentAt && <p className="muted">{t.review.sentAt} {dateFormat(lang).format(sentAt)}</p>}
        {children}
      </article>
    </li>
  );
}
