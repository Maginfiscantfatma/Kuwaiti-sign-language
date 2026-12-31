"use client";
import { useEffect, useState } from "react";
import { greetingPoses, SALUTE } from "@/data/greeting";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Icon } from "../Icon";
import { KuwaitiMan } from "./KuwaitiMan";
import { KuwaitScene } from "./scene/KuwaitScene";

/** The man greets again and again. The button pauses him and the car behind him. He starts still for people who turned motion off on their device. */
export function Greeter({ lang }: { lang: Locale }) {
  const t = getPortalText(lang).login;
  const [step, setStep] = useState(SALUTE);
  const [playing, setPlaying] = useState(false);
  const pose = greetingPoses[step];
  const label = playing ? t.greetPause : t.greetPlay;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setPlaying(true), 600);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setStep((step + 1) % greetingPoses.length), pose.move + pose.hold);
    return () => clearTimeout(timer);
  }, [playing, step, pose]);

  return (
    <div className="greeter-place">
      <div className="greeter" data-playing={playing}>
        <KuwaitScene />
        <div className="greeter-figure">
          <KuwaitiMan pose={pose} label={t.greeter} />
          <button type="button" className="greeter-toggle" aria-label={label} title={label} onClick={() => setPlaying(!playing)}>
            <Icon name={playing ? "pause" : "play"} />
          </button>
        </div>
      </div>
    </div>
  );
}
