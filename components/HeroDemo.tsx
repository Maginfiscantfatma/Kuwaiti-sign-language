"use client";
import { useState } from "react";
import type { Sign } from "@/data/signs";
import { getMessages, type Locale } from "@/lib/i18n";
import { Signer } from "./Signer";

/** The home page signer: pick a word and watch its sign. */
export function HeroDemo({ signs, lang }: { signs: Sign[]; lang: Locale }) {
  const [current, setCurrent] = useState(signs[0]);
  const label = getMessages(lang).home.tryWord;
  return (
    <div className="hero-demo">
      <div className="hero-stage">
        <Signer sign={current} lang={lang} />
      </div>
      <p id="hero-words">{label}</p>
      <div className="chips" role="group" aria-labelledby="hero-words">
        {signs.map((sign) => (
          <button
            key={sign.id}
            type="button"
            className="chip"
            aria-pressed={sign.id === current.id}
            onClick={() => setCurrent(sign)}
          >
            {sign.word[lang]}
          </button>
        ))}
      </div>
    </div>
  );
}
