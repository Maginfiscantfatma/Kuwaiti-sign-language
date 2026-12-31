"use client";
import { useEffect, useRef, type PointerEvent } from "react";

const WAIT = 180;

/** Runs `action` when the mouse rests on something, not when it only passes over it. Touch is left to clicks. */
export function useMouseRest(action: () => void) {
  const timer = useRef<number | undefined>(undefined);
  const cancel = () => window.clearTimeout(timer.current);
  useEffect(() => cancel, []);
  return {
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancel();
      timer.current = window.setTimeout(action, WAIT);
    },
    onPointerLeave: cancel,
    /** A click also stops the wait. */
    onPointerDown: cancel,
  };
}
