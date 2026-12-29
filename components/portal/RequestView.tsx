"use client";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { referenceOf, useRequest } from "@/lib/requests";
import { AnswerView } from "./AnswerView";
import { useSignedIn } from "./SessionGate";

export function RequestView({ agencyId, itemId, label, lang }: { agencyId: string; itemId: string; label: string; lang: Locale }) {
  const { id } = useSignedIn();
  const { request, send } = useRequest(id, `${agencyId}:${itemId}`);
  const t = getPortalText(lang).request;
  return (
    <AnswerView clipKey={`answer:${agencyId}:${itemId}`} label={label} heading={t.status} lang={lang}>
      <p className="answer-main" role="status">{t.states[request?.status ?? "none"]}</p>
      {request?.message && <p><strong>{t.message}</strong> <bdi>{request.message[lang]}</bdi></p>}
      {request && <p className="muted">{t.reference}: <bdi>{referenceOf(request)}</bdi></p>}
      {(!request || request.status === "rejected") && (
        <button type="button" className="btn btn-primary" onClick={send}>{request ? t.sendAgain : t.send}</button>
      )}
    </AnswerView>
  );
}
