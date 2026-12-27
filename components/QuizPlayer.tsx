"use client";
import { getMessages, type Locale } from "@/lib/i18n";
import { saveScore } from "@/lib/progress";
import { buildQuiz } from "@/lib/quiz";
import { setQuizRun, useQuizRun, type Run } from "@/lib/quizRuns";
import { PageHeading } from "./PageHeading";
import { QuizQuestion } from "./QuizQuestion";
import { QuizResult } from "./QuizResult";

const missedIn = ({ questions, picks }: Run) =>
  questions.filter((q, i) => picks[i] !== q.answer.id).map((q) => q.answer);

type Props = { quizId: string; name: string; lang: Locale };

export function QuizPlayer({ quizId, name, lang }: Props) {
  const run = useQuizRun(quizId);
  const t = getMessages(lang).quiz;

  const update = (next: Run) => setQuizRun(quizId, next);
  const start = () => update({ questions: buildQuiz(quizId), index: 0, picks: [] });

  if (!run) {
    return (
      <>
        <PageHeading title={`${t.title}: ${name}`} intro={t.ready} />
        <button type="button" className="btn btn-primary" onClick={start}>
          {t.start}
        </button>
      </>
    );
  }

  const { questions, index, picks } = run;
  if (index === questions.length) {
    return (
      <QuizResult missed={missedIn(run)} total={questions.length} onRestart={start} lang={lang} />
    );
  }

  const next = () => {
    const after = { ...run, index: index + 1 };
    if (after.index === questions.length) {
      saveScore(quizId, questions.length - missedIn(after).length);
    }
    update(after);
  };

  return (
    <QuizQuestion
      key={index}
      question={questions[index]}
      number={index + 1}
      total={questions.length}
      picked={picks[index]}
      onPick={(id) => update({ ...run, picks: [...picks, id] })}
      onNext={next}
      lang={lang}
    />
  );
}
