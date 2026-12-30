import { findLevel, levelNumber, levels } from "@/data/levels";
import { formatMoment } from "@/lib/dates";
import { num, type Locale } from "@/lib/i18n";
import { percent } from "@/lib/percent";
import { getPortalText } from "@/lib/portalText";
import { bestScore, PASS, type PersonAttempt } from "@/lib/results";
import type { View } from "@/lib/reviewChoice";
import { BarChart } from "./BarChart";
import { ReviewTable } from "./ReviewTable";
import { SenderLine } from "./SenderLine";

/** Everyone's test results, for the manager: by person, one by one, or as averages. */
export function ResultsReview({ attempts, view, lang }: { attempts: PersonAttempt[]; view: View; lang: Locale }) {
  const { review: t, results: r } = getPortalText(lang);
  if (!attempts.length) return <p className="muted">{t.noResults}</p>;
  const levelName = (id: number) => `${num(levelNumber(id), lang)}. ${findLevel(id)?.name[lang]}`;
  const outcome = (score: number) => (score >= PASS ? `✓ ${r.passed}` : `✕ ${r.failed}`);

  if (view === "diagram") {
    const bars = levels.map(({ id }) => {
      const taken = attempts.filter((a) => a.level === id);
      const passed = taken.filter((a) => a.score >= PASS).length;
      const average = taken.length ? Math.round(taken.reduce((sum, a) => sum + a.score, 0) / taken.length) : 0;
      return {
        key: id,
        label: levelName(id),
        value: average,
        text: taken.length ? percent(average, lang) : t.notTaken,
        tip: t.testsTip(num(taken.length, lang), num(passed, lang)),
      };
    });
    return <BarChart title={t.averages} note={r.passLine(percent(PASS, lang))} bars={bars} max={100} />;
  }

  if (view === "table") {
    return (
      <ReviewTable
        caption={t.topics.results}
        columns={[t.sender, r.columns.level, r.columns.score, r.columns.date, r.columns.state]}
        rows={attempts.toReversed().map((a) => ({
          id: a.id,
          cells: [
            <SenderLine key="s" from={a.from} number={a.citizenId} lang={lang} />,
            levelName(a.level), percent(a.score, lang), formatMoment(a.at, lang), outcome(a.score),
          ],
        }))}
        lang={lang}
      />
    );
  }

  const people = [...new Set(attempts.toReversed().map((a) => a.citizenId))];
  return (
    <ul className="review-list">
      {people.map((id) => {
        const own = attempts.filter((a) => a.citizenId === id);
        return (
          <li key={id}>
            <article className="review-card">
              <SenderLine from={own[0].from} number={id} lang={lang} />
              <p className="muted">{t.taken(num(own.length, lang))}</p>
              <h3>{t.best}</h3>
              <ul className="best-list">
                {levels.map((level) => {
                  const best = bestScore(own, level.id);
                  return best !== null && <li key={level.id}><span>{levelName(level.id)}</span> <strong>{percent(best, lang)}</strong> <span className="muted">{outcome(best)}</span></li>;
                })}
              </ul>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
