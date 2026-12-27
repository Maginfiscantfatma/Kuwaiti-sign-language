import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LearnedToggle } from "@/components/LearnedToggle";
import { SignDetails } from "@/components/SignDetails";
import { Signer } from "@/components/Signer";
import { SignPager } from "@/components/SignPager";
import { allSigns, findTopic } from "@/data/signs";
import { num } from "@/lib/i18n";
import { getPage } from "@/lib/page";

type Props = PageProps<"/[lang]/learn/[topic]/[sign]">;

export const generateStaticParams = () => allSigns.map(({ id, topic }) => ({ topic, sign: id }));

async function load(params: Props["params"]) {
  const { topic: topicId, sign: signId } = await params;
  const topic = findTopic(topicId);
  const index = topic?.signs.findIndex((s) => s.id === signId) ?? -1;
  if (!topic || index < 0) notFound();
  return { ...(await getPage(params)), topic, index, sign: topic.signs[index] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sign, lang } = await load(params);
  return { title: sign.word[lang] };
}

export default async function SignPage({ params }: Props) {
  const { lang, t, topic, index, sign } = await load(params);
  return (
    <div className="wrap page lesson">
      <div className="stage">
        <Signer sign={sign} lang={lang} />
      </div>
      <div className="lesson-text">
        <p className="muted">
          <Link href={`/${lang}/learn/${topic.id}`}>{topic.name[lang]}</Link>
          <span>{t.learn.position(num(index + 1, lang), num(topic.signs.length, lang))}</span>
        </p>
        <h1>{sign.word[lang]}</h1>
        <h2>{t.learn.howTo}</h2>
        <SignDetails sign={sign} lang={lang} />
        <p className="muted">{t.learn.mirror}</p>
        <LearnedToggle signId={sign.id} lang={lang} />
        <SignPager topic={topic} index={index} lang={lang} />
      </div>
    </div>
  );
}
