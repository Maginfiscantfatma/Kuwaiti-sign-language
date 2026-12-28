"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { finishTest, setTestRun, startTest, useAttempts, useTestRun } from "@/lib/results";
import { ResultCard } from "./ResultCard";
import { useSignedIn } from "./SessionGate";
import { TestMenu } from "./TestMenu";
import { TestQuestion } from "./TestQuestion";

export function AbilityTest({ lang }: { lang: Locale }) {
  const { id } = useSignedIn();
  const attempts = useAttempts(id);
  const run = useTestRun();
  const [showResult, setShowResult] = useState(false);
  const start = (level: number) => {
    setShowResult(false);
    startTest(id, level);
  };

  if (run && run.citizenId === id) {
    const { index, picks, questions } = run;
    const next = () => {
      if (index + 1 < questions.length) return setTestRun({ ...run, index: index + 1 });
      finishTest(run);
      setShowResult(true);
    };
    return (
      <TestQuestion
        key={index}
        run={run}
        onPick={(key) => setTestRun({ ...run, picks: [...picks, key] })}
        onNext={next}
        onStop={() => setTestRun(false)}
        lang={lang}
      />
    );
  }
  const latest = attempts.at(-1);
  if (showResult && latest) return <ResultCard attempt={latest} onStart={start} lang={lang} />;
  return <TestMenu attempts={attempts} onStart={start} lang={lang} />;
}
