import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { QuizCard } from "@/components/QuizCard";
import { topics } from "@/data/signs";
import { getPage } from "@/lib/page";
import { MIXED } from "@/lib/quiz";

type Props = PageProps<"/[lang]/quiz">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getPage(params)).t.quiz.title };
}

export default async function QuizListPage({ params }: Props) {
  const { lang, t } = await getPage(params);
  const quizzes = [
    ...topics.map(({ id, name }) => ({ id, name: name[lang] })),
    { id: MIXED, name: t.quiz.mixed },
  ];
  return (
    <div className="wrap page">
      <PageHeading title={t.quiz.title} intro={t.quiz.intro} />
      <ul className="grid grid-quizzes">
        {quizzes.map(({ id, name }) => (
          <li key={id}>
            <QuizCard quizId={id} name={name} lang={lang} />
          </li>
        ))}
      </ul>
    </div>
  );
}
