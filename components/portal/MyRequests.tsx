"use client";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useMyRequests } from "@/lib/requests";
import { ButtonLink } from "../ButtonLink";
import { Loaded } from "./Loaded";
import { RequestCard } from "./RequestCard";
import { useSignedIn } from "./SessionGate";

/** Every request you sent, newest first. */
export function MyRequests({ lang }: { lang: Locale }) {
  const { id } = useSignedIn();
  const saved = useMyRequests(id);
  const t = getPortalText(lang).myRequests;
  return (
    <Loaded from={saved} lang={lang}>
      {(requests) =>
        requests.length ? (
          <ul className="review-list">
            {requests.map((r) => <li key={r.id}><RequestCard request={r} titled lang={lang} /></li>)}
          </ul>
        ) : (
          <div className="tool">
            <p>{t.empty}</p>
            <ButtonLink href={`/${lang}/agencies`} variant="primary">{t.choose}</ButtonLink>
          </div>
        )
      }
    </Loaded>
  );
}
