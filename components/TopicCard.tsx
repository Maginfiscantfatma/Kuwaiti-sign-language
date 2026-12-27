import Link from "next/link";
import type { Topic } from "@/data/signs";
import type { Locale } from "@/lib/i18n";
import { Signer } from "./Signer";
import { TopicProgress } from "./TopicProgress";

export function TopicCard({ topic, lang }: { topic: Topic; lang: Locale }) {
  return (
    <Link href={`/${lang}/learn/${topic.id}`} className="card topic-card">
      <Signer sign={topic.signs[topic.signs.length - 1]} lang={lang} />
      <span className="card-title">{topic.name[lang]}</span>
      <TopicProgress signIds={topic.signs.map((s) => s.id)} lang={lang} />
    </Link>
  );
}
