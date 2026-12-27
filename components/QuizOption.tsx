import type { Sign } from "@/data/signs";
import { getMessages, num, type Locale } from "@/lib/i18n";
import type { Question } from "@/lib/quiz";
import { describeSign, Signer } from "./Signer";

type Props = {
  option: Sign;
  position: number;
  kind: Question["kind"];
  /** Set once the question is answered. */
  result?: "right" | "wrong" | "other";
  onPick: () => void;
  lang: Locale;
};

const MARKS = { right: "✓ ", wrong: "✕ ", other: "" };

export function QuizOption({ option, position, kind, result, onPick, lang }: Props) {
  const word = option.word[lang];
  const signLabel = getMessages(lang).quiz.option(num(position, lang));
  const mark = result ? MARKS[result] : "";
  return (
    <button
      type="button"
      className={`option option-${kind}${result ? ` is-${result}` : ""}`}
      aria-disabled={result !== undefined}
      aria-label={kind === "sign" && !result ? `${signLabel}: ${describeSign(option, lang)}` : undefined}
      onClick={result ? undefined : onPick}
    >
      {kind === "sign" && <Signer sign={option} lang={lang} />}
      <span>
        {mark}
        {kind === "word" || result ? word : signLabel}
      </span>
    </button>
  );
}
