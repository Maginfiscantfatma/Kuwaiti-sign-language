"use client";
import { useState } from "react";
import { sendAccount, startFresh } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { SaveFailed } from "./SaveFailed";
import { useCitizen } from "./SessionGate";

export function SignOutButton({ lang, className = "sign-out" }: { lang: Locale; className?: string }) {
  const citizen = useCitizen();
  const [state, setState] = useState<"ready" | "busy" | "failed">("ready");
  if (!citizen) return null;
  const leave = async () => {
    setState("busy");
    if ((await sendAccount("DELETE", "/session")) !== 200) return setState("failed");
    startFresh(`/${lang}`);
  };
  return (
    <>
      <button type="button" className={className} disabled={state === "busy"} onClick={leave}>{getPortalText(lang).nav.signOut}</button>
      {state === "failed" && <SaveFailed show lang={lang} />}
    </>
  );
}
