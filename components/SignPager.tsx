import type { Topic } from "@/data/signs";
import { getMessages, type Locale } from "@/lib/i18n";
import { ButtonLink } from "./ButtonLink";

/** Previous and next links; the last sign leads to the topic's quiz. */
export function SignPager({ topic, index, lang }: { topic: Topic; index: number; lang: Locale }) {
  const t = getMessages(lang).learn;
  const previous = topic.signs[index - 1];
  const next = topic.signs[index + 1];
  const base = `/${lang}/learn/${topic.id}`;
  return (
    <div className="pager">
      {previous && <ButtonLink href={`${base}/${previous.id}`}>{t.previous}</ButtonLink>}
      {next ? (
        <ButtonLink href={`${base}/${next.id}`}>{t.next}</ButtonLink>
      ) : (
        <ButtonLink href={`/${lang}/quiz/${topic.id}`}>{t.quizTopic}</ButtonLink>
      )}
    </div>
  );
}
