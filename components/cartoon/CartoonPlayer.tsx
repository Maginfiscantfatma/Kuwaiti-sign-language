"use client";
import { useEffect, useEffectEvent, useState } from "react";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Cartoon } from "@/lib/spelling";
import { CartoonCaption } from "./CartoonCaption";
import { CartoonSigner } from "./CartoonSigner";

type Props = { cartoon: Cartoon; label: string; hideWords?: boolean; onEnd?: () => void; lang: Locale };

const SLOW = 2;

const wantsMotion = () => typeof window === "undefined" || !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Plays a sign over and over, or with `onEnd` until this round is done. A test hides the words. */
export function CartoonPlayer({ cartoon, label, hideWords, onEnd, lang }: Props) {
  const t = getPortalText(lang).cartoon;
  const { words, steps } = cartoon;
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(wantsMotion);
  const [slow, setSlow] = useState(false);
  const pace = slow ? SLOW : 1;
  const { word, letter, frame } = steps[at];
  const single = steps.filter((s) => s.frame.right).length === 1;

  const next = useEffectEvent(() => {
    if (at + 1 === steps.length && onEnd) onEnd();
    else setAt((at + 1) % steps.length);
  });
  // One still letter only waits when it is about to end.
  const waits = !single || onEnd !== undefined;
  useEffect(() => {
    if (!playing || !waits) return;
    const timer = setTimeout(next, frame.ms * pace);
    return () => clearTimeout(timer);
  }, [at, playing, waits, frame.ms, pace]);

  // A hand that goes down keeps the shape it had. Before its first turn it waits in its first shape.
  const past = steps.slice(0, at + 1).map((s) => s.frame);
  const all = steps.map((s) => s.frame);
  const rest = {
    right: (past.findLast((f) => f.right) ?? all.find((f) => f.right))?.right,
    left: (past.findLast((f) => f.left) ?? all.find((f) => f.left))?.left,
  };
  return (
    <div className="cartoon-player">
      <CartoonSigner
        frame={frame}
        rest={rest}
        beat={typeof letter === "number" ? at : undefined}
        pace={pace}
        label={hideWords ? t.hidden : t.label(label)}
      />
      {!hideWords && !single && words.length > 0 && (
        <CartoonCaption
          word={words[word]}
          now={letter}
          count={words.length > 1 ? t.word(num(word + 1, lang), num(words.length, lang)) : undefined}
        />
      )}
      {!single && (
        <div className="cartoon-controls">
          <button type="button" className="btn btn-plain" onClick={() => setPlaying(!playing)}>{playing ? t.pause : t.play}</button>
          <button type="button" className="btn btn-plain" onClick={() => setAt(0)}>{t.restart}</button>
          <button type="button" className="btn btn-plain" aria-pressed={slow} onClick={() => setSlow(!slow)}>{t.slow}</button>
        </div>
      )}
    </div>
  );
}
