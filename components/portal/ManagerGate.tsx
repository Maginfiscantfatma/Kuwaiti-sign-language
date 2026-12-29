"use client";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { isManager } from "@/lib/session";
import { Blocked } from "./Blocked";
import { useSignedIn } from "./SessionGate";

/** Lets only the manager through. Demo only: real protection comes with the database. */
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
