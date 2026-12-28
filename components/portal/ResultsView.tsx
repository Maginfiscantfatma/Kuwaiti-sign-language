"use client";
import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { startTest, useAttempts } from "@/lib/results";
import { ButtonLink } from "../ButtonLink";
import { AttemptTable } from "./AttemptTable";
import { ProgressChart } from "./ProgressChart";
import { ResultCard } from "./ResultCard";
import { useSignedIn } from "./SessionGate";

export function ResultsView({ lang }: { lang: Locale }) {
  const { id } = useSignedIn();
  const attempts = useAttempts(id);
  const router = useRouter();
  const { results: t, test } = getPortalText(lang);
  const testPage = `/${lang}/agencies/deaf-reference/test`;
  const latest = attempts.at(-1);

  if (!latest) {
    return (
      <div className="tool">
        <p>{t.empty}</p>
        <ButtonLink href={testPage} variant="primary">{t.start}</ButtonLink>
      </div>
    );
  }
  const start = (level: number) => {
    startTest(id, level);
    router.push(testPage);
  };
  return (
    <div className="tool">
      <ResultCard attempt={latest} onStart={start} lang={lang} />
      <p className="notice">{test.trial}</p>
      <ProgressChart attempts={attempts} lang={lang} />
      <AttemptTable attempts={attempts} lang={lang} />
    </div>
  );
}
