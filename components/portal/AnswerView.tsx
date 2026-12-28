import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { SignStage } from "./SignStage";

type Props = { clipKey: string; label: string; heading: string; lang: Locale; children: ReactNode };

/** The third screen: the signer on top and the written answer under it. */
export function AnswerView({ clipKey, label, heading, lang, children }: Props) {
  return (
    <div className="answer">
      <SignStage clipKey={clipKey} label={label} lang={lang} />
      <section className="answer-text">
        <h2>{heading}</h2>
        {children}
      </section>
    </div>
  );
}
