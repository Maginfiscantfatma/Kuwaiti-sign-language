"use client";
import { useState } from "react";
import { levelNumber, levels } from "@/data/levels";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { ButtonLink } from "../ButtonLink";
import { TermPicker } from "./TermPicker";

/** The levels. Each one lists its words, and each word opens its sign. */
export function LevelBrowser({ lang }: { lang: Locale }) {
  const t = getPortalText(lang).levels;
  const [levelId, setLevelId] = useState(1);
  const level = levels.find((l) => l.id === levelId) ?? levels[0];

  return (
    <div className="tool">
      <h2>{t.choose(num(levels.length, lang))}</h2>
      <div className="level-grid">
        {levels.map(({ id, name }) => (
          <button key={id} type="button" className="level" aria-pressed={id === level.id} onClick={() => setLevelId(id)}>
            <span className="level-number" aria-hidden="true">{num(levelNumber(id), lang)}</span>
            <span>{t.level(num(levelNumber(id), lang))}</span>
            <strong>{name[lang]}</strong>
          </button>
        ))}
      </div>
      <TermPicker key={level.id} terms={level.terms} lang={lang}>
        <ButtonLink href={`/${lang}/agencies/deaf-reference/test`}>{t.test}</ButtonLink>
      </TermPicker>
    </div>
  );
}
