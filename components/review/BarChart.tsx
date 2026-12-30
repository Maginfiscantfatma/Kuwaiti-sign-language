export type Bar = { key: string | number; label: string; value: number; text: string; tip?: string };

/** Horizontal bars that share one scale. Each bar has its value beside it, and more on hover or focus. */
export function BarChart({ title, bars, max, note }: { title: string; bars: Bar[]; max?: number; note?: string }) {
  const top = max ?? Math.max(1, ...bars.map((b) => b.value));
  return (
    <figure className="chart">
      <figcaption>{title}</figcaption>
      {note && <p className="muted">{note}</p>}
      <div className="chart-rows chart-plain">
        <ul>
          {bars.map(({ key, label, value, text, tip }) => (
            <li key={key} tabIndex={tip ? 0 : undefined}>
              <span className="chart-label">{label}</span>
              <span className="chart-plot">
                <span className="chart-bar" style={{ width: `${(value / top) * 80}%` }} />
                <span className={value ? "chart-value" : "chart-value muted"}>{text}</span>
              </span>
              {tip && <span className="chart-tip" role="tooltip">{tip}</span>}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
