import { levelNumber, levels } from "@/data/levels";
import { num, type Locale } from "@/lib/i18n";
import { percent } from "@/lib/percent";
import { getPortalText } from "@/lib/portalText";
import { bestScore, PASS, type Attempt } from "@/lib/results";

/** Best score per level, out of 100%, against the pass mark. */
export function ProgressChart({ attempts, lang }: { attempts: Attempt[]; lang: Locale }) {
  const { results: t, levels: l, test } = getPortalText(lang);
  return (
    <figure className="chart">
      <figcaption>{t.chart}</figcaption>
      <div className="chart-rows">
        <div className="chart-pass" aria-hidden="true">
          <span>{t.passLine(percent(PASS, lang))}</span>
        </div>
        <ul>
          {levels.map(({ id, name }) => {
            const best = bestScore(attempts, id);
            const text = best === null ? test.fresh : percent(best, lang);
            return (
              <li key={id} tabIndex={0}>
                <span className="chart-label">{num(levelNumber(id), lang)}. {name[lang]}</span>
                <span className="chart-plot">
                  <span className="chart-bar" style={{ width: `${(best ?? 0) * 0.86}%` }} />
                  <span className={best === null ? "chart-value muted" : "chart-value"}>{text}</span>
                </span>
                <span className="chart-tip" role="tooltip">
                  {l.level(num(levelNumber(id), lang))}: {text}. {t.passLine(percent(PASS, lang))}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </figure>
  );
}
