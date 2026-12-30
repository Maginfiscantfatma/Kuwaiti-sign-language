import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { MAX_DETAILS } from "@/lib/review";
import { Field } from "./Field";

/** The text that goes with a request. It may stay empty. */
export function DetailsBox({ value, onChange, lang }: { value: string; onChange: (value: string) => void; lang: Locale }) {
  const t = getPortalText(lang).request;
  return (
    <Field label={t.details} hint={t.detailsHint}>
      <textarea dir="auto" rows={4} maxLength={MAX_DETAILS} value={value} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}
