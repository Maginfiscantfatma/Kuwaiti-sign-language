import type { ReactNode } from "react";

/** A titled group of cards, or a line saying there are none. */
export function ReviewSection({ title, empty, children }: { title: string; empty?: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {empty ? <p className="muted">{empty}</p> : <ul className="review-list">{children}</ul>}
    </section>
  );
}
