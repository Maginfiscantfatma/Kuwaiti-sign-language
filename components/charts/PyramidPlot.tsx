import { Icon } from "../Icon";
import type { PlotProps } from "./ChartCard";
import { dim } from "./dim";

/** The smallest on top, the biggest at the bottom. The width of each step is its number. */
export function PyramidPlot({ slices, kind, lit, onPick, onPoint }: PlotProps) {
  const steps = slices.filter((s) => s.value > 0).sort((a, b) => a.value - b.value);
  const top = kind === "score" ? 100 : Math.max(1, ...steps.map((s) => s.value));
  return (
    <div className="pyramid">
      {steps.map((s) => (
        <div key={s.key} className={dim(lit, s.key)} onClick={() => onPick(s.key)} onPointerEnter={() => onPoint(s.key)} onPointerLeave={() => onPoint(null)}>
          <Icon name={s.icon} />
          <span className="pyramid-room"><span style={{ width: `${(s.value / top) * 100}%`, background: s.color }} /></span>
          <strong>{s.text}</strong>
        </div>
      ))}
    </div>
  );
}
