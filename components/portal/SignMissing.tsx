import type { ReactNode } from "react";
import { Person } from "../Person";

/** The signer standing still, with words instead of a sign. */
export function SignMissing({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="sign-stage sign-stage-empty">
      <svg viewBox="40 30 160 214" aria-hidden="true">
        <Person />
      </svg>
      <p>
        <strong>{title}</strong>
        {children && <span>{children}</span>}
      </p>
    </div>
  );
}
