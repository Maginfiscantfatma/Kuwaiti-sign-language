import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Icon } from "../Icon";

/** A quoted word, with its translation in brackets when there is one. */
const QUOTED = /«[^»]+»|“[^”]+”( \([^)]+\))?/g;

/** A Kuwaiti sign explained in words, for when there is no picture or video. A test hides the words that give the answer away. */
export function SignSteps({ steps, hideWords, lang }: { steps: string; hideWords?: boolean; lang: Locale }) {
  const t = getPortalText(lang).sign;
  return (
    <figure className="sign-stage sign-media sign-steps">
      <Icon name="hand" />
      <p>{hideWords ? steps.replace(QUOTED, "(…)") : steps}</p>
      <figcaption>
        <strong className="sign-language sign-language-kuwaiti">{t.language.kuwaiti}</strong>
        <span>{t.inWords}</span>
      </figcaption>
    </figure>
  );
}
