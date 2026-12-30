type Props<T extends string> = { label: string; options: readonly T[]; names: Record<T, string>; value: T; onPick: (value: T) => void };

/** A row of buttons where one is chosen. */
export function ChoiceBar<T extends string>({ label, options, names, value, onPick }: Props<T>) {
  return (
    <div className="choices" role="group" aria-label={label}>
      {options.map((x) => (
        <button key={x} type="button" className="choice" aria-pressed={x === value} onClick={() => onPick(x)}>{names[x]}</button>
      ))}
    </div>
  );
}
