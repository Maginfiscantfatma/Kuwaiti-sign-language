"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Citizen } from "@/lib/session";
import { Blocked } from "./Blocked";

const CitizenContext = createContext<Citizen | null>(null);

/** Shares the signed-in person, whom the server has verified, with every screen. */
export function CitizenProvider({ citizen, children }: { citizen: Citizen | null; children: ReactNode }) {
  return <CitizenContext value={citizen}>{children}</CitizenContext>;
}

/** The signed-in person, or null. */
export const useCitizen = () => useContext(CitizenContext);

/** The signed-in person. Only use inside SessionGate. */
export function useSignedIn() {
  const citizen = useCitizen();
  if (!citizen) throw new Error("useSignedIn needs SessionGate");
  return citizen;
}

/** A second lock behind proxy.ts, for accounts that no longer have a profile. */
export function SessionGate({ lang, children }: { lang: Locale; children: ReactNode }) {
  const { gate, login } = getPortalText(lang);
  if (!useCitizen()) return <Blocked title={gate.title} text={gate.text} href={`/${lang}`} action={login.submit} />;
  return children;
}
