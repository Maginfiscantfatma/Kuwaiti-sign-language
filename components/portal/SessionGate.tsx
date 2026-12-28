"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useCitizen, type Citizen } from "@/lib/session";
import { Blocked } from "./Blocked";

const CitizenContext = createContext<Citizen>({ name: "", id: "000" });
/** The signed-in citizen. Only use inside SessionGate. */
export const useSignedIn = () => useContext(CitizenContext);

export function SessionGate({ lang, children }: { lang: Locale; children: ReactNode }) {
  const citizen = useCitizen();
  const { gate, login } = getPortalText(lang);
  if (citizen === null) return null;
  if (!citizen) return <Blocked title={gate.title} text={gate.text} href={`/${lang}`} action={login.submit} />;
  return <CitizenContext value={citizen}>{children}</CitizenContext>;
}
