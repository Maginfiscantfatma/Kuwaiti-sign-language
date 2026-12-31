"use client";
import { getHomeText } from "@/lib/homeText";
import type { Locale } from "@/lib/i18n";
import { markRead, useNotices } from "@/lib/notices";
import { ButtonLink } from "../ButtonLink";
import { Loaded } from "../portal/Loaded";
import { useSignedIn } from "../portal/SessionGate";
import { NoticeItem } from "./NoticeItem";

const SHOWN = 5;

/** The manager's answers to you. The manager sees what is waiting for an answer. */
export function Replies({ lang }: { lang: Locale }) {
  const citizen = useSignedIn();
  const { id, boss } = citizen;
  const saved = useNotices(citizen);
  const t = getHomeText(lang);
  return (
    <section id="replies" className="home-panel">
      <h2>{boss ? t.waiting : t.replies}</h2>
      <Loaded from={saved} lang={lang}>
        {(notices) => (
          <>
            {notices.length === 0 && <p className="muted">{boss ? t.noWaiting : t.noReplies}</p>}
            <ul className="notice-list">
              {/* New replies always show, however many there are. */}
              {notices.filter((n, i) => i < SHOWN || (n.isNew && !boss)).map((n) => (
                <li key={n.key}><NoticeItem notice={n} forBoss={boss} lang={lang} /></li>
              ))}
            </ul>
            {!boss && notices.some((n) => n.isNew) && (
              <button type="button" className="btn" onClick={() => markRead(id, notices)}>{t.markRead}</button>
            )}
          </>
        )}
      </Loaded>
      {boss && <ButtonLink href={`/${lang}/agencies/review`} variant="primary">{t.openReview}</ButtonLink>}
    </section>
  );
}
