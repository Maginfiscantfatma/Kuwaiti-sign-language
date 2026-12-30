"use client";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useMyRequests } from "@/lib/requests";
import { AnswerView } from "./AnswerView";
import { Loaded } from "./Loaded";
import { RequestCard } from "./RequestCard";
import { RequestForm } from "./RequestForm";
import { useSignedIn } from "./SessionGate";

/** One kind of request: your latest one, and the form when none is waiting. */
export function RequestView({ agencyId, itemId, label, lang }: { agencyId: string; itemId: string; label: string; lang: Locale }) {
  const { id } = useSignedIn();
  const saved = useMyRequests(id);
  const key = `${agencyId}:${itemId}`;
  const t = getPortalText(lang).request;
  return (
    <Loaded from={saved} lang={lang}>
      {(requests) => {
        const request = requests.find((r) => r.key === key);
        const state = request?.status ?? "none";
        return (
          <AnswerView clipKey={`answer:${key}`} label={label} text={getPortalText("ar").request.states[state]} heading={t.status} lang={lang}>
            {request ? <RequestCard key={request.id} request={request} lang={lang} /> : <p className="answer-main" role="status">{t.states.none}</p>}
            {state !== "review" && <RequestForm key={request?.id ?? 0} requestKey={key} again={Boolean(request)} lang={lang} />}
          </AnswerView>
        );
      }}
    </Loaded>
  );
}
