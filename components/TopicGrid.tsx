import { topics } from "@/data/signs";
import type { Locale } from "@/lib/i18n";
import { TopicCard } from "./TopicCard";

export function TopicGrid({ lang }: { lang: Locale }) {
  return (
    <ul className="grid grid-topics">
      {topics.map((topic) => (
        <li key={topic.id}>
          <TopicCard topic={topic} lang={lang} />
        </li>
      ))}
    </ul>
  );
}
