"use client";
import { findAgency, findItem } from "@/data/agencies";
import { useSaved } from "./api";
import type { Locale } from "./i18n";
import type { Outcome, Sent } from "./review";

/** A request sent to an agency. `key` is "<agency>:<item>". */
export type SentRequest = Sent & {
  citizenId: string;
  key: string;
  details: string;
  status: "review" | Outcome | "withdrawn";
};
export type RequestStatus = "none" | SentRequest["status"];

export const useMyRequests = (citizenId: string) => useSaved<SentRequest[]>("requests", citizenId);
/** Everyone's. The server sends this to the manager only. */
export const useAllRequests = (bossId: string) => useSaved<SentRequest[]>("requests?view=all", bossId);

/** The number the citizen and the manager both see. */
export const referenceOf = ({ id }: SentRequest) => `V-${String(id).padStart(4, "0")}`;

/** The agency and the request, in words. */
export function requestNames({ key }: SentRequest, lang: Locale) {
  const [agencyId, itemId] = key.split(":");
  const agency = findAgency(agencyId);
  return { agency: agency?.name[lang] ?? agencyId, item: (agency && findItem(agency, itemId))?.label[lang] ?? key };
}
