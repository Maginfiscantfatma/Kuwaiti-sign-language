"use client";
import { useState } from "react";
import { sentEntry, statusChart } from "@/lib/chartData";
import { formatMoment } from "@/lib/dates";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Project, ProjectStatus } from "@/lib/projects";
import type { View } from "@/lib/reviewChoice";
import { ChartGroup } from "../charts/ChartGroup";
import { ProjectUpdates } from "../portal/ProjectUpdates";
import { SaveFailed } from "../portal/SaveFailed";
import { StatusTag } from "../portal/StatusTag";
import { DecisionForm } from "./DecisionForm";
import { ReviewCard } from "./ReviewCard";
import { ReviewTable } from "./ReviewTable";
import { SenderLine } from "./SenderLine";
import { StatusFilter, type Shown } from "./StatusFilter";
import { useDecide } from "./useDecide";

const STATUSES: ProjectStatus[] = ["review", "accepted", "rejected", "done", "withdrawn"];
type Props = { projects: Project[]; view: View; onNews: (news: string) => void; lang: Locale };

/** Everyone's projects, for the manager. */
export function ProjectsReview({ projects, view, onNews, lang }: Props) {
  const { review: t, projects: p } = getPortalText(lang);
  const [shown, setShown] = useState<Shown>("all");
  const { change, busy, failed } = useDecide("projects", onNews);
  if (!projects.length) return <p className="muted">{t.empty}</p>;
  if (view === "diagram") {
    const entry = (x: Project) => sentEntry(x, x.name, x.submittedBy, lang);
    return <ChartGroup charts={[statusChart("project-status", t.projectsByStatus, STATUSES, projects, entry, lang)]} lang={lang} />;
  }

  const list = projects.filter((x) => shown === "all" || x.status === shown);
  const card = (x: Project) => (
    <ReviewCard title={x.name} sender={x.submittedBy} sent={x} lang={lang}>
      <p dir="auto" className="sent-text">{x.goal}</p>
      <ProjectUpdates updates={x.updates} lang={lang} />
      {x.status === "review" && (
        <DecisionForm busy={busy} onDecide={(status, message) => change(x, { status, message }, t[status](x.name))} lang={lang} />
      )}
      {x.status === "accepted" && (
        <div className="actions">
          <button type="button" className="btn btn-plain" disabled={busy} onClick={() => change(x, { status: "done" }, t.finished(x.name))}>{t.finish}</button>
        </div>
      )}
    </ReviewCard>
  );
  return (
    <>
      <StatusFilter statuses={STATUSES} items={projects} value={shown} onPick={setShown} lang={lang} />
      <SaveFailed show={failed} lang={lang} />
      {!list.length && <p className="muted">{t.nothing}</p>}
      {view === "list" && <ul className="review-list">{list.map((x) => <li key={`${x.id} ${x.version}`}>{card(x)}</li>)}</ul>}
      {view === "table" && list.length > 0 && (
        <ReviewTable
          caption={t.topics.projects}
          columns={[p.name, t.sender, t.date, t.status]}
          rows={list.map((x) => ({
            id: x.id,
            name: x.name,
            cells: [
              <bdi key="n">{x.name}</bdi>,
              <SenderLine key="s" from={x.from} number={x.submittedBy} lang={lang} />,
              formatMoment(x.sentAt, lang),
              <StatusTag key="t" status={x.status} lang={lang} />,
            ],
            more: card(x),
          }))}
          lang={lang}
        />
      )}
    </>
  );
}
