"use client";
import { useState } from "react";
import type { SignMedia } from "@/data/clips";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Cartoon } from "@/lib/spelling";
import { CartoonPlayer } from "../cartoon/CartoonPlayer";
import { Icon } from "../Icon";
import { SignPlayer } from "./SignPlayer";

type Props = { steps: string; label: string; video?: SignMedia; cartoon?: Cartoon; hideWords?: boolean; onEnd?: () => void; lang: Locale };

/** A quoted word, with its translation in brackets when there is one. */
const QUOTED = /«[^»]+»|“[^”]+”( \([^)]+\))?/g;

/** A Kuwaiti sign: the video or the cartoon, and the explanation under it. A test hides the words that give the answer away. */
export function SignSteps({ steps, label, video, cartoon, hideWords, onEnd, lang }: Props) {
  const { sign: t, cartoon: about } = getPortalText(lang);
  const [broken, setBroken] = useState(false);
  const playing = video && !broken ? video : undefined;
  return (
    <figure className="sign-stage sign-media sign-steps">
      {playing && <SignPlayer src={playing.src} label={label} onError={() => setBroken(true)} />}
      {!playing && cartoon && <CartoonPlayer cartoon={cartoon} label={label} hideWords={hideWords} onEnd={onEnd} lang={lang} />}
      {!playing && !cartoon && <Icon name="hand" />}
      <p>{hideWords ? steps.replace(QUOTED, "(…)") : steps}</p>
      <figcaption>
        <strong className="sign-language sign-language-kuwaiti">{t.language.kuwaiti}</strong>
        {!playing && cartoon && <span>{about.drawn}</span>}
        {video && broken && <span>{t.videoFailed}</span>}
        <span>{t.source} {t.course}</span>
        {playing && <span>{t.videoSource} <bdi>{playing.credit}</bdi></span>}
      </figcaption>
    </figure>
  );
}
