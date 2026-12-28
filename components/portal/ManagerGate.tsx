"use client";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { isManager } from "@/lib/session";
import { Blocked } from "./Blocked";
import { useSignedIn } from "./SessionGate";

export function ManagerGate({ active, lang, children }: { active?: boolean; lang: Locale; children: ReactNode }) {
  const citizen = useSignedIn();
  const t = getPortalText(lang);
  if (active && !isManager(citizen)) {
    return (
      <Blocked title={t.managerOnly.title} text={t.managerOnly.text} href={`/${lang}/agencies`} action={t.agency.back} />
    );
  }
  return children;
}
