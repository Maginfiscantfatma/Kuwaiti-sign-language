"use client";
import { getMessages, num, type Locale } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";

export function TopicProgress({ signIds, lang }: { signIds: string[]; lang: Locale }) {
  const { learned } = useProgress();
  const done = signIds.filter((id) => learned.includes(id)).length;
  return (
    <span className="topic-progress">
      <progress value={done} max={signIds.length} aria-hidden="true" />
      <span>{getMessages(lang).learn.learned(num(done, lang), num(signIds.length, lang))}</span>
    </span>
  );
}
