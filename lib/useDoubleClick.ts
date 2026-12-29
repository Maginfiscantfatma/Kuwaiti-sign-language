"use client";
import { useRef, type MouseEvent } from "react";

const GAP_MS = 500;

/**
 * Runs the action on two quick clicks or taps. Phones do not always report a
 * double click, so the time between clicks is measured here. A keyboard press
 * (detail 0) works once, because there is no double click on a keyboard.
 */
export function useDoubleClick(action: () => void) {
  const last = useRef(-Infinity);
  return (event: MouseEvent) => {
    const isSecond = event.timeStamp - last.current < GAP_MS;
    last.current = isSecond ? -Infinity : event.timeStamp;
    if (isSecond || event.detail === 0) action();
  };
}
