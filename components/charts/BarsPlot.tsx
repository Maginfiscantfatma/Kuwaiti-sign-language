import { PASS } from "@/lib/results";
import { Icon } from "../Icon";
import type { PlotProps } from "./ChartCard";
import { dim } from "./dim";

/** Lying bars from one shared line. */
export function BarsPlot({ slices, kind, lit, onPick, onPoint }: PlotProps) {
  const top = kind === "score" ? 100 : Math.max(1, ...slices.map((s) => s.value));
  return (
    <div className="bars">
      {slices.map((s) => (
        <div key={s.key} className={dim(lit, s.key)} onClick={() => onPick(s.key)} onPointerEnter={() => onPoint(s.key)} onPointerLeave={() => onPoint(null)}>
          <Icon name={s.icon} />
          <span className="bar-room">
            <span className="bar" style={{ width: `${(s.value / top) * 100}%`, background: s.color }} />
            {kind === "score" && <span className="pass-mark" style={{ insetInlineStart: `${PASS}%` }} />}
          </span>
          <strong>{s.entries.length ? s.text : "–"}</strong>
        </div>
      ))}
    </div>
  );
}
