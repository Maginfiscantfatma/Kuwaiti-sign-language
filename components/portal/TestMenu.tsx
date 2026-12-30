import { levelNumber, levels } from "@/data/levels";
import { num, type Locale } from "@/lib/i18n";
import { percent } from "@/lib/percent";
import { getPortalText } from "@/lib/portalText";
import { bestScore, isUnlocked, type Attempt } from "@/lib/results";
import { Icon } from "../Icon";

export function TestMenu({ attempts, onStart, lang }: { attempts: Attempt[]; onStart: (level: number) => void; lang: Locale }) {
  const { test, levels: l } = getPortalText(lang);
  return (
    <div className="tool">
      <h2>{test.choose}</h2>
      <p className="notice">{test.trial}</p>
      <div className="level-grid">
        {levels.map(({ id, name }) => {
          const open = isUnlocked(attempts, id);
          const best = bestScore(attempts, id);
          const place = levelNumber(id);
          return (
            <button key={id} type="button" className="level" disabled={!open} onClick={() => onStart(id)}>
              <span className="level-number" aria-hidden="true">{open ? num(place, lang) : <Icon name="lock" />}</span>
              <span>{l.level(num(place, lang))}</span>
              <strong>{name[lang]}</strong>
              <span className="level-note">
                {!open ? test.locked(num(place - 1, lang)) : best === null ? test.fresh : test.best(percent(best, lang))}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
