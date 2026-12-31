"use client";
import { useState } from "react";
import type { Chart, Colored } from "@/lib/charts";
import { inkOn } from "@/lib/charts";
import { getChartText } from "@/lib/chartText";
import { formatMoment } from "@/lib/dates";
import { num, type Locale } from "@/lib/i18n";
import { Icon } from "../Icon";

const STEP = 6;
type Props = { slices: Colored[]; picked?: Colored; dated: Chart["dated"]; onAll: () => void; lang: Locale };

/** When each request was sent or each test was taken, for the chosen part or for all. */
export function ChartDates({ slices, picked, dated, onAll, lang }: Props) {
  const [shown, setShown] = useState(STEP);
  const t = getChartText(lang);
  const rows = (picked ? [picked] : slices)
    .flatMap((s) => s.entries.map((entry) => ({ s, entry })))
    .sort((a, b) => b.entry.at - a.entry.at);
  const left = rows.length - shown;
  return (
    <div className="chart-dates">
      <header>
        <h3 role="status">{picked ? t.datesOf(picked.name) : t.allDates}</h3>
        {picked ? <button type="button" className="btn btn-plain" onClick={onAll}>{t.showAll}</button> : <p className="muted">{t.hint}</p>}
      </header>
      {rows.length === 0 && <p className="muted">{t.noDates}</p>}
      <ul>
        {rows.map(({ s, entry }, i) => (
          // The paper has them all.
          <li className={i < shown ? undefined : "only-print"} key={`${s.key} ${entry.id} ${entry.who}`}>
            <span className="legend-icon" style={{ background: s.color, color: inkOn(s.color) }}><Icon name={s.icon} /></span>
            <div>
              <strong><bdi>{entry.title}</bdi></strong>
              {entry.who && <p>{t.from} <bdi>{entry.who}</bdi></p>}
              <p className="muted">{t[dated]} <time dateTime={new Date(entry.at).toISOString()}>{formatMoment(entry.at, lang)}</time></p>
            </div>
            <span className="chart-state">{entry.state}</span>
          </li>
        ))}
      </ul>
      {left > 0 && <button type="button" className="btn btn-plain" onClick={() => setShown(shown + STEP * 2)}>{t.more(num(left, lang))}</button>}
    </div>
  );
}
