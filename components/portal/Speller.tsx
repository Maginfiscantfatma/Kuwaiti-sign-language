"use client";
import { useState } from "react";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { toLetters } from "@/lib/spelling";
import { Field } from "./Field";
import { SignReveal } from "./SignReveal";

/** Splits a word into letters and shows the sign for each one. */
export function Speller({ lang }: { lang: Locale }) {
  const t = getPortalText(lang).speller;
  const [word, setWord] = useState("");
  const [picked, setPicked] = useState(0);
  const letters = toLetters(word);
  const index = Math.min(picked, letters.length - 1);

  return (
    <div className="tool">
      <Field label={t.label}>
        <input
          value={word}
          maxLength={30}
          lang="ar"
          dir="rtl"
          placeholder={t.placeholder}
          onChange={(e) => {
            setWord(e.target.value);
            setPicked(0);
          }}
        />
      </Field>
      {letters.length === 0 ? (
        <p className="muted" role="status">{word.trim() ? t.noLetters : t.empty}</p>
      ) : (
        <>
          <div className="speller-stage">
            <SignReveal clipKey="word" label={word} text={word} lang={lang} />
          </div>
          <h2>{t.result}</h2>
          <div className="terms" dir="rtl">
            {letters.map((letter, i) => (
              <button key={i} type="button" lang="ar" className="term term-letter" aria-pressed={i === index} onClick={() => setPicked(i)}>
                {letter}
              </button>
            ))}
          </div>
          <div className="speller-stage">
            <p className="muted">{t.letter(num(index + 1, lang), num(letters.length, lang))}</p>
            <h3 className="term-title" lang="ar">{letters[index]}</h3>
            <SignReveal key={index} clipKey={`letter:${letters[index]}`} label={letters[index]} lang={lang} />
          </div>
        </>
      )}
    </div>
  );
}
