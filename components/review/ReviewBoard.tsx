"use client";
import { useRef, useState } from "react";
import { findAgency, findItem } from "@/data/agencies";
import { useSave } from "@/lib/api";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useProjects } from "@/lib/projects";
import { referenceOf, useWaitingRequests, type SentRequest } from "@/lib/requests";
import type { Outcome } from "@/lib/review";
import { Loaded } from "../portal/Loaded";
import { ProjectUpdates } from "../portal/ProjectUpdates";
import { SaveFailed } from "../portal/SaveFailed";
import { useSignedIn } from "../portal/SessionGate";
import { DecisionForm } from "./DecisionForm";
import { ReviewCard } from "./ReviewCard";
import { ReviewSection } from "./ReviewSection";

/** Everything waiting for the boss: requests first, then projects, then accepted projects to finish. */
export function ReviewBoard({ lang }: { lang: Locale }) {
  const { id: bossId } = useSignedIn();
  const text = getPortalText(lang);
  const t = text.review;
  const requests = useWaitingRequests(bossId);
  const projects = useProjects(bossId);
  const saveRequest = useSave(bossId, "requests");
  const saveProject = useSave(bossId, "projects");
  const busy = saveRequest.busy || saveProject.busy;
  const [news, setNews] = useState("");
  const newsRef = useRef<HTMLParagraphElement>(null);

  // The card disappears after a decision, so the result is announced here instead.
  const change = async (kind: typeof saveRequest, path: string, body: object, done: string) => {
    setNews("");
    if (!(await kind.save("PATCH", path, body))) return;
    setNews(done);
    requestAnimationFrame(() => newsRef.current?.focus());
  };
  const nameOf = ({ key }: SentRequest) => {
    const [agencyId, itemId] = key.split(":");
    const agency = findAgency(agencyId);
    return { agency: agency?.name[lang], item: (agency && findItem(agency, itemId))?.label[lang] ?? key };
  };

  return (
    <div className="tool">
      <p ref={newsRef} tabIndex={-1} role="status" className="saved review-news">{news}</p>
      <SaveFailed show={saveRequest.failed || saveProject.failed} lang={lang} />

      <Loaded from={requests} lang={lang}>
        {(waiting) => (
          <ReviewSection title={t.requests(num(waiting.length, lang))} empty={waiting.length ? undefined : t.nothing}>
            {waiting.map((r) => {
              const { agency, item } = nameOf(r);
              const decide = (status: Outcome, message: string) =>
                change(saveRequest, `requests/${r.id}`, { status, message }, t[status](item));
              return (
                <ReviewCard key={r.id} title={item} submitter={r.citizenId} sentAt={r.sentAt} lang={lang}>
                  <p>{agency}</p>
                  <p className="muted">{text.request.reference}: <bdi>{referenceOf(r)}</bdi></p>
                  <DecisionForm busy={busy} onDecide={decide} lang={lang} />
                </ReviewCard>
              );
            })}
          </ReviewSection>
        )}
      </Loaded>

      <Loaded from={projects} lang={lang}>
        {(all) => {
          const waiting = all.filter((p) => p.status === "review");
          const running = all.filter((p) => p.status === "accepted");
          return (
            <>
              <ReviewSection title={t.projects(num(waiting.length, lang))} empty={waiting.length ? undefined : t.nothing}>
                {waiting.map((p) => (
                  <ReviewCard key={p.id} title={p.name} submitter={p.submittedBy} lang={lang}>
                    <p dir="auto">{p.goal}</p>
                    <DecisionForm
                      busy={busy}
                      onDecide={(status, message) =>
                        change(saveProject, `projects/${p.id}`, { status, message }, t[status](p.name))
                      }
                      lang={lang}
                    />
                  </ReviewCard>
                ))}
              </ReviewSection>
              <ReviewSection title={t.running(num(running.length, lang))} empty={running.length ? undefined : text.projects.none}>
                {running.map((p) => (
                  <ReviewCard key={p.id} title={p.name} submitter={p.submittedBy} lang={lang}>
                    <p dir="auto">{p.goal}</p>
                    <ProjectUpdates updates={p.updates} lang={lang} />
                    <div className="actions">
                      <button
                        type="button"
                        className="btn btn-plain"
                        disabled={busy}
                        onClick={() => change(saveProject, `projects/${p.id}`, { status: "done" }, t.finished(p.name))}
                      >
                        {t.finish}
                      </button>
                    </div>
                  </ReviewCard>
                ))}
              </ReviewSection>
            </>
          );
        }}
      </Loaded>
    </div>
  );
}
