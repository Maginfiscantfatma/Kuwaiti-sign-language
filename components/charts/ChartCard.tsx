"use client";
import { useState } from "react";
import { OTHER, type Chart, type Colored, type Shape } from "@/lib/charts";
import { getChartText } from "@/lib/chartText";
import type { Locale } from "@/lib/i18n";
import { BarsPlot } from "./BarsPlot";
import { ChartDates } from "./ChartDates";
import { ChartLegend } from "./ChartLegend";
import { CirclePlot } from "./CirclePlot";
import { ColumnsPlot } from "./ColumnsPlot";
import { PyramidPlot } from "./PyramidPlot";
import { RingsPlot } from "./RingsPlot";

/** What every shape gets. The pointed or chosen part stands out. */
export type PlotProps = { slices: Colored[]; kind: Chart["kind"]; lit: string | null; onPick: (key: string) => void; onPoint: (key: string | null) => void; lang: Locale };

/** One chart, the list of its parts beside it, and the dates behind the numbers. */
export function ChartCard({ chart, slices, shape, lang }: { chart: Chart; slices: Colored[]; shape: Shape; lang: Locale }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [pointed, setPointed] = useState<string | null>(null);
  const t = getChartText(lang);
  const pick = (key: string) => setPicked(key === picked ? null : key);
  const ordered = chart.sorted ? slices.toSorted((a, b) => Number(a.key === OTHER) - Number(b.key === OTHER) || b.value - a.value) : slices;
  const props = { kind: chart.kind, lit: pointed ?? picked, onPick: pick, onPoint: setPointed, lang };
  const skipsZero = (shape === "circle" && chart.kind === "count") || shape === "pyramid";
  return (
    <section className="chart" aria-label={chart.title}>
      <h2>{chart.title}</h2>
      {chart.note && <p className="muted">{chart.note}</p>}
      <div className="chart-body">
        {/* The list beside it says the same in words. */}
        <div className="plot" aria-hidden="true">
          {shape === "circle" && (chart.kind === "count" ? <CirclePlot {...props} slices={ordered} /> : <RingsPlot {...props} slices={ordered} />)}
          {shape === "pyramid" && <PyramidPlot {...props} slices={slices} />}
          {shape === "columns" && <ColumnsPlot {...props} slices={ordered} />}
          {shape === "bars" && <BarsPlot {...props} slices={ordered} />}
        </div>
        <div>
          <ChartLegend slices={ordered} kind={chart.kind} picked={picked} lit={props.lit} onPick={pick} onPoint={setPointed} lang={lang} />
          {skipsZero && slices.some((s) => !s.value) && <p className="muted chart-zero">{t.zeroHidden}</p>}
        </div>
      </div>
      <ChartDates key={picked} slices={slices} picked={slices.find((s) => s.key === picked)} dated={chart.dated} onAll={() => setPicked(null)} lang={lang} />
    </section>
  );
}
