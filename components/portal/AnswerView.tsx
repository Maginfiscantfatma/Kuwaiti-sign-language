import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { REFERENCE } from "@/data/agencies";
import { SignStage } from "./SignStage";

type Props = { clipKey: string; label: string; text?: string; heading: string; lang: Locale; children: ReactNode };

/** The third screen: the written answer. In the Deaf reference `text`, the answer in Arabic, is signed above it. */
export function AnswerView({ clipKey, label, text, heading, lang, children }: Props) {
  return (
    <div className="answer">
      {clipKey.startsWith(`answer:${REFERENCE}:`) && <SignStage clipKey={clipKey} label={label} text={text} lang={lang} />}
      <section className="answer-text">
        <h2>{heading}</h2>
        {children}
      </section>
    </div>
  );
}
