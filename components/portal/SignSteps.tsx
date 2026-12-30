"use client";
import { useState } from "react";
import type { SignMedia } from "@/data/clips";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Icon } from "../Icon";
import { SignPlayer } from "./SignPlayer";

type Props = { steps: string; label: string; video?: SignMedia; hideWords?: boolean; lang: Locale };

/** A quoted word, with its translation in brackets when there is one. */
const QUOTED = /«[^»]+»|“[^”]+”( \([^)]+\))?/g;

/** A Kuwaiti sign: the video when there is one, and the explanation under it. A test hides the words that give the answer away. */
export function SignSteps({ steps, label, video, hideWords, lang }: Props) {
  const t = getPortalText(lang).sign;
  const [broken, setBroken] = useState(false);
  const playing = video && !broken ? video : undefined;
  return (
    <figure className="sign-stage sign-media sign-steps">
      {playing ? <SignPlayer src={playing.src} label={label} onError={() => setBroken(true)} /> : <Icon name="hand" />}
      <p>{hideWords ? steps.replace(QUOTED, "(…)") : steps}</p>
      <figcaption>
        <strong className="sign-language sign-language-kuwaiti">{t.language.kuwaiti}</strong>
        {!video && <span>{t.inWords}</span>}
        {video && broken && <span>{t.videoFailed}</span>}
        <span>{t.source} {t.course}</span>
        {playing && <span>{t.videoSource} <bdi>{playing.credit}</bdi></span>}
      </figcaption>
    </figure>
  );
}
