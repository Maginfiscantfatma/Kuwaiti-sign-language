"use client";
import { findLevel, levelBefore, levels, type Term } from "@/data/levels";
import { useSaved } from "./api";
import { createStore, isRecord } from "./browserStore";
import { shuffle } from "./quiz";
import type { Sender } from "./review";

export const PASS = 60;
const MAX_QUESTIONS = 10;
const OPTIONS = 4;

export type Attempt = { level: number; score: number; at: number };

/** Someone's result, for the manager. */
export type PersonAttempt = Attempt & { id: number; citizenId: string; from: Sender };

/** Your saved results, oldest first. */
export const useAttempts = (citizenId: string) => useSaved<Attempt[]>("results", citizenId);
/** Everyone's. The server sends this to the manager only. */
export const useAllAttempts = (bossId: string) => useSaved<PersonAttempt[]>("results?view=all", bossId);

export const bestScore = (attempts: Attempt[], level: number) =>
  attempts.filter((a) => a.level === level).reduce<number | null>((best, a) => Math.max(best ?? 0, a.score), null);

/** A level's test opens once the level before it is passed. */
export function isUnlocked(attempts: Attempt[], level: number) {
  const before = levelBefore(level);
  return !before || (bestScore(attempts, before.id) ?? -1) >= PASS;
}

/** The test in progress. Kept outside the screen so changing language keeps your place. */
export type TestRun = {
  citizenId: string;
  level: number;
  questions: { answer: string; options: string[] }[];
  picks: string[];
  index: number;
};
type Run = TestRun | false;

const run = createStore<Run>("session", "portal-test", false, (v): v is Run =>
  isRecord(v) && Array.isArray(v.questions) && Array.isArray(v.picks) && typeof v.index === "number",
);
export const useTestRun = run.use;
export const setTestRun = run.set;

export function startTest(citizenId: string, levelId: number) {
  const pool = (findLevel(levelId) ?? levels[0]).terms.map((t: Term) => t.key);
  const questions = shuffle(pool)
    .slice(0, MAX_QUESTIONS)
    .map((answer) => ({
      answer,
      options: shuffle([answer, ...shuffle(pool.filter((k) => k !== answer)).slice(0, OPTIONS - 1)]),
    }));
  run.set({ citizenId, level: levelId, questions, picks: [], index: 0 });
}

/** The result of a finished test, out of 100. */
export function scoreOf({ level, questions, picks }: TestRun) {
  const right = questions.filter((q, i) => q.answer === picks[i]).length;
  return { level, score: Math.round((right / questions.length) * 100) };
}
