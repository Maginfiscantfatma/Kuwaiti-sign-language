"use client";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useProjects } from "@/lib/projects";
import { useAllRequests } from "@/lib/requests";
import { useAllAttempts } from "@/lib/results";
import { topicChoice, TOPICS, viewChoice, VIEWS } from "@/lib/reviewChoice";
import { Loaded } from "../portal/Loaded";
import { useSignedIn } from "../portal/SessionGate";
import { ChoiceBar } from "./ChoiceBar";
import { PrintBar } from "./PrintBar";
import { ProjectsReview } from "./ProjectsReview";
import { RequestsReview } from "./RequestsReview";
import { ResultsReview } from "./ResultsReview";

/** The manager's page: everyone's requests, test results and projects, as a list, a table or a diagram. */
export function ReviewBoard({ lang }: { lang: Locale }) {
  const { id } = useSignedIn();
  const t = getPortalText(lang).review;
  const topic = topicChoice.use() ?? "requests";
  const view = viewChoice.use() ?? "list";
  const requests = useAllRequests(id);
  const attempts = useAllAttempts(id);
  const projects = useProjects(id);
  const [news, setNews] = useState("");
  const newsRef = useRef<HTMLParagraphElement>(null);

  // The buttons disappear after a decision, so the result is announced here.
  const announce = (text: string) => {
    setNews(text);
    if (text) requestAnimationFrame(() => newsRef.current?.focus());
  };
  return (
    <div className="tool">
      <div className="review-choices">
        <ChoiceBar label={t.pickTopic} options={TOPICS} names={t.topics} value={topic} onPick={(x) => { announce(""); topicChoice.set(x); }} />
        <ChoiceBar label={t.pickView} options={VIEWS} names={t.views} value={view} onPick={viewChoice.set} />
      </div>
      <PrintBar subject={t.topics[topic]} ready={Boolean({ requests, results: attempts, projects }[topic].data)} lang={lang} />
      <p ref={newsRef} tabIndex={-1} role="status" className="saved review-news">{news}</p>
      {topic === "requests" && (
        <Loaded from={requests} lang={lang}>{(all) => <RequestsReview requests={all} view={view} onNews={announce} lang={lang} />}</Loaded>
      )}
      {topic === "results" && (
        <Loaded from={attempts} lang={lang}>{(all) => <ResultsReview attempts={all} view={view} lang={lang} />}</Loaded>
      )}
      {topic === "projects" && (
        <Loaded from={projects} lang={lang}>{(all) => <ProjectsReview projects={all} view={view} onNews={announce} lang={lang} />}</Loaded>
      )}
    </div>
  );
}
