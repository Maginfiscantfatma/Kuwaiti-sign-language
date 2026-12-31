"use client";
import { formatMoment } from "@/lib/dates";
import { getHomeText } from "@/lib/homeText";
import type { Locale } from "@/lib/i18n";
import { requestNames, useMyRequests } from "@/lib/requests";
import { ButtonLink } from "../ButtonLink";
import { Loaded } from "../portal/Loaded";
import { useSignedIn } from "../portal/SessionGate";
import { StatusTag } from "../portal/StatusTag";

const SHOWN = 5;

/** The last requests you sent, with their status. */
export function RecentRequests({ lang }: { lang: Locale }) {
  const saved = useMyRequests(useSignedIn().id);
  const t = getHomeText(lang);
  return (
    <section className="home-panel">
      <h2>{t.requests}</h2>
      <Loaded from={saved} lang={lang}>
        {(requests) =>
          requests.length ? (
            <ul className="request-rows">
              {requests.slice(0, SHOWN).map((r) => {
                const { item, agency } = requestNames(r, lang);
                return (
                  <li key={r.id}>
                    <div><strong>{item}</strong><p className="muted">{agency}<br />{formatMoment(r.sentAt, lang)}</p></div>
                    <StatusTag status={r.status} lang={lang} />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="muted">{t.noRequests}</p>
          )
        }
      </Loaded>
      <ButtonLink href={`/${lang}/requests`}>{t.allRequests}</ButtonLink>
    </section>
  );
}
