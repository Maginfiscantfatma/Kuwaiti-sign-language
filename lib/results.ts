"use client";
import { findLevel, levels, type Term } from "@/data/levels";
import { createStore, isRecord } from "./browserStore";
import { shuffle } from "./quiz";

export const PASS = 60;
const MAX_QUESTIONS = 10;

export type Attempt = { level: number; score: number; at: number };
type Results = Record<string, Attempt[]>;

const results = createStore<Results>("local", "portal-results", {}, (v): v is Results =>
  isRecord(v) && Object.values(v).every(Array.isArray),
);

const NO_ATTEMPTS: Attempt[] = [];

export const useAttempts = (citizenId: string) => results.use()?.[citizenId] ?? NO_ATTEMPTS;

export const bestScore = (attempts: Attempt[], level: number) =>
  attempts.filter((a) => a.level === level).reduce<number | null>((best, a) => Math.max(best ?? 0, a.score), null);

/** A level's test opens once the level before it is passed. */
export const isUnlocked = (attempts: Attempt[], level: number) =>
  level === 1 || (bestScore(attempts, level - 1) ?? -1) >= PASS;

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
      options: shuffle([answer, ...shuffle(pool.filter((k) => k !== answer)).slice(0, 3)]),
    }));
  run.set({ citizenId, level: levelId, questions, picks: [], index: 0 });
}

export function finishTest(test: TestRun) {
  const right = test.questions.filter((q, i) => q.answer === test.picks[i]).length;
  const attempt = { level: test.level, score: Math.round((right / test.questions.length) * 100), at: Date.now() };
  const all = results.get();
  results.set({ ...all, [test.citizenId]: [...(all[test.citizenId] ?? []), attempt] });
  run.set(false);
}
