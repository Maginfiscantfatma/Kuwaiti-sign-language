"use client";
import { getHomeText } from "@/lib/homeText";
import type { Locale } from "@/lib/i18n";
import { markRead, useNotices } from "@/lib/notices";
import { Loaded } from "./Loaded";
import { NoticeItem } from "./NoticeItem";
import { useSignedIn } from "./SessionGate";

const SHOWN = 5;

/** The manager’s answers to you. */
export function Replies({ lang }: { lang: Locale }) {
  const citizen = useSignedIn();
  const saved = useNotices(citizen);
  const t = getHomeText(lang);
  return (
    <section id="replies" className="home-panel">
      <h2>{t.replies}</h2>
      <Loaded from={saved} lang={lang}>
        {(notices) => (
          <>
            {notices.length === 0 && <p className="muted">{t.noReplies}</p>}
            <ul className="notice-list">
              {/* New replies always show, however many there are. */}
              {notices.filter((n, i) => i < SHOWN || n.isNew).map((n) => (
                <li key={n.key}><NoticeItem notice={n} lang={lang} /></li>
              ))}
            </ul>
            {notices.some((n) => n.isNew) && (
              <button type="button" className="btn" onClick={() => markRead(citizen.id, notices)}>{t.markRead}</button>
            )}
          </>
        )}
      </Loaded>
    </section>
  );
}
