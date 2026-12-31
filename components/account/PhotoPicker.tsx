"use client";
import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { sendPhoto } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { squarePhoto } from "@/lib/photo";
import { getPortalText } from "@/lib/portalText";
import { Avatar } from "../Avatar";

type Props = { name: string; number: string; photo: string | null; boss: boolean; children: ReactNode; lang: Locale };

/** Your photo beside the children, with the ways to add, change or remove it. */
export function PhotoPicker({ name, number, photo, boss, children, lang }: Props) {
  const t = getPortalText(lang).photo;
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [news, setNews] = useState("");
  const [problem, setProblem] = useState("");

  const send = async (picture: Blob | null, done: string) => {
    const saved = await sendPhoto(picture);
    if (saved) {
      setNews(done);
      router.refresh();
    } else setProblem(t.failed);
  };
  const start = () => {
    setBusy(true);
    setNews("");
    setProblem("");
  };
  const pick = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Lets the same file be picked again.
    e.target.value = "";
    if (!file) return;
    start();
    const picture = await squarePhoto(file);
    if (picture) await send(picture, t.saved);
    else setProblem(t.notPicture);
    setBusy(false);
  };
  const remove = async () => {
    start();
    await send(null, t.removed);
    setBusy(false);
  };
  return (
    <section className="photo-picker" aria-label={t.title}>
      <Avatar name={name} number={number} photo={photo} size="large" />
      <div>
        {children}
        <p>{boss ? t.whoManager : t.who} {t.madeUp}</p>
        <input ref={input} type="file" accept="image/*" hidden aria-label={t.title} onChange={pick} />
        <div className="actions">
          <button type="button" className="btn btn-primary" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? t.saving : photo ? t.change : t.add}
          </button>
          {photo && <button type="button" className="btn btn-plain" disabled={busy} onClick={remove}>{t.remove}</button>}
        </div>
        <p role="status" className="saved">{news}</p>
        <p role="alert" className="field-error">{problem}</p>
      </div>
    </section>
  );
}
