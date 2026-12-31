import { inkOn } from "@/lib/charts";
import { getChartText } from "@/lib/chartText";
import { num } from "@/lib/i18n";
import { iconPath } from "../Icon";
import type { PlotProps } from "./ChartCard";
import { dim } from "./dim";

const OUT = 98, IN = 54, MID = (OUT + IN) / 2;
const at = (turn: number, r: number) => [100 + r * Math.sin(turn * 2 * Math.PI), 100 - r * Math.cos(turn * 2 * Math.PI)].map((n) => n.toFixed(2)).join(" ");

/** A ring cut from `from` to `to`, in turns. A full turn is drawn as two halves. */
function cut(from: number, to: number): string {
  if (to - from > 0.999) return cut(0, 0.5) + cut(0.5, 1);
  const big = to - from > 0.5 ? 1 : 0;
  return `M${at(from, OUT)}A${OUT} ${OUT} 0 ${big} 1 ${at(to, OUT)}L${at(to, IN)}A${IN} ${IN} 0 ${big} 0 ${at(from, IN)}Z`;
}

/** Each part's share of the whole. */
export function CirclePlot({ slices, lit, onPick, onPoint, lang }: PlotProps) {
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const parts = slices.filter((s) => s.value > 0);
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((sum, s) => sum + s.value, 0) / total);
  return (
    <svg className="circle-plot" viewBox="0 0 200 200">
      {parts.map((s, i) => {
        const share = s.value / total;
        const [x, y] = at(starts[i] + share / 2, MID).split(" ").map(Number);
        return (
          <g key={s.key} className={dim(lit, s.key)} onClick={() => onPick(s.key)} onPointerEnter={() => onPoint(s.key)} onPointerLeave={() => onPoint(null)}>
            <path d={cut(starts[i], starts[i] + share)} fill={s.color} stroke={parts.length > 1 ? "#fff" : "none"} strokeWidth="2" />
            {/* Thin parts have no room for an icon. */}
            {share >= 0.07 && (
              <svg x={x - 11} y={y - 11} width="22" height="22" viewBox="0 0 24 24">
                <path d={iconPath(s.icon)} fill="none" stroke={inkOn(s.color)} strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </g>
        );
      })}
      <text x="100" y="104" className="circle-total">{num(total, lang)}</text>
      <text x="100" y="124" className="circle-word">{getChartText(lang).total}</text>
    </svg>
  );
}
