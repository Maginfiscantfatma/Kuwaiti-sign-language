"use client";
import { useState } from "react";
import { useSave } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { scoreOf, setTestRun, startTest, useAttempts, useTestRun } from "@/lib/results";
import { Loaded } from "./Loaded";
import { ResultCard } from "./ResultCard";
import { SaveFailed } from "./SaveFailed";
import { useSignedIn } from "./SessionGate";
import { TestMenu } from "./TestMenu";
import { TestQuestion } from "./TestQuestion";

export function AbilityTest({ lang }: { lang: Locale }) {
  const { id } = useSignedIn();
  const saved = useAttempts(id);
  const { save, busy, failed } = useSave(id, "results");
  const run = useTestRun();
  const [showResult, setShowResult] = useState(false);
  const start = (level: number) => {
    setShowResult(false);
    startTest(id, level);
  };

  if (run && run.citizenId === id) {
    const { index, picks, questions } = run;
    const next = async () => {
      if (busy) return;
      if (index + 1 < questions.length) return setTestRun({ ...run, index: index + 1 });
      // The test stays open until its result is saved, so a lost connection loses nothing.
      if (!(await save("POST", "results", scoreOf(run)))) return;
      setTestRun(false);
      setShowResult(true);
    };
    return (
      <>
        <TestQuestion
          key={index}
          run={run}
          onPick={(key) => setTestRun({ ...run, picks: [...picks, key] })}
          onNext={next}
          onStop={() => setTestRun(false)}
          lang={lang}
        />
        <SaveFailed show={failed} lang={lang} />
      </>
    );
  }
  return (
    <Loaded from={saved} lang={lang}>
      {(attempts) => {
        const latest = attempts.at(-1);
        if (showResult && latest) return <ResultCard attempt={latest} onStart={start} lang={lang} />;
        return <TestMenu attempts={attempts} onStart={start} lang={lang} />;
      }}
    </Loaded>
  );
}
