import { departmentName } from "@/lib/account";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Sender } from "@/lib/review";

/** Who sent it: name, department and virtual number. */
export function SenderLine({ from, number, lang }: { from?: Sender; number: string; lang: Locale }) {
  const t = getPortalText(lang).review;
  return (
    <span className="sender">
      <strong><bdi>{from?.name ?? t.noAccount}</bdi></strong>
      {from && <span>{departmentName(from.department)[lang]}</span>}
      <span className="muted">{t.number} <bdi>{number}</bdi></span>
    </span>
  );
}
