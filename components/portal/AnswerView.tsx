import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { SignReveal } from "./SignReveal";

type Props = { clipKey: string; label: string; text?: string; heading: string; lang: Locale; children: ReactNode };

/** The third screen: `text`, the answer in Arabic, signed on request and the written answer under it. */
export function AnswerView({ clipKey, label, text, heading, lang, children }: Props) {
  return (
    <div className="answer">
      <SignReveal clipKey={clipKey} label={label} text={text} lang={lang} />
      <section className="answer-text">
        <h2>{heading}</h2>
        {children}
      </section>
    </div>
  );
}
