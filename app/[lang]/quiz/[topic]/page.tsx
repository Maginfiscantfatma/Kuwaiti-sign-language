import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuizPlayer } from "@/components/QuizPlayer";
import { findTopic, topics } from "@/data/signs";
import { getPage } from "@/lib/page";
import { MIXED } from "@/lib/quiz";

type Props = PageProps<"/[lang]/quiz/[topic]">;

export const generateStaticParams = () =>
  [...topics.map(({ id }) => id), MIXED].map((topic) => ({ topic }));

async function load(params: Props["params"]) {
  const { topic: quizId } = await params;
  const { lang, t } = await getPage(params);
  const name = quizId === MIXED ? t.quiz.mixed : findTopic(quizId)?.name[lang];
  if (!name) notFound();
  return { lang, t, quizId, name };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { t, name } = await load(params);
  return { title: `${t.quiz.title}: ${name}` };
}

export default async function QuizPage({ params }: Props) {
  const { lang, quizId, name } = await load(params);
  return (
    <div className="wrap page">
      <QuizPlayer key={quizId} quizId={quizId} name={name} lang={lang} />
    </div>
  );
}
