"use client";
import { getMessages, type Locale } from "@/lib/i18n";
import { toggleLearned, useProgress } from "@/lib/progress";

export function LearnedToggle({ signId, lang }: { signId: string; lang: Locale }) {
  const learned = useProgress().learned.includes(signId);
  const { markLearned, unmark } = getMessages(lang).learn;
  return (
    <button
      type="button"
      className={`btn ${learned ? "btn-done" : "btn-primary"}`}
      onClick={() => toggleLearned(signId)}
    >
      {learned ? `✓ ${unmark}` : markLearned}
    </button>
  );
}
