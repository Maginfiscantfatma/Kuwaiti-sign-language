"use client";
import { useRouter } from "next/navigation";
import { levelChart } from "@/lib/chartData";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { startTest, useAttempts } from "@/lib/results";
import { ButtonLink } from "../ButtonLink";
import { ChartGroup } from "../charts/ChartGroup";
import { Loaded } from "./Loaded";
import { ResultCard } from "./ResultCard";
import { useSignedIn } from "./SessionGate";

export function ResultsView({ lang }: { lang: Locale }) {
  const { id } = useSignedIn();
  const saved = useAttempts(id);
  const router = useRouter();
  const { results: t, test } = getPortalText(lang);
  const testPage = `/${lang}/agencies/deaf-reference/test`;
  const start = (level: number) => {
    startTest(id, level);
    router.push(testPage);
  };
  return (
    <div className="tool">
      <Loaded from={saved} lang={lang}>
        {(attempts) => {
          const latest = attempts.at(-1);
          if (!latest) {
            return (
              <>
                <p>{t.empty}</p>
                <ButtonLink href={testPage} variant="primary">{t.start}</ButtonLink>
              </>
            );
          }
          return (
            <>
              <ResultCard attempt={latest} onStart={start} lang={lang} />
              <p className="notice">{test.trial}</p>
              <ChartGroup charts={[levelChart(t.chart, attempts, "best", () => undefined, lang)]} lang={lang} />
            </>
          );
        }}
      </Loaded>
    </div>
  );
}
