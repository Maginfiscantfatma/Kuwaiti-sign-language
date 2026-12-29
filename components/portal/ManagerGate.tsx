"use client";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { isManager } from "@/lib/people";
import { getPortalText } from "@/lib/portalText";
import { Blocked } from "./Blocked";
import { useSignedIn } from "./SessionGate";

/** Lets only the manager through. The server checks this again before it sends any data. */
export function ManagerGate({ lang, children }: { lang: Locale; children: ReactNode }) {
  const citizen = useSignedIn();
  const t = getPortalText(lang);
  if (!isManager(citizen)) {
    return (
      <Blocked title={t.managerOnly.title} text={t.managerOnly.text} href={`/${lang}/agencies`} action={t.agency.back} />
    );
  }
  return children;
}
