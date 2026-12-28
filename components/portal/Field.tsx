import type { ReactNode } from "react";

type Props = { label: string; hint?: string; error?: string; children: ReactNode };

export function Field({ label, hint, error, children }: Props) {
  return (
    <label className={`field${error ? " has-error" : ""}`}>
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="muted">{hint}</span>}
      <span className="field-error" role="alert">{error}</span>
    </label>
  );
}
