"use client";
import { useSave } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { referenceOf, useMyRequests } from "@/lib/requests";
import { AnswerView } from "./AnswerView";
import { BossMessage } from "./BossMessage";
import { Loaded } from "./Loaded";
import { SaveFailed } from "./SaveFailed";
import { useSignedIn } from "./SessionGate";

export function RequestView({ agencyId, itemId, label, lang }: { agencyId: string; itemId: string; label: string; lang: Locale }) {
  const { id } = useSignedIn();
  const saved = useMyRequests(id);
  const { save, busy, failed } = useSave("requests");
  const key = `${agencyId}:${itemId}`;
  const t = getPortalText(lang).request;
  return (
    <Loaded from={saved} lang={lang}>
      {(requests) => {
        const request = requests.find((r) => r.key === key);
        const state = request?.status ?? "none";
        return (
          <AnswerView clipKey={`answer:${key}`} label={label} text={getPortalText("ar").request.states[state]} heading={t.status} lang={lang}>
            <p className="answer-main" role="status">{t.states[state]}</p>
            {request && <BossMessage status={request.status} message={request.message} lang={lang} />}
            {request && <p className="muted">{t.reference}: <bdi>{referenceOf(request)}</bdi></p>}
            {(!request || request.status === "rejected") && (
              <button type="button" className="btn btn-primary" disabled={busy} onClick={() => save("POST", "requests", { key })}>
                {request ? t.sendAgain : t.send}
              </button>
            )}
            <SaveFailed show={failed} lang={lang} />
          </AnswerView>
        );
      }}
    </Loaded>
  );
}
