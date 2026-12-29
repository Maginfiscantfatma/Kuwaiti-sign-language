"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Outcome } from "@/lib/review";
import { Field } from "../portal/Field";

type Props = { busy: boolean; onDecide: (status: Outcome, message: string) => void; lang: Locale };

/** A message with Accept and Reject. Rejecting needs a reason. */
export function DecisionForm({ busy, onDecide, lang }: Props) {
  const t = getPortalText(lang).review;
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const decide = (status: Outcome) => {
    const text = message.trim();
    if (status === "rejected" && !text) return setError(true);
    onDecide(status, text);
  };
  return (
    <div className="form">
      <Field label={t.message} hint={t.hint} error={error ? t.needReason : undefined}>
        <textarea
          dir="auto"
          rows={2}
          maxLength={400}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setError(false);
          }}
        />
      </Field>
      <div className="actions">
        <button type="button" className="btn btn-primary" disabled={busy} onClick={() => decide("accepted")}>{t.accept}</button>
        <button type="button" className="btn btn-plain" disabled={busy} onClick={() => decide("rejected")}>{t.reject}</button>
      </div>
    </div>
  );
}
