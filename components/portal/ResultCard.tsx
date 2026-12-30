import { findLevel, levelAfter } from "@/data/levels";
import type { Locale } from "@/lib/i18n";
import { percent } from "@/lib/percent";
import { getPortalText } from "@/lib/portalText";
import { PASS, type Attempt } from "@/lib/results";
import { ButtonLink } from "../ButtonLink";
import { ResultFace } from "./ResultFace";

type Props = { attempt: Attempt; onStart: (level: number) => void; lang: Locale };

/** The latest score, the reaction, and what the citizen may do next. */
export function ResultCard({ attempt, onStart, lang }: Props) {
  const t = getPortalText(lang).results;
  const passed = attempt.score >= PASS;
  const next = levelAfter(attempt.level);
  return (
    <section className={`result-card ${passed ? "result-pass" : "result-fail"}`}>
      <ResultFace passed={passed} label={passed ? t.happy : t.sad} />
      <div role="status">
        <h2>{t.latest(findLevel(attempt.level)?.name[lang] ?? "")}</h2>
        <p className="result-score">{percent(attempt.score, lang)}</p>
        <p>{passed ? (next ? t.pass : t.passLast) : t.fail}</p>
      </div>
      <div className="actions">
        {passed && next && (
          <button type="button" className="btn btn-primary" onClick={() => onStart(next.id)}>{t.nextLevel}</button>
        )}
        <button type="button" className={`btn ${passed ? "btn-plain" : "btn-primary"}`} onClick={() => onStart(attempt.level)}>{t.retry}</button>
        {!passed && <ButtonLink href={`/${lang}/agencies/deaf-reference/levels`}>{t.review}</ButtonLink>}
      </div>
    </section>
  );
}
