"use client";
import { useSaved } from "./api";
import type { Outcome } from "./review";

/** A request sent to an agency. `key` is "<agency>:<item>". */
export type SentRequest = {
  id: number;
  citizenId: string;
  key: string;
  status: "review" | Outcome;
  sentAt: number;
  /** From the boss. Null when accepted with the standard message. */
  message: string | null;
};
export type RequestStatus = "none" | SentRequest["status"];

export const useMyRequests = (citizenId: string) => useSaved<SentRequest[]>("requests", citizenId);
export const useWaitingRequests = (bossId: string) => useSaved<SentRequest[]>("requests?view=review", bossId);

/** The number the citizen and the boss both see. */
export const referenceOf = ({ id }: SentRequest) => `V-${String(id).padStart(4, "0")}`;
