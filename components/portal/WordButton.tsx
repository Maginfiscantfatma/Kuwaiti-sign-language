"use client";
import type { ReactNode } from "react";
import { useMouseRest } from "@/lib/useMouseRest";

type Props = { picked: boolean; letter?: boolean; onPick: () => void; canRest?: () => boolean; children: ReactNode };

/** A word or letter to pick, by clicking it or by resting the mouse on it. */
export function WordButton({ picked, letter, onPick, canRest = () => true, children }: Props) {
  const onRest = useMouseRest(() => {
    if (canRest()) onPick();
  });
  return (
    <button type="button" lang={letter ? "ar" : undefined} className={`term${letter ? " term-letter" : ""}`} aria-pressed={picked} onClick={onPick} {...onRest}>
      {children}
    </button>
  );
}
