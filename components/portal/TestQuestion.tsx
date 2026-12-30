"use client";
import { useEffect, useRef } from "react";
import { kuwaitiSteps } from "@/data/kuwaitiSteps";
import { findLevel } from "@/data/levels";
import { arabicFor } from "@/lib/arabicWords";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { TestRun } from "@/lib/results";
import { SignStage } from "./SignStage";

type Props = { run: TestRun; onPick: (key: string) => void; onNext: () => void; onStop: () => void; lang: Locale };

export function TestQuestion({ run, onPick, onNext, onStop, lang }: Props) {
  const t = getPortalText(lang).test;
  const { answer, options } = run.questions[run.index];
  const picked = run.picks[run.index];
  const total = run.questions.length;
  const terms = findLevel(run.level)?.terms ?? [];
  const word = (key: string) => terms.find((x) => x.key === key)?.label[lang] ?? "";
  // The cartoon spells most words in Arabic, so show those words when the choice is written another way.
  const spelled = (key: string) => {
    if (kuwaitiSteps.has(key)) return undefined;
    const arabic = arabicFor(key);
    return arabic === word(key) ? undefined : arabic;
  };
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  const stateOf = (key: string) => (!picked ? "" : key === answer ? " is-right" : key === picked ? " is-wrong" : " is-other");
  const mark = (key: string) => (!picked ? "" : key === answer ? "✓ " : key === picked ? "✕ " : "");

  return (
    <section className="question">
      <div className="question-progress">
        <span>{t.question(num(run.index + 1, lang), num(total, lang))}</span>
        <progress value={run.index + 1} max={total} aria-hidden="true" />
      </div>
      <h2 ref={heading} tabIndex={-1}>{t.ask}</h2>
      <div className="stage-and-list">
        <SignStage clipKey={answer} label={t.ask} quiz lang={lang} />
        <div className="options">
          {options.map((key) => (
            <button
              key={key}
              type="button"
              className={`option option-word${stateOf(key)}`}
              aria-disabled={Boolean(picked)}
              onClick={() => !picked && onPick(key)}
            >
              <span>{mark(key)}{word(key)}</span>
              {spelled(key) && <bdi className="option-arabic" lang="ar">{spelled(key)}</bdi>}
            </button>
          ))}
        </div>
      </div>
      <div className="feedback">
        <p role="status">{picked && (picked === answer ? t.correct : t.wrong(word(answer)))}</p>
        <div className="actions">
          <button type="button" className="btn btn-plain" onClick={onStop}>{t.stop}</button>
          {picked && (
            <button type="button" className="btn btn-primary" onClick={onNext}>
              {run.index + 1 === total ? t.finish : t.next}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
