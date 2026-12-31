"use client";
import { useEffect, useEffectEvent } from "react";
import { textUnder, type Said } from "@/lib/textUnder";

const WAIT = 180;
type Actions = { onText: (said: Said) => void; onLeave: () => void; onStay: () => void };

/** Watches the whole page: the mouse resting on a text, or a finger touching one. */
export function useTextUnderMouse(actions: Actions) {
  const onText = useEffectEvent(actions.onText);
  const onLeave = useEffectEvent(actions.onLeave);
  const onStay = useEffectEvent(actions.onStay);
  useEffect(() => {
    let timer = 0;
    let last: Element | null = null;
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (e.target instanceof Element && e.target.closest(".sign-box")) {
        window.clearTimeout(timer);
        last = null;
        return onStay();
      }
      const said = textUnder(e.target);
      if (said && said.element === last) return;
      window.clearTimeout(timer);
      last = said?.element ?? null;
      if (said) timer = window.setTimeout(() => onText(said), WAIT);
      else onLeave();
    };
    const out = () => {
      window.clearTimeout(timer);
      last = null;
      onLeave();
    };
    const click = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const hand = e.target.closest("[data-sign-button]");
      const touched = (e as PointerEvent).pointerType === "touch" && !e.target.closest("a");
      const said = hand || touched ? textUnder(e.target) : null;
      if (said) onText(said);
    };
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", out);
    document.addEventListener("click", click);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", out);
      document.removeEventListener("click", click);
    };
  }, []);
}
