"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { cleanDetails, wrongDetails, type Details } from "@/lib/account";
import { sendAccount } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { DetailsFields } from "./DetailsFields";

type Props = { start: Details; onClose: (message?: string) => void; lang: Locale };

export function DetailsForm({ start, onClose, lang }: Props) {
  const t = getPortalText(lang).account;
  const router = useRouter();
  const [details, setDetails] = useState(start);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const clean = cleanDetails(details);
  const wrong = wrongDetails(clean);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setChecked(true);
    if (wrong.length) return;
    setBusy(true);
    setFailed(false);
    if ((await sendAccount("PATCH", "", clean)) !== 200) {
      setFailed(true);
      return setBusy(false);
    }
    router.refresh();
    onClose(t.saved);
  };
  return (
    <form className="form" onSubmit={submit} noValidate>
      <p className="notice">{t.madeUp}</p>
      <DetailsFields value={details} wrong={checked ? wrong : []} onChange={setDetails} lang={lang} />
      <p role="alert" className="field-error">{failed && t.failed}</p>
      <div className="actions">
        <button type="submit" className="btn btn-primary" disabled={busy}>{t.save}</button>
        <button type="button" className="btn btn-plain" onClick={() => onClose()}>{t.cancel}</button>
      </div>
    </form>
  );
}
