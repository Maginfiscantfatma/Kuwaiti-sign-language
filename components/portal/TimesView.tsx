import { findLevel, levelNumber, TIME_LEVEL } from "@/data/levels";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { ButtonLink } from "../ButtonLink";
import { TermPicker } from "./TermPicker";

/** The time signs on their own screen, with the way to their test. */
export function TimesView({ lang }: { lang: Locale }) {
  const t = getPortalText(lang).levels;
  const terms = findLevel(TIME_LEVEL)?.terms ?? [];
  return (
    <TermPicker terms={terms} lang={lang}>
      <p className="muted">{t.timeTest(num(levelNumber(TIME_LEVEL), lang))}</p>
      <ButtonLink href={`/${lang}/agencies/deaf-reference/test`}>{t.openTests}</ButtonLink>
    </TermPicker>
  );
}
