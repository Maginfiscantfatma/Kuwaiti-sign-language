"use client";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useRequest } from "@/lib/requests";
import { AnswerView } from "./AnswerView";
import { useSignedIn } from "./SessionGate";

export function RequestView({ agencyId, itemId, label, lang }: { agencyId: string; itemId: string; label: string; lang: Locale }) {
  const { id } = useSignedIn();
  const { status, reference, send } = useRequest(id, `${agencyId}:${itemId}`);
  const t = getPortalText(lang).request;
  return (
    <AnswerView clipKey={`answer:${agencyId}:${itemId}`} label={label} heading={t.status} lang={lang}>
      <p className="answer-main" role="status">{t.states[status]}</p>
      {status === "none" ? (
        <button type="button" className="btn btn-primary" onClick={send}>{t.send}</button>
      ) : (
        <p className="muted">{t.reference}: <bdi>{reference}</bdi></p>
      )}
    </AnswerView>
  );
}
