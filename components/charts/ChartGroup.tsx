"use client";
import { roleOf } from "@/lib/account";
import { colorChoice, FIRST_COLORS, FIRST_SET, paint, SHAPES, shapeChoice, type Chart } from "@/lib/charts";
import { getChartText } from "@/lib/chartText";
import type { Locale } from "@/lib/i18n";
import { Icon, type IconName } from "../Icon";
import { useSignedIn } from "../portal/SessionGate";
import { ChartCard } from "./ChartCard";
import { ColorPanel } from "./ColorPanel";

const SHAPE_ICONS: Record<(typeof SHAPES)[number], IconName> = { circle: "circle", pyramid: "pyramid", columns: "columns", bars: "rows" };

/** Charts that share one shape and one set of colours. Only the manager can change the colours. */
export function ChartGroup({ charts, lang }: { charts: Chart[]; lang: Locale }) {
  const person = useSignedIn();
  const shape = shapeChoice.use() ?? "circle";
  const saved = colorChoice.use() ?? FIRST_COLORS;
  const first = FIRST_SET[roleOf(person)];
  const colors = person.boss ? saved : FIRST_COLORS;
  const t = getChartText(lang);
  const painted = charts.map((chart) => ({ chart, slices: paint(chart, colors, first) }));
  return (
    <div className="charts">
      <div className="chart-tools">
        <div className="choices" role="group" aria-label={t.pickShape}>
          {SHAPES.map((x) => (
            <button key={x} type="button" className="choice choice-icon" aria-pressed={x === shape} onClick={() => shapeChoice.set(x)}>
              <Icon name={SHAPE_ICONS[x]} />{t.shapes[x]}
            </button>
          ))}
        </div>
        {person.boss && <ColorPanel painted={painted} colors={colors} first={first} lang={lang} />}
      </div>
      {painted.map(({ chart, slices }) => <ChartCard key={chart.id} chart={chart} slices={slices} shape={shape} lang={lang} />)}
    </div>
  );
}
