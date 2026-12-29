"use client";
import { useState } from "react";
import { levels } from "@/data/levels";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { ButtonLink } from "../ButtonLink";
import { SignReveal } from "./SignReveal";

/** Six levels. Each one lists its words, and each word opens its sign. */
export function LevelBrowser({ lang }: { lang: Locale }) {
  const t = getPortalText(lang).levels;
  const [levelId, setLevelId] = useState(1);
  const [termKey, setTermKey] = useState<string>();
  const level = levels.find((l) => l.id === levelId) ?? levels[0];
  const term = level.terms.find((x) => x.key === termKey) ?? level.terms[0];

  return (
    <div className="tool">
      <h2>{t.choose}</h2>
      <div className="level-grid">
        {levels.map(({ id, name }) => (
          <button key={id} type="button" className="level" aria-pressed={id === level.id} onClick={() => setLevelId(id)}>
            <span className="level-number" aria-hidden="true">{num(id, lang)}</span>
            <span>{t.level(num(id, lang))}</span>
            <strong>{name[lang]}</strong>
          </button>
        ))}
      </div>
      <div className="stage-and-list">
        <div>
          <h3 className="term-title">{term.label[lang]}</h3>
          <SignReveal key={term.key} clipKey={term.key} label={term.label[lang]} lang={lang} />
        </div>
        <div>
          <h3>{t.pick}</h3>
          <div className="terms">
            {level.terms.map(({ key, label }) => (
              <button key={key} type="button" className="term" aria-pressed={key === term.key} onClick={() => setTermKey(key)}>
                {label[lang]}
              </button>
            ))}
          </div>
          <ButtonLink href={`/${lang}/agencies/deaf-reference/test`}>{t.test}</ButtonLink>
        </div>
      </div>
    </div>
  );
}
