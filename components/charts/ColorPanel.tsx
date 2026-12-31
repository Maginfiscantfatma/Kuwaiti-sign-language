"use client";
import { useState } from "react";
import { colorChoice, FIRST_COLORS, SET_NAMES, SETS, type Chart, type Colored, type Colors, type SetName } from "@/lib/charts";
import { getChartText } from "@/lib/chartText";
import type { Locale } from "@/lib/i18n";
import { Icon } from "../Icon";

type Props = { painted: { chart: Chart; slices: Colored[] }[]; colors: Colors; first: SetName; lang: Locale };

/** The manager's colours: ready sets, or a colour for each part. */
export function ColorPanel({ painted, colors, first, lang }: Props) {
  const [open, setOpen] = useState(false);
  const t = getChartText(lang);
  return (
    <>
      <button type="button" className="choice choice-icon color-open" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name="palette" />{t.colors}
      </button>
      {open && (
        <section className="color-panel" aria-label={t.colorsTitle}>
          <h3>{t.colorsTitle}</h3>
          <div className="choices" role="group" aria-label={t.colorsTitle}>
            {SET_NAMES.map((name) => (
              <button key={name} type="button" className="choice color-set" aria-pressed={name === (colors.set ?? first)} onClick={() => colorChoice.set({ set: name, own: {} })}>
                <span aria-hidden="true">{SETS[name].slice(0, 5).map((c) => <i key={c} style={{ background: c }} />)}</span>
                {t.sets[name]}
              </button>
            ))}
          </div>
          <p>{t.own}</p>
          {painted.map(({ chart, slices }) => (
            <fieldset key={chart.id}>
              <legend>{chart.title}</legend>
              {slices.map((s) => (
                <label key={s.key}>
                  <input
                    type="color"
                    value={s.color}
                    onChange={(e) => colorChoice.set({ ...colors, own: { ...colors.own, [`${chart.id}:${s.key}`]: e.target.value } })}
                  />
                  <Icon name={s.icon} />
                  <span>{s.name}</span>
                </label>
              ))}
            </fieldset>
          ))}
          <p className="muted">{t.onlyHere}</p>
          <button type="button" className="btn btn-plain" onClick={() => colorChoice.set(FIRST_COLORS)}>{t.reset}</button>
        </section>
      )}
    </>
  );
}
