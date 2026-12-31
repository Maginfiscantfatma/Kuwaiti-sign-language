import { PASS } from "@/lib/results";
import { Icon } from "../Icon";
import type { PlotProps } from "./ChartCard";
import { dim } from "./dim";

/** Standing columns from one shared line. */
export function ColumnsPlot({ slices, kind, lit, onPick, onPoint }: PlotProps) {
  const top = kind === "score" ? 100 : Math.max(1, ...slices.map((s) => s.value));
  return (
    <div className="columns">
      {kind === "score" && <span className="pass-line" style={{ insetBlockEnd: `calc(38px + var(--tall) * ${PASS / 100})` }} />}
      {slices.map((s) => (
        <div key={s.key} className={dim(lit, s.key)} onClick={() => onPick(s.key)} onPointerEnter={() => onPoint(s.key)} onPointerLeave={() => onPoint(null)}>
          <strong>{s.entries.length ? s.text : "–"}</strong>
          <span className="column" style={{ height: `calc(var(--tall) * ${s.value / top})`, background: s.color }} />
          <Icon name={s.icon} />
        </div>
      ))}
    </div>
  );
}
