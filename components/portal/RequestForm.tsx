"use client";
import { useState, type FormEvent } from "react";
import { useSave } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { DetailsBox } from "./DetailsBox";
import { SaveFailed } from "./SaveFailed";

/** Sends a new request with its details. */
export function RequestForm({ requestKey, again, lang }: { requestKey: string; again: boolean; lang: Locale }) {
  const t = getPortalText(lang).request;
  const { save, busy, failed } = useSave("requests");
  const [details, setDetails] = useState("");
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!busy) await save("POST", "requests", { key: requestKey, details });
  };
  return (
    <form className="form" onSubmit={submit} noValidate>
      <DetailsBox value={details} onChange={setDetails} lang={lang} />
      <button type="submit" className="btn btn-primary" disabled={busy}>{again ? t.sendAgain : t.send}</button>
      <SaveFailed show={failed} lang={lang} />
    </form>
  );
}
