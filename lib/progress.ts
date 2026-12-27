"use client";
import { useSyncExternalStore } from "react";

/** Learned signs and best quiz scores, kept in this browser only. */
export type Progress = { learned: string[]; best: Record<string, number> };

const KEY = "ishara-progress";
const EMPTY: Progress = { learned: [], best: {} };
const listeners = new Set<() => void>();
let cached: Progress | null = null;

function load(): Progress {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return {
      learned: Array.isArray(raw?.learned) ? raw.learned : [],
      best: raw?.best && typeof raw.best === "object" ? raw.best : {},
    };
  } catch {
    return EMPTY;
  }
}

const read = () => (cached ??= load());

function write(next: Progress) {
  cached = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage is blocked or full: progress still works until the page closes.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    cached = null;
    notify();
  };
  listeners.add(notify);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

export const useProgress = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function toggleLearned(id: string) {
  const p = read();
  const learned = p.learned.includes(id)
    ? p.learned.filter((x) => x !== id)
    : [...p.learned, id];
  write({ ...p, learned });
}

export function saveScore(quizId: string, score: number) {
  const p = read();
  if (score > (p.best[quizId] ?? -1)) write({ ...p, best: { ...p.best, [quizId]: score } });
}
