"use client";
import { useState } from "react";
import { agencies } from "@/data/agencies";
import { formatMoment } from "@/lib/dates";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { referenceOf, requestNames, type SentRequest } from "@/lib/requests";
import type { View } from "@/lib/reviewChoice";
import { SaveFailed } from "../portal/SaveFailed";
import { StatusTag } from "../portal/StatusTag";
import { BarChart } from "./BarChart";
import { DecisionForm } from "./DecisionForm";
import { ReviewCard } from "./ReviewCard";
import { ReviewTable } from "./ReviewTable";
import { SenderLine } from "./SenderLine";
import { StatusChart } from "./StatusChart";
import { StatusFilter, type Shown } from "./StatusFilter";
import { useDecide } from "./useDecide";

const STATUSES: SentRequest["status"][] = ["review", "accepted", "rejected", "withdrawn"];
type Props = { requests: SentRequest[]; view: View; onNews: (news: string) => void; lang: Locale };

/** Everyone's requests, for the manager. */
export function RequestsReview({ requests, view, onNews, lang }: Props) {
  const { review: t, request: r } = getPortalText(lang);
  const [shown, setShown] = useState<Shown>("all");
  const { change, busy, failed } = useDecide("requests", onNews);
  if (!requests.length) return <p className="muted">{t.empty}</p>;

  if (view === "diagram") {
    const byAgency = agencies
      .map(({ id, name }) => {
        const own = requests.filter((x) => x.key.startsWith(`${id}:`));
        const waiting = own.filter((x) => x.status === "review").length;
        return { key: id, label: name[lang], value: own.length, text: num(own.length, lang), tip: t.waitingTip(num(waiting, lang)) };
      })
      .filter((bar) => bar.value > 0)
      .sort((a, b) => b.value - a.value);
    return (
      <div className="charts">
        <StatusChart title={t.byStatus} statuses={STATUSES} items={requests} lang={lang} />
        <BarChart title={t.byAgency} bars={byAgency} />
      </div>
    );
  }

  const list = requests.filter((x) => shown === "all" || x.status === shown);
  const card = (x: SentRequest) => {
    const { agency, item } = requestNames(x, lang);
    return (
      <ReviewCard title={item} sender={x.citizenId} sent={x} lang={lang}>
        <p>{agency}</p>
        <p className="muted">{r.reference}: <bdi>{referenceOf(x)}</bdi></p>
        <p dir="auto" className={x.details ? "sent-text" : "muted"}>{x.details || t.noDetails}</p>
        {x.status === "review" && (
          <DecisionForm busy={busy} onDecide={(status, message) => change(x, { status, message }, t[status](item))} lang={lang} />
        )}
      </ReviewCard>
    );
  };
  return (
    <>
      <StatusFilter statuses={STATUSES} items={requests} value={shown} onPick={setShown} lang={lang} />
      <SaveFailed show={failed} lang={lang} />
      {!list.length && <p className="muted">{t.nothing}</p>}
      {view === "list" && <ul className="review-list">{list.map((x) => <li key={`${x.id} ${x.version}`}>{card(x)}</li>)}</ul>}
      {view === "table" && list.length > 0 && (
        <ReviewTable
          caption={t.topics.requests}
          columns={[r.reference, t.sender, t.request, t.agency, t.date, t.status]}
          rows={list.map((x) => {
            const { agency, item } = requestNames(x, lang);
            return {
              id: x.id,
              name: referenceOf(x),
              cells: [
                <bdi key="n">{referenceOf(x)}</bdi>,
                <SenderLine key="s" from={x.from} number={x.citizenId} lang={lang} />,
                item, agency, formatMoment(x.sentAt, lang),
                <StatusTag key="t" status={x.status} lang={lang} />,
              ],
              more: card(x),
            };
          })}
          lang={lang}
        />
      )}
    </>
  );
}
