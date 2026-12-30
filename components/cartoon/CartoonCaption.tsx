type Props = { word: string[]; now?: number | "all"; count?: string };

/** The word being signed, with the letter on screen picked out. */
export function CartoonCaption({ word, now, count }: Props) {
  return (
    <div className="cartoon-caption" aria-hidden="true">
      <p lang="ar" dir="rtl">
        {word.map((c, i) => <span key={i} className={now === "all" || i === now ? "is-now" : undefined}>{c}</span>)}
      </p>
      {count && <small>{count}</small>}
    </div>
  );
}
