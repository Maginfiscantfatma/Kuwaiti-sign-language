import { Icon } from "../Icon";
import type { PlotProps } from "./ChartCard";
import { dim } from "./dim";

const R = 42, AROUND = 2 * Math.PI * R;

/** Scores are not parts of one whole, so each one is a circle of its own, out of 100. */
export function RingsPlot({ slices, lit, onPick, onPoint }: PlotProps) {
  return (
    <div className="rings">
      {slices.map((s) => (
        <div key={s.key} className={dim(lit, s.key)} onClick={() => onPick(s.key)} onPointerEnter={() => onPoint(s.key)} onPointerLeave={() => onPoint(null)}>
          <div className="ring">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r={R} fill="none" stroke="#ececec" strokeWidth="9" />
              {s.value > 0 && <circle cx="50" cy="50" r={R} fill="none" stroke={s.color} strokeWidth="9" strokeDasharray={`${(s.value / 100) * AROUND} ${AROUND}`} transform="rotate(-90 50 50)" />}
            </svg>
            <Icon name={s.icon} />
          </div>
          <span>{s.entries.length ? s.text : "–"}</span>
        </div>
      ))}
    </div>
  );
}
