"use client";
import type { IconName } from "@/components/Icon";
import type { roleOf } from "./account";
import { createStore, isRecord } from "./browserStore";

export const SHAPES = ["circle", "pyramid", "columns", "bars"] as const;
export type Shape = (typeof SHAPES)[number];

/** One dated thing behind a number: a request, a project or a test. */
export type Entry = { id: number; title: string; who?: string; at: number; state: string };
export type Slice = { key: string; name: string; icon: IconName; value: number; text: string; entries: Entry[] };
export type Chart = {
  id: string;
  title: string;
  note?: string;
  /** "count" parts add up to a whole. A "score" is out of 100 by itself. */
  kind: "count" | "score";
  /** What the dates are. */
  dated: "sent" | "taken";
  /** Biggest first in the bars and columns. */
  sorted?: boolean;
  slices: Slice[];
};
export type Colored = Slice & { color: string };

/** Neighbours differ in lightness, so parts stay apart without relying on the hue. */
export const SETS = {
  gold: ["#8a5f12", "#e0b64f", "#5c410b", "#c3922e", "#f0d48a", "#a87a20", "#3a2805", "#d8a93a"],
  green: ["#3f6d33", "#a3d18b", "#1f4a2a", "#6fb04f", "#c5e3b0", "#2f7355", "#7fc4a0", "#5a8f3a"],
  grey: ["#4d5966", "#b4c0cb", "#2c353e", "#94a4b3", "#d0d8df", "#5b6875", "#a5b2be", "#7c8a98"],
  brown: ["#6f4826", "#c89b6d", "#432815", "#a06a3a", "#e0c3a0", "#8a5a34", "#b5835a", "#5a3a20"],
  mixed: ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2", "#ec4647"],
} as const;
export type SetName = keyof typeof SETS;
export const SET_NAMES = Object.keys(SETS) as SetName[];
/** More parts than this are hard to tell apart. */
export const MOST = SETS.mixed.length;
/** The part that holds all the small ones. Always last. */
export const OTHER = "other";

/** Each role's own colours, until the manager picks others. */
export const FIRST_SET: Record<ReturnType<typeof roleOf>, SetName> = { manager: "gold", employee: "green", citizen: "grey" };

export const shapeChoice = createStore<Shape>("local", "chart-shape", "circle", (v): v is Shape => SHAPES.includes(v as Shape));

/** The manager's colours: a set, and single colours by "chart:part". */
export type Colors = { set: SetName | null; own: Record<string, string> };
export const FIRST_COLORS: Colors = { set: null, own: {} };
export const colorChoice = createStore<Colors>("local", "chart-colors", FIRST_COLORS, (v): v is Colors =>
  isRecord(v) && (v.set === null || SET_NAMES.includes(v.set as SetName)) && isRecord(v.own) &&
  Object.values(v.own).every((c) => typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c)),
);

/** A colour stays with its part, whatever the shape or the order. */
export const paint = ({ id, slices }: Chart, { set, own }: Colors, first: SetName): Colored[] =>
  slices.map((s, i) => ({ ...s, color: own[`${id}:${s.key}`] ?? SETS[set ?? first][i % MOST] }));

/** Black or white, whichever is easier to see on a colour. */
export function inkOn(color: string) {
  const [r, g, b] = [1, 3, 5].map((i) => (parseInt(color.slice(i, i + 2), 16) / 255) ** 2.2);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? "#1c1408" : "#ffffff";
}
