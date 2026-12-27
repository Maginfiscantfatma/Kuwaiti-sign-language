"use client";
import { useEffect, useRef } from "react";
import { getMessages, num, type Locale } from "@/lib/i18n";
import type { Question } from "@/lib/quiz";
import { QuizOption } from "./QuizOption";
import { Signer } from "./Signer";

type Props = {
  question: Question;
  number: number;
  total: number;
  picked?: string;
  onPick: (signId: string) => void;
  onNext: () => void;
  lang: Locale;
};

export function QuizQuestion({ question, number, total, picked, onPick, onNext, lang }: Props) {
  const t = getMessages(lang).quiz;
  const { kind, answer, options } = question;
  const word = answer.word[lang];
  const heading = useRef<HTMLHeadingElement>(null);

  // Each question is mounted fresh, so move keyboard and screen reader focus to it.
  useEffect(() => heading.current?.focus(), []);

  const resultFor = (id: string) => {
    if (!picked) return undefined;
    if (id === answer.id) return "right";
    return id === picked ? "wrong" : "other";
  };
  const feedback =
    picked === answer.id ? t.correct : kind === "word" ? t.wrong(word) : t.wrongSign;

  return (
    <section className="question">
      <div className="question-progress">
        <span>{t.question(num(number, lang), num(total, lang))}</span>
        <progress value={number} max={total} aria-hidden="true" />
      </div>
      <h1 ref={heading} tabIndex={-1}>
        {kind === "word" ? t.whichWord : t.whichSign(word)}
      </h1>
      <div className={`question-body question-${kind}`}>
        {kind === "word" && (
          <div className="stage">
            <Signer sign={answer} lang={lang} />
          </div>
        )}
        <div className="options">
          {options.map((option, i) => (
            <QuizOption
              key={option.id}
              option={option}
              position={i + 1}
              kind={kind}
              result={resultFor(option.id)}
              onPick={() => onPick(option.id)}
              lang={lang}
            />
          ))}
        </div>
      </div>
      <div className="feedback">
        <p role="status">{picked && feedback}</p>
        {picked && (
          <button type="button" className="btn btn-primary" onClick={onNext}>
            {number === total ? t.finish : t.next}
          </button>
        )}
      </div>
    </section>
  );
}
