import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHeading } from "@/components/PageHeading";
import { SignGrid } from "@/components/SignGrid";
import { TopicProgress } from "@/components/TopicProgress";
import { findTopic, topics } from "@/data/signs";
import { getPage } from "@/lib/page";

type Props = PageProps<"/[lang]/learn/[topic]">;

export const generateStaticParams = () => topics.map(({ id }) => ({ topic: id }));

async function load(params: Props["params"]) {
  const topic = findTopic((await params).topic);
  if (!topic) notFound();
  return { ...(await getPage(params)), topic };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic, lang } = await load(params);
  return { title: topic.name[lang] };
}

export default async function TopicPage({ params }: Props) {
  const { lang, t, topic } = await load(params);
  return (
    <div className="wrap page">
      <PageHeading title={topic.name[lang]} />
      <div className="topic-bar">
        <TopicProgress signIds={topic.signs.map((s) => s.id)} lang={lang} />
        <ButtonLink href={`/${lang}/quiz/${topic.id}`}>{t.learn.quizTopic}</ButtonLink>
      </div>
      <SignGrid signs={topic.signs} lang={lang} />
    </div>
  );
}
