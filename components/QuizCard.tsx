"use client";
import Link from "next/link";
import { getMessages, num, type Locale } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { quizLength } from "@/lib/quiz";

export function QuizCard({ quizId, name, lang }: { quizId: string; name: string; lang: Locale }) {
  const best = useProgress().best[quizId];
  const t = getMessages(lang).quiz;
  return (
    <Link href={`/${lang}/quiz/${quizId}`} className="card quiz-card">
      <span className="card-title">{name}</span>
      <span className="muted">{t.questions(num(quizLength(quizId), lang))}</span>
      <span className="quiz-best">{best === undefined ? t.notTaken : t.best(num(best, lang))}</span>
    </Link>
  );
}
