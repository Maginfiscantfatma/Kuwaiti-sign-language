"use client";
import { createStore, isRecord } from "./browserStore";

/** Requests each virtual citizen has sent: { "123": ["health:r1"] } */
type Sent = Record<string, string[]>;

const store = createStore<Sent>("local", "portal-requests", {}, (v): v is Sent =>
  isRecord(v) && Object.values(v).every(Array.isArray),
);

export type RequestStatus = "none" | "review" | "approved" | "papers" | "ready";
const SAMPLE: RequestStatus[] = ["none", "review", "approved", "papers", "ready"];

const codeOf = (citizenId: string, key: string) =>
  [...`${citizenId}${key}`].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 9973, 7);

export function useRequest(citizenId: string, key: string) {
  const sent = store.use();
  const code = codeOf(citizenId, key);
  const status = sent?.[citizenId]?.includes(key) ? "review" : SAMPLE[code % SAMPLE.length];
  const send = () => {
    const all = store.get();
    store.set({ ...all, [citizenId]: [...(all[citizenId] ?? []), key] });
  };
  return { status, reference: `V-${String(code).padStart(4, "0")}`, send };
}
