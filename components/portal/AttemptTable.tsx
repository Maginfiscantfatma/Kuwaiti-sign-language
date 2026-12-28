import { findLevel } from "@/data/levels";
import type { Locale } from "@/lib/i18n";
import { percent } from "@/lib/percent";
import { getPortalText } from "@/lib/portalText";
import { PASS, type Attempt } from "@/lib/results";

export function AttemptTable({ attempts, lang }: { attempts: Attempt[]; lang: Locale }) {
  const t = getPortalText(lang).results;
  const date = new Intl.DateTimeFormat(lang === "ar" ? "ar-KW-u-ca-gregory-nu-arab" : "en-GB", { day: "numeric", month: "short" });
  return (
    <table className="attempts">
      <caption>{t.table}</caption>
      <thead>
        <tr>{Object.values(t.columns).map((c) => <th key={c} scope="col">{c}</th>)}</tr>
      </thead>
      <tbody>
        {attempts.toReversed().map((a) => (
          <tr key={a.at}>
            <td>{findLevel(a.level)?.name[lang]}</td>
            <td>{percent(a.score, lang)}</td>
            <td>{date.format(a.at)}</td>
            <td>{a.score >= PASS ? `✓ ${t.passed}` : `✕ ${t.failed}`}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
