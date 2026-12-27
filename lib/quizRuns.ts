"use client";
import { useSyncExternalStore } from "react";
import type { Question } from "./quiz";

export type Run = { questions: Question[]; index: number; picks: string[] };

// Shared by the English and Arabic screens, so switching language keeps your place.
const runs = new Map<string, Run>();
const listeners = new Set<() => void>();

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => void listeners.delete(notify);
};

export const useQuizRun = (quizId: string) =>
  useSyncExternalStore(
    subscribe,
    () => runs.get(quizId),
    () => undefined,
  );

export function setQuizRun(quizId: string, run: Run) {
  runs.set(quizId, run);
  listeners.forEach((notify) => notify());
}
