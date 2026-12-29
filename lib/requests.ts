"use client";
import { createStore, isRecord } from "./browserStore";
import type { Localized } from "./i18n";
import type { Decision, Outcome } from "./review";

/** A request sent to an agency. `key` is "<agency>:<item>". */
export type SentRequest = {
  id: string;
  citizenId: string;
  key: string;
  status: "review" | Outcome;
  sentAt?: number;
  message?: Localized;
  reviewedBy?: string;
};
export type RequestStatus = "none" | SentRequest["status"];

/** Made-up requests, so the boss has something to review. */
const SAMPLES: SentRequest[] = [
  { id: "s1", citizenId: "204", key: "health:r1", status: "review", sentAt: Date.UTC(2026, 11, 27, 7, 30) },
  { id: "s2", citizenId: "318", key: "housing:r2", status: "review", sentAt: Date.UTC(2026, 11, 28, 6, 10) },
];

/** Older visits saved only { "123": ["health:r1"] }. */
const upgrade = (raw: unknown): unknown =>
  !isRecord(raw)
    ? raw
    : [
        ...Object.entries(raw).flatMap(([citizenId, keys]) =>
          (Array.isArray(keys) ? keys : []).map((key) => ({ id: `${citizenId}-${key}`, citizenId, key, status: "review" })),
        ),
        ...SAMPLES,
      ];

const store = createStore<SentRequest[]>(
  "local",
  "portal-requests",
  SAMPLES,
  (v): v is SentRequest[] =>
    Array.isArray(v) && v.every((r) => isRecord(r) && typeof r.citizenId === "string" && typeof r.key === "string"),
  upgrade,
);

export const useRequests = () => store.use() ?? [];

/** The number the citizen and the boss both see. */
export const referenceOf = ({ id, citizenId, key }: SentRequest) => {
  const code = [...`${citizenId}${key}${id}`].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 9973, 7);
  return `V-${String(code).padStart(4, "0")}`;
};

/** The citizen's newest request of this kind, and a way to send one. */
export function useRequest(citizenId: string, key: string) {
  const request = useRequests().find((r) => r.citizenId === citizenId && r.key === key);
  const send = () => {
    const now = Date.now();
    store.set([{ id: `n${now}`, citizenId, key, status: "review", sentAt: now }, ...store.get()]);
  };
  return { request, send };
}

/** Only a request that is still waiting can be decided. */
export const decideRequest = (id: string, decision: Decision) =>
  store.set(store.get().map((r) => (r.id === id && r.status === "review" ? { ...r, ...decision } : r)));
