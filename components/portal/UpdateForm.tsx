"use client";
import { useState, type FormEvent } from "react";
import { useSave } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Field } from "./Field";
import { SaveFailed } from "./SaveFailed";
import { useSignedIn } from "./SessionGate";

export function UpdateForm({ projectId, lang }: { projectId: number; lang: Locale }) {
  const t = getPortalText(lang).projects;
  const { id } = useSignedIn();
  const { save, busy, failed } = useSave(id, "projects");
  const [note, setNote] = useState("");
  const [state, setState] = useState<"edit" | "error" | "saved">("edit");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!note.trim()) return setState("error");
    setState("edit");
    if (!(await save("POST", `projects/${projectId}/updates`, { note }))) return;
    setNote("");
    setState("saved");
  };
  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field label={t.update} error={state === "error" ? t.needUpdate : undefined}>
        <textarea dir="auto" rows={3} maxLength={400} value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>
      <button type="submit" className="btn btn-primary" disabled={busy}>{t.save}</button>
      <SaveFailed show={failed} lang={lang} />
      <p role="status" className="saved">{state === "saved" && t.saved}</p>
    </form>
  );
}
