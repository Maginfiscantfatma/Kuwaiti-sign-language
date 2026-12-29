"use client";
import { useState, type ReactNode } from "react";
import type { Term } from "@/data/levels";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { SignReveal } from "./SignReveal";

/** A list of words with the sign for the chosen one beside it. */
export function TermPicker({ terms, lang, children }: { terms: Term[]; lang: Locale; children?: ReactNode }) {
  const [picked, setPicked] = useState<string>();
  const term = terms.find((x) => x.key === picked) ?? terms[0];
  return (
    <div className="stage-and-list">
      <div>
        <h3 className="term-title">{term.label[lang]}</h3>
        <SignReveal key={term.key} clipKey={term.key} label={term.label[lang]} lang={lang} />
      </div>
      <div>
        <h3>{getPortalText(lang).levels.pick}</h3>
        <div className="terms">
          {terms.map(({ key, label }) => (
            <button key={key} type="button" className="term" aria-pressed={key === term.key} onClick={() => setPicked(key)}>
              {label[lang]}
            </button>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
}
