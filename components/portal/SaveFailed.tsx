import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";

export function SaveFailed({ show, lang }: { show: boolean; lang: Locale }) {
  return <p role="alert" className="field-error">{show && getPortalText(lang).saving.saveFailed}</p>;
}
