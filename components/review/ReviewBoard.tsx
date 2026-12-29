"use client";
import { useRef, useState } from "react";
import { findAgency, findItem } from "@/data/agencies";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { decideProject, finishProject, useProjects } from "@/lib/projects";
import { decideRequest, referenceOf, useRequests, type SentRequest } from "@/lib/requests";
import { typed, type Decision, type Outcome } from "@/lib/review";
import { useSignedIn } from "../portal/SessionGate";
import { DecisionForm } from "./DecisionForm";
import { ReviewCard } from "./ReviewCard";
import { ReviewSection } from "./ReviewSection";

/** Everything waiting for the boss: requests first, then projects, then accepted projects to finish. */
export function ReviewBoard({ lang }: { lang: Locale }) {
  const { id: bossId } = useSignedIn();
  const text = getPortalText(lang);
  const t = text.review;
  const [news, setNews] = useState("");
  const newsRef = useRef<HTMLParagraphElement>(null);

  const requests = useRequests().filter((r) => r.status === "review");
  const projects = useProjects();
  const waiting = projects.filter((p) => p.status === "review");
  const running = projects.filter((p) => p.status === "accepted");

  // The card disappears after a decision, so the result is announced here instead.
  const announce = (message: string) => {
    setNews(message);
    requestAnimationFrame(() => newsRef.current?.focus());
  };
  const decide = (save: (decision: Decision) => void, name: string) => (status: Outcome, message: string) => {
    save({ status, message: message ? typed(message) : t.standard, reviewedBy: bossId });
    announce(t[status](name));
  };
  const nameOf = ({ key }: SentRequest) => {
    const [agencyId, itemId] = key.split(":");
    const agency = findAgency(agencyId);
    return { agency: agency?.name[lang], item: (agency && findItem(agency, itemId))?.label[lang] ?? key };
  };

  return (
    <div className="tool">
      <p ref={newsRef} tabIndex={-1} role="status" className="saved review-news">{news}</p>

      <ReviewSection title={t.requests(num(requests.length, lang))} empty={requests.length ? undefined : t.nothing}>
        {requests.map((r) => {
          const { agency, item } = nameOf(r);
          return (
            <ReviewCard key={r.id} title={item} submitter={r.citizenId} sentAt={r.sentAt} lang={lang}>
              <p>{agency}</p>
              <p className="muted">{text.request.reference}: <bdi>{referenceOf(r)}</bdi></p>
              <DecisionForm onDecide={decide((d) => decideRequest(r.id, d), item)} lang={lang} />
            </ReviewCard>
          );
        })}
      </ReviewSection>

      <ReviewSection title={t.projects(num(waiting.length, lang))} empty={waiting.length ? undefined : t.nothing}>
        {waiting.map((p) => (
          <ReviewCard key={p.id} title={p.name[lang]} submitter={p.submittedBy} lang={lang}>
            <p dir="auto">{p.goal[lang]}</p>
            <DecisionForm onDecide={decide((d) => decideProject(p.id, d), p.name[lang])} lang={lang} />
          </ReviewCard>
        ))}
      </ReviewSection>

      <ReviewSection title={t.running(num(running.length, lang))} empty={running.length ? undefined : text.projects.none}>
        {running.map((p) => (
          <ReviewCard key={p.id} title={p.name[lang]} submitter={p.submittedBy} lang={lang}>
            <p dir="auto">{p.goal[lang]}</p>
            {p.updates.length > 0 && (
              <>
                <h4>{text.projects.updates}</h4>
                <ul className="review-updates">{p.updates.map((u, i) => <li key={i} dir="auto">{u[lang]}</li>)}</ul>
              </>
            )}
            <div className="actions">
              <button
                type="button"
                className="btn btn-plain"
                onClick={() => {
                  finishProject(p.id);
                  announce(t.finished(p.name[lang]));
                }}
              >
                {t.finish}
              </button>
            </div>
          </ReviewCard>
        ))}
      </ReviewSection>
    </div>
  );
}
