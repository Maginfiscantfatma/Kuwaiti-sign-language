import type { ReactNode } from "react";
import type { Saved } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

type Props<T> = { from: Saved<T>; lang: Locale; children: (data: T) => ReactNode };

/** Shows saved data once it arrives, or says that it did not. */
export function Loaded<T>({ from, lang, children }: Props<T>) {
  const t = getPortalText(lang).saving;
  if (from.data !== undefined) return children(from.data);
  if (!from.error) return <p role="status" className="muted">{t.loading}</p>;
  return (
    <div className="load-failed" role="alert">
      <p>{t.loadFailed}</p>
      <button type="button" className="btn btn-plain" onClick={() => from.mutate()}>{t.retry}</button>
    </div>
  );
}
