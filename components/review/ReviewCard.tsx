import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { ProjectStatus } from "@/lib/projects";
import type { Sent } from "@/lib/review";
import { BossMessage } from "../portal/BossMessage";
import { SentDates } from "../portal/SentDates";
import { StatusTag } from "../portal/StatusTag";
import { SenderLine } from "./SenderLine";

type Props = { title: string; sender: string; sent: Sent & { status: ProjectStatus }; lang: Locale; children: ReactNode };

/** One request or project, with who sent it and what the manager can do. */
export function ReviewCard({ title, sender, sent, lang, children }: Props) {
  return (
    <article className="review-card">
      <h3 dir="auto">{title}</h3>
      <StatusTag status={sent.status} lang={lang} />
      <SenderLine from={sent.from} number={sender} lang={lang} />
      <SentDates sentAt={sent.sentAt} editedAt={sent.editedAt} lang={lang} />
      <BossMessage status={sent.status} message={sent.message} lang={lang} />
      {children}
    </article>
  );
}
