"use client";
import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import type { Term } from "@/data/levels";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { SignStage } from "./SignStage";
import { WordButton } from "./WordButton";

/** On smaller screens the sign is above the words and moves them, so there only a click picks a word. */
const signAbove = () => window.matchMedia("(max-width: 760px)").matches;

/** A list of words with the sign for the chosen one beside it. The sign always stays. */
export function TermPicker({ terms, lang, children }: { terms: Term[]; lang: Locale; children?: ReactNode }) {
  const [picked, setPicked] = useState<string>();
  const signer = useRef<HTMLDivElement>(null);
  const term = terms.find((x) => x.key === picked) ?? terms[0];
  const pick = (key: string) => {
    // Drawn first, so the page scrolls to where the new sign really is.
    flushSync(() => setPicked(key));
    if (signAbove()) signer.current?.scrollIntoView({ block: "start" });
  };
  return (
    <div className="stage-and-list">
      <div ref={signer} aria-live="polite">
        <h3 className="term-title">{term.label[lang]}</h3>
        <SignStage clipKey={term.key} label={term.label[lang]} lang={lang} />
      </div>
      <div>
        <h3>{getPortalText(lang).levels.pick}</h3>
        <div className="terms">
          {terms.map(({ key, label }) => (
            <WordButton key={key} picked={key === term.key} canRest={() => !signAbove()} onPick={() => pick(key)}>
              {label[lang]}
            </WordButton>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
}
