"use client";
import { createStore } from "./browserStore";

export const TOPICS = ["requests", "results", "projects"] as const;
export const VIEWS = ["list", "table", "diagram"] as const;
export type Topic = (typeof TOPICS)[number];
export type View = (typeof VIEWS)[number];

const oneOf = <T extends string>(all: readonly T[]) => (v: unknown): v is T => all.includes(v as T);

/** What the manager looked at last, and how. Remembered in this browser. */
export const topicChoice = createStore<Topic>("local", "review-topic", "requests", oneOf(TOPICS));
export const viewChoice = createStore<View>("local", "review-view", "list", oneOf(VIEWS));
