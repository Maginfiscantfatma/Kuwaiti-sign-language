import { inkOn } from "@/lib/charts";
import { num } from "@/lib/i18n";
import { percent } from "@/lib/percent";
import { getChartText } from "@/lib/chartText";
import { Icon } from "../Icon";
import type { PlotProps } from "./ChartCard";

/** Every part with its colour, icon, name and number. Choosing one shows its dates. */
export function ChartLegend({ slices, kind, picked, lit, onPick, onPoint, lang }: PlotProps & { picked: string | null }) {
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  return (
    <>
      <ul className="legend">
        {slices.map((s) => (
          <li key={s.key}>
            <button
              type="button"
              aria-pressed={s.key === picked}
              className={lit === s.key ? "is-lit" : undefined}
              onClick={() => onPick(s.key)}
              onPointerEnter={() => onPoint(s.key)}
              onPointerLeave={() => onPoint(null)}
            >
              <span className="legend-icon" style={{ background: s.color, color: inkOn(s.color) }}><Icon name={s.icon} /></span>
              <span className="legend-name">{s.name}</span>
              <strong>{s.text}</strong>
              {kind === "count" && total > 0 && <span className="muted">{percent(Math.round((s.value / total) * 100), lang)}</span>}
            </button>
          </li>
        ))}
      </ul>
      {kind === "count" && <p className="legend-total">{getChartText(lang).total}: <strong>{num(total, lang)}</strong></p>}
    </>
  );
}
