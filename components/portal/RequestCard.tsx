"use client";
import { useState } from "react";
import { useSave } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { referenceOf, requestNames, type SentRequest } from "@/lib/requests";
import { isOpen } from "@/lib/review";
import { BossMessage } from "./BossMessage";
import { DetailsBox } from "./DetailsBox";
import { EditForm } from "./EditForm";
import { SaveFailed } from "./SaveFailed";
import { SentActions } from "./SentActions";
import { SentDates } from "./SentDates";

/** One of your own requests, with its answer and the ways to change it. */
export function RequestCard({ request, titled, lang }: { request: SentRequest; titled?: boolean; lang: Locale }) {
  const t = getPortalText(lang).request;
  const { save, busy, failed } = useSave("requests");
  const change = (body: object) => save("PATCH", `requests/${request.id}`, { version: request.version, ...body });
  const { agency, item } = requestNames(request, lang);
  return (
    <article className="review-card">
      {titled && <h2>{item}</h2>}
      {titled && <p>{agency}</p>}
      <p className="answer-main" role="status">{t.states[request.status]}</p>
      <BossMessage status={request.status} message={request.message} lang={lang} />
      {request.details && <p dir="auto" className="sent-text">{request.details}</p>}
      <p className="muted">{t.reference}: <bdi>{referenceOf(request)}</bdi></p>
      <SentDates sentAt={request.sentAt} editedAt={request.editedAt} lang={lang} />
      {isOpen(request.status) && (
        <SentActions
          key={request.version}
          busy={busy}
          onWithdraw={() => change({ status: "withdrawn" })}
          editForm={(close) => (
            <RequestEdit start={request.details} decided={request.status !== "review"} busy={busy} onSave={(details) => change({ details })} onCancel={close} lang={lang} />
          )}
          lang={lang}
        />
      )}
      <SaveFailed show={failed} lang={lang} />
    </article>
  );
}

type EditProps = { start: string; decided: boolean; busy: boolean; onSave: (details: string) => void; onCancel: () => void; lang: Locale };

function RequestEdit({ start, onSave, lang, ...form }: EditProps) {
  const [details, setDetails] = useState(start);
  return (
    <EditForm {...form} onSave={() => onSave(details)} lang={lang}>
      <DetailsBox value={details} onChange={setDetails} lang={lang} />
    </EditForm>
  );
}
